import type { Note } from './types'

/* ---------- BM belge kodu çözücü ---------- */
const organs: Record<string, string> = { A: 'Genel Kurul', S: 'Güvenlik Konseyi', E: 'ECOSOC, yani Ekonomik ve Sosyal Konsey' }
const kinds: Record<string, string> = { RES: 'Karar (resolution)', DEC: 'İdari ya da usule dair karar (decision)', PRST: 'Başkanlık açıklaması. Karar değildir', HRC: 'İnsan Hakları Konseyi', CONF: 'Konferans' }
const mainCommittees = ['1. Komite: silahsızlanma ve güvenlik (DISEC)', '2. Komite: ekonomi ve finans (ECOFIN)', '3. Komite: sosyal, insani ve kültürel konular (SOCHUM)', '4. Komite: siyasi konular ve sömürgecilikten çıkış (SPECPOL)', '5. Komite: BM bütçesi ve yönetimi', '6. Komite: hukuk']
const suffixes: Record<string, (n: string) => string> = {
  PV: n => `${n}. toplantının tutanağı. Konuşmalar kelimesi kelimesine yazılıdır`, SR: n => `${n}. toplantının özet tutanağı`, L: () => 'Taslak. Henüz kabul edilmiş bir karar olmayabilir',
  REV: n => `${n}. düzeltilmiş sürüm. Eski metnin yerine geçer`, ADD: n => `${n}. ek`, CORR: n => `${n}. yazım düzeltmesi`,
}
export interface Decoded { code: string; parts: [string, string][]; url: string; unknown: boolean }
export function decodeSymbol(input: string): Decoded | null {
  const code = input.trim().toUpperCase().replace(/^HTTPS?:\/\/(WWW\.)?UNDOCS\.ORG\/(EN\/)?/, '').replace(/\s*\(\s*(\d{4})\s*\)/, '($1)').replace(/\s+/g, '').replace(/[.,;]+$/, '')
  const seg = code.split('/')
  if (seg.length < 2 || !organs[seg[0]] || seg.some(s => !s)) return null
  const parts: [string, string][] = [[seg[0], organs[seg[0]]]]
  let unknown = false, session = false, body = false
  seg.slice(1).forEach((s, i, all) => {
    const dot = /^([A-Z]+)\.(\d+)$/.exec(s), year = /^(\d+)\((\d{4})\)$/.exec(s), add = (t: string) => parts.push([s, t])
    if (kinds[s]) { if (s === 'HRC') body = true; add(kinds[s]) }
    else if (dot && dot[1] === 'C' && seg[0] === 'A' && mainCommittees[+dot[2] - 1]) add(`Genel Kurul ${mainCommittees[+dot[2] - 1]}`)
    else if (dot && suffixes[dot[1]]) add(suffixes[dot[1]](dot[2]))
    else if (year) add(`${year[1]} numaralı belge, ${year[2]} yılı`)
    else if (/^ES-\d+$/.test(s)) { session = true; add(`${s.slice(3)}. acil özel oturum`) }
    else if (/^\d+$/.test(s)) {
      if (/^(19|20)\d\d$/.test(s) && i < all.length - 1 && seg[0] !== 'A') { session = true; add(`${s} yılı`) }
      else if (seg[0] === 'A' && !session && i < all.length - 1) { session = true; add(body ? `Konsey’in ${s}. oturumu` : s === '1' ? '1. oturum, 1946' : `${s}. oturum, başlangıcı Eylül ${1945 + +s}`) }
      else add(`${s} numaralı belge`)
    } else { unknown = true; add('Bu parçayı tanımıyorum. Belgenin ilk sayfasına bak') }
  })
  return { code, parts, url: 'https://undocs.org/en/' + code, unknown }
}

/* ---------- Arama kurucu ---------- */
export type Want = 'tanim' | 'bm' | 'soz' | 'oy' | 'yasa' | 'veri' | 'elestiri' | 'cozum'
export const wants: [Want, string, string][] = [
  ['tanim', 'Konunun ne olduğunu', 'BM sayfalarında genel anlatımı arar.'], ['bm', 'BM’nin aldığı kararları', 'Çıkan sayfada A/RES ya da S/RES ile başlayan bir kod ara.'],
  ['soz', 'Ülkenin ne söylediğini', '“Statement” resmî açıklama demektir. Tarihi ve konuşanı not et.'], ['oy', 'Ülkenin neden öyle oy verdiğini', '“Explanation of vote”, ülkenin oyunu kendi ağzından anlattığı kısa konuşmadır.'],
  ['yasa', 'Ülkenin kendi içinde ne yaptığını', 'Yasa ve ulusal plan, konuşmadan daha güçlü bir kanıttır.'], ['veri', 'Sayı ve istatistik', 'Sayının yılını ve kimin ölçtüğünü yaz.'],
  ['elestiri', 'Ülkeye yöneltilen eleştirileri', 'Karşındaki delegeler bunları soracak. Ülkenin cevabını da ara.'], ['cozum', 'İşe yaramış çözümleri', 'Başka bir ülkede denenmiş örnek, uydurulmuş fikirden güçlüdür.'],
]
export interface SearchInput { country: string; topic: string; want: Want; exact: boolean; recent: boolean }
export function buildSearch(s: SearchInput, year: number): { query: string; tip: string; url: string } | null {
  const plain = s.topic.trim().replace(/["“”]/g, ''), c = s.country.trim() ? `"${s.country.trim()}"` : ''
  if (!plain) return null
  const t = s.exact ? `"${plain}"` : plain
  const q: Record<Want, string> = {
    tanim: `${t} overview site:un.org`, bm: `${t} resolution adopted "A/RES" site:un.org`, soz: `${c} statement ${t} General Assembly`, oy: `${c} "explanation of vote" ${t}`,
    yasa: `${c} national law OR policy ${t}`, veri: `${c} ${t} data report`, elestiri: `${c} ${t} concerns report`, cozum: `${t} successful programme case study`,
  }
  const query = (q[s.want] + (s.recent ? ` after:${year - 3}` : '')).trim()
  return { query, tip: wants.find(w => w[0] === s.want)![2], url: 'https://www.google.com/search?udm=14&q=' + encodeURIComponent(query) }
}

/* ---------- Not kontrolü ---------- */
/** Bir nota bakıp eksiklerini söyler. Bilginin doğruluğunu bilemez. */
export function noteHints(n: Note, role = false): string[] {
  const out: string[] = [], all = `${n.title} ${n.claim}`, count = n.claim.trim().split(/\s+/).filter(Boolean).length
  if (/wikipedia/i.test(n.title + n.url) || /vikipedi/i.test(n.title)) out.push('Vikipedi’yi kaynak gösterme. Sayfanın altındaki asıl kaynağı aç.')
  else if (!n.url.trim()) out.push('Bağlantı yok. Kaynağı sonra bulamayabilirsin.')
  if (!/\b(19|20)\d\d\b/.test(all)) out.push('Yıl yok. Kaynağın tarihini adının yanına ekle.')
  if (count < 5) out.push('Çok kısa. Üç hafta sonra okusan anlayacağın kadar yaz.')
  else if (count > 70) out.push('Uzun. Kopyaladıysan kendi cümlene çevir, iki üç cümleye indir.')
  if (role) return out
  if (n.q === 1 && !/\d+\/\d+|\/RES\/|\b\d{3,4}\s*\((19|20)\d\d\)/i.test(all)) out.push('Karar numarası yok. Yazında kullanabilmek için numarayı ekle.')
  if (n.q === 4 && !/\d/.test(n.claim)) out.push('Sayı yok. Bu soru için ölçülmüş bir veri bul.')
  return out
}

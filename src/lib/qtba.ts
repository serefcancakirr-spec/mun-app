import type { Qtba } from './types'

export interface QType { id: string; name: string; asks: string; start: string; trap: string }
const types: Record<string, QType> = {
  denge: { id: 'denge', name: 'Denge sorusu', asks: 'İki iyi şey çatışıyor. Hangisinden ne kadar vazgeçeceğini söyle.', start: 'Both goals matter. … should come first, while … is protected by …', trap: 'Yalnızca bir tarafı anlatmak. İki tarafı da cevabında göster.' },
  sorumluluk: { id: 'sorumluluk', name: 'Sorumluluk sorusu', asks: 'İşi ya da parayı kimin üstleneceğini soruyor.', start: '… should lead this work, with support from …', trap: '“Uluslararası toplum” demek. Kurum ya da ülke grubu adı ver.' },
  derece: { id: 'derece', name: 'Derece sorusu', asks: 'Evet ya da hayır değil, ne kadar ve nerede sınır çizileceğini soruyor.', start: 'Only to the extent that …', trap: '“Tamamen” ya da “hiç” deyip bırakmak. Sınırı tarif et.' },
  karar: { id: 'karar', name: 'Karar sorusu', asks: 'Bir tarafı seçmeni istiyor. Önce tarafını, sonra nedenini söyle.', start: '… supports this, on the condition that …', trap: 'Yalnızca “yes” yazmak. Koşulunu ve nedenini ekle.' },
  neden: { id: 'neden', name: 'Neden sorusu', asks: 'Sorunun kaynağını soruyor. Bir iki ana neden seç ve kanıtla.', start: 'The main cause is …, as shown by …', trap: 'Nedenleri saymakla yetinmek. En önemlisini seç, çözümü ona bağla.' },
  tanim: { id: 'tanim', name: 'Tanım sorusu', asks: 'Kavramın sınırını çizmeni istiyor. Tanım değişince kimin etkilendiğini düşün.', start: 'For this committee, … should mean …', trap: 'Sözlük tanımı yazmak. BM belgelerinde kullanılan tanımı ara.' },
  yontem: { id: 'yontem', name: 'Yöntem sorusu', asks: 'Bir çözüm istiyor. Kim, neyi, nasıl yapacak ve parası nereden gelecek?', start: '… proposes that … be established under …', trap: '“İş birliği artırılmalı” gibi genel söz. Atılacak ilk adımı yaz.' },
  genel: { id: 'genel', name: 'Açık uçlu soru', asks: 'Kalıbı belli değil. Önce kendi kelimelerinle yeniden sor: Benden bir neden mi, bir taraf mı, bir çözüm mü istiyor?', start: '… believes that …, because …', trap: 'Soruyu tam anlamadan cevap yazmak.' },
}
export const qtypes = Object.values(types)

/** Sorunun türünü, içinde kaç soru olduğunu ve dikkat edilecek kelimeleri bulur. İngilizce sorular içindir. */
export function analyse(raw: string): { type: QType; many: boolean; hints: string[] } | null {
  const q = raw.trim().replace(/^(\(?\d+[.)]|[-•*])\s*/, '').toLowerCase()
  if (!q) return null
  const id = /\bbalanc|\bwithout\b|\bwhile (still |also )?\w+ing\b|\breconcil/.test(q) ? 'denge'
    : /\bto what extent\b|\bhow far\b|\bhow much\b/.test(q) ? 'derece'
    : /^who\b|\bwhose\b|\bresponsib|\bwhat (is the )?role\b|\bwho should\b|\bwhich (body|organ|states|countries)\b/.test(q) ? 'sorumluluk'
    : /^why\b|\bcauses?\b|\bfactors?\b|\breasons?\b/.test(q) ? 'neden'
    : /^(should|is|are|can|could|do|does|must|would|will|has|have)\b/.test(q) ? 'karar'
    : /\bdefin(e|ed|ition)\b|\bconstitutes?\b|\bcount as\b|\bwhat is meant\b/.test(q) ? 'tanim'
    : /\bhow\b|\bwhat (\w+ )?(measures?|steps?|mechanisms?|actions?|policies|solutions?|ways|can|could|should)\b/.test(q) ? 'yontem' : 'genel'
  const hints: string[] = []
  if (/\bdeveloping|\bleast developed|\bldcs?\b/.test(q)) hints.push('Gelişmekte olan ülkeleri soruyor. Para ve teknik destek kısmını atlama.')
  if (/\bmember states?\b|\bgovernments?\b|\bnational\b/.test(q)) hints.push('Devletlerin yapacağı işi soruyor. Yalnızca BM kurumlarına görev verme.')
  if (/\bcommittee\b|\bunited nations\b|\bthe un\b/.test(q)) hints.push('BM’nin yapacağı işi soruyor. Önerinin komitenin yetkisine girdiğini kontrol et.')
  if (/\bprevent/.test(q)) hints.push('“Prevent” diyor: olduktan sonraki yardım yetmez, önleyecek bir adım gerekir.')
  if (/\benforce|\bcomplian|\baccountab|\bmonitor/.test(q)) hints.push('Denetimi soruyor. Uymayana ne olacağını ya da kimin izleyeceğini yaz.')
  if (/\bfund|\bfinanc|\bpay\b/.test(q)) hints.push('Parayı soruyor. Kaynağı ve kimin yöneteceğini yaz.')
  return { type: types[id], many: (q.match(/\?/g)?.length ?? 0) > 1 || /\band (how|what|who|why|should|which)\b/.test(q), hints }
}

/** Yapıştırılan metni tek tek sorulara ayırır. */
export function splitQuestions(text: string): string[] {
  const out: string[] = []
  let cur = ''
  for (const line of text.split(/\n+/).map(x => x.trim()).filter(Boolean)) {
    const starts = /^(\(?\d+[.)]|[-•*])\s*/.test(line)
    if (starts && cur) { out.push(cur); cur = '' }
    cur = (cur + ' ' + line.replace(/^(\(?\d+[.)]|[-•*])\s*/, '')).trim()
    if (cur.endsWith('?')) { out.push(cur); cur = '' }
  }
  if (cur) out.push(cur)
  return [...new Set(out)]
}

export const qtbaParts: [keyof Omit<Qtba, 'id' | 'q'>, string, string][] = [
  ['stance', 'Ülkemin cevabı', 'Tek cümle. Soruyu doğrudan cevapla.'],
  ['why', 'Neden?', 'Ülkenin çıkarı, ilkesi ya da deneyimi.'],
  ['how', 'Ne yapılmalı?', 'Atılacak ilk somut adım.'],
  ['who', 'Kim yapacak, kim ödeyecek?', 'Kurum adı ve para kaynağı.'],
  ['proof', 'Kanıt', 'Karar numarası, sayı ya da ülkenin yaptığı iş. Yılı ve kaynağıyla.'],
]
export const missing = (x: Qtba) => qtbaParts.filter(([k]) => !x[k].trim()).map(([, t]) => t)
export const qtbaText = (list: Qtba[]) => list.map((x, i) => [`${i + 1}. ${x.q}`, ...qtbaParts.filter(([k]) => x[k].trim()).map(([k, t]) => `${t.endsWith('?') ? t : t + ':'} ${x[k].trim()}`)].join('\n')).join('\n\n')

import { securityCouncilOnly } from '../data/phrases'
import { words } from './logic'
import type { Clause, Conference } from './types'

/** THIMUN'un örnek karar belgesinde Güvenlik Konseyi'ne ayrılan kalıplar */
export const thimunCouncilOnly = ['Condemns', 'Decides', 'Declares accordingly', 'Demands', 'Proclaims', 'Strongly condemns']
export const councilOnly = (ruleset: Conference['ruleset']) => (ruleset === 'thimun' ? thimunCouncilOnly : securityCouncilOnly)

const subLine = /^\s*[a-z]\)\s*/
export const subCount = (text: string) => text.split('\n').filter(l => subLine.test(l)).length
/** Maddenin sonuna sıradaki alt madde harfini ekler. */
export function addSub(text: string): string {
  const n = subCount(text)
  return `${n ? text.trimEnd() : text.trim().replace(/[.,;:\s]+$/, '') + ':'}\n${String.fromCharCode(97 + Math.min(n, 25))}) `
}

export interface ClauseParts { verb: string; who: string; what: string; how: string; money: string; when: string }
export const clauseVerbs: [string, string][] = [['Invites', 'davet eder, en yumuşağı'], ['Encourages', 'teşvik eder'], ['Recommends that', 'tavsiye eder'], ['Requests', 'bir kurumdan ister'], ['Calls upon', 'çağrıda bulunur'], ['Urges', 'ısrarla çağırır']]
/** Cevaplardan tek bir karar maddesi kurar. */
export function buildClause(p: ClauseParts): { phrase: string; text: string; missing: string[] } {
  const c = (s: string) => s.trim().replace(/[.,;\s]+$/, ''), that = p.verb === 'Recommends that'
  const bare = c(p.what).replace(/^to\s+/i, ''), strip = (s: string, r: RegExp) => c(s).replace(r, '')
  const how = strip(p.how, /^(through|by)\s+/i), money = strip(p.money, /^(financed by|funded by|financed through|through)\s+/i), when = strip(p.when, /^(by|within)\s+/i)
  const time = when && (/^within/i.test(p.when.trim()) || /^(\d+|one|two|three|four|five|six|ten)\b.*\b(day|week|month|year)s?$/i.test(when) ? `within ${when}` : `by ${when}`)
  const body = [c(p.who) || '[kim]', that ? '' : 'to', bare || '[ne yapacak]', how && `through ${how}`, time].filter(Boolean).join(' ')
  return {
    phrase: that ? 'Recommends' : p.verb, text: (that ? 'that ' : '') + body + (money ? `, financed by ${money}` : ''),
    missing: [...(c(p.who) ? [] : ['Kim yapacak?']), ...(bare ? [] : ['Ne yapacak?']), ...(how ? [] : ['Nasıl yapacak?']), ...(money ? [] : ['Parası nereden gelecek?']), ...(when ? [] : ['Ne zamana kadar?'])],
  }
}

export interface Advice { /** Hangi madde? */ at?: string; text: string }
/** Kararı okuyup öneri verir. Dil bilgisini ya da fikri değerlendirmez. */
export function reviewResolution(c: Conference): Advice[] {
  const r = c.resolution, pre = r.clauses.filter(x => x.kind === 'pre'), op = r.clauses.filter(x => x.kind === 'op'), out: Advice[] = [], thimun = c.ruleset === 'thimun'
  if (!r.clauses.length) return []
  if (!pre.length) out.push({ text: 'Giriş maddesi yok. Bu kararın neden gerektiğini anlatan bir madde ekle.' })
  if (!op.length) out.push({ text: 'Karar maddesi yok. Komitenin ne yapmasını istediğini yaz.' })
  if (!r.title.trim()) out.push({ text: 'Kararın konusu boş.' })
  const name = (x: Clause) => (x.kind === 'pre' ? `Giriş maddesi ${pre.indexOf(x) + 1}` : `Karar maddesi ${op.indexOf(x) + 1}`)
  const seen = new Set<string>()
  for (const x of r.clauses) {
    const at = name(x), say = (text: string) => out.push({ at, text }), t = x.text.trim(), n = subCount(t)
    if (!t) { say('Metni boş.'); continue }
    if (/\b(I|we|our|my)\b/i.test(t.replace(/\bi\)/g, ''))) say('“I”, “we” ya da “our” geçiyor. Karar, komitenin ağzından yazılır.')
    if (n === 1) say('Tek alt madde olmaz. İkinci bir alt madde ekle ya da onu ana cümleye kat.')
    if (c.committee !== 'SC' && councilOnly(c.ruleset).includes(x.phrase)) say(`“${x.phrase}” Güvenlik Konseyi’ne ayrılmış bir fiil. “Urges” ya da “Calls upon” dene.`)
    if (thimun && seen.has(x.phrase)) say(`“${x.phrase}” daha önce kullanıldı. THIMUN’da kalıplar tekrar edilmez.`)
    seen.add(x.phrase)
    if (/[.;]\s+\S/.test(t.split('\n')[0].replace(/\b(e\.g|i\.e|No|Mr|Ms|Dr|U\.N)\./g, ''))) say('Maddenin içinde nokta ya da noktalı virgül var. Bir maddede tek cümle olsun.')
    if (x.kind === 'op') {
      if (words(t) < 6) say('Çok kısa. Kim yapacak, nasıl yapacak?')
      else if (words(t) > 60 && !n) say('Uzun bir madde. İkiye böl ya da alt maddeler kullan.')
    } else if (n) say('Giriş maddesinde alt madde kullanılmaz. Ayrıntıyı karar maddesine taşı.')
  }
  const all = op.map(x => x.text).join(' ')
  if (op.length > 1) {
    if (!/financ|fund|contribut|donor|budget|fee\b|resources/i.test(all)) out.push({ text: 'Paranın nereden geleceği hiçbir maddede yazmıyor. İlk soru bu olabilir.' })
    if (!/report|review|monitor|evaluat|assess/i.test(all)) out.push({ text: 'Sonuçları kimin takip edeceği yazmıyor. Bir rapor ya da değerlendirme maddesi düşün.' })
  }
  if (thimun) {
    const total = op.reduce((k, x) => k + 1 + Math.max(0, subCount(x.text) - 1), 0)
    if (total > 20) out.push({ text: `Karar ${total} madde sayılıyor. THIMUN’da sınır 20. İlk alt madde ana maddeyle birlikte sayılır.` })
  }
  return out
}

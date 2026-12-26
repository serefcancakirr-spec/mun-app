import type { Bill, Brief, Order } from './types'

export type OrderKind = Order['kind']
export const orderKinds: [OrderKind, string, string][] = [
  ['kisisel', 'Kişisel directive', 'Yalnızca kendi yetkini kullanır, oylanmaz.'], ['ortak', 'Ortak directive', 'Birkaç kişi yetkilerini birleştirir.'], ['komite', 'Komite directive’i', 'Bütün kurulun onayını ister.'],
  ['not', 'Kriz notu', 'Gizli planın için backroom’a yazarsın.'], ['mesaj', 'Communiqué', 'Başka bir devlete ya da gruba resmî mesaj.'], ['basin', 'Press release', 'Halka ve basına açıklama.']]
const heads: Record<OrderKind, string> = { kisisel: 'PERSONAL DIRECTIVE', ortak: 'JOINT DIRECTIVE', komite: 'COMMITTEE DIRECTIVE', not: 'CRISIS NOTE', mesaj: 'COMMUNIQUÉ', basin: 'PRESS RELEASE' }
/** Emir mi, yoksa dışarıya giden bir mesaj mı? */
export const isOrder = (k: OrderKind) => k !== 'mesaj' && k !== 'basin'
export const newOrder = (id: string, kind: OrderKind = 'kisisel'): Order => ({ id, kind, title: '', from: '', who: '', what: '', how: '', when: '', goal: '', backup: '' })
const end = (s: string) => s.trim().replace(/([^.!?…”"])$/, '$1.')
const bare = (s: string) => s.trim().replace(/[.!?]+$/, '')

export function orderText(o: Order, me: string): string {
  const by = [me, ...(o.kind === 'ortak' || o.kind === 'komite' ? o.from.split(',') : [])].map(x => x.trim()).filter(Boolean).join(', ')
  const top = [heads[o.kind], o.title.trim() && `Title: ${o.title.trim()}`, `From: ${by}`]
  const line = (label: string, v: string) => v.trim() && `${label}: ${end(v)}`
  if (!isOrder(o.kind)) return [...[...top, o.kind === 'mesaj' && o.who.trim() && `To: ${o.who.trim()}`].filter(Boolean), '', ...[o.what, o.goal].filter(x => x.trim()).map(end)].join('\n').trim()
  const subject = o.kind === 'kisisel' ? 'I order' : o.kind === 'not' ? 'I ask' : o.kind === 'ortak' ? 'We order' : 'The committee orders'
  const main = `${subject} ${bare(o.who) || '[who]'} to ${bare(o.what).replace(/^to /i, '') || '[do what]'}${o.when.trim() ? ` ${bare(o.when)}` : ''}.`
  return [...top.filter(Boolean), '', main, ...[line('How', o.how), line('Purpose', o.goal), line('If this fails', o.backup)].filter(Boolean)].join('\n')
}
/** Backroom'un soracağı sorular. Metnin iyi olup olmadığını değil, neyin eksik olduğunu söyler. */
export function orderGaps(o: Order): string[] {
  const out: string[] = [], count = (s: string) => s.trim().split(/\s+/).filter(Boolean).length
  if (!isOrder(o.kind)) {
    if (o.kind === 'mesaj' && !o.who.trim()) out.push('Kime gittiği yazmıyor.')
    if (count(o.what) < 8) out.push('Mesaj çok kısa. Ne olduğunu ve ne yaptığınızı söyle.')
    if (!o.goal.trim()) out.push('Karşındakinden ne istediğini ekle.')
    return out
  }
  if (!o.who.trim()) out.push('Emri kim uygulayacak? Birlik, kurum ya da kişi adı yaz.')
  if (count(o.what) < 3) out.push('Ne yapılacağı belirsiz. Bir fiil, bir yer ve bir sayı kullan.')
  if (!o.how.trim()) out.push('Nasıl yapılacağı yazmıyor. Backroom boşluğu kendisi doldurur.')
  if (!o.when.trim()) out.push('Ne zaman? Saat ya da gün ekle.')
  if (!o.backup.trim()) out.push('Ters giderse ne olacak? Bir cümle yeter.')
  if ((o.kind === 'ortak') && !o.from.trim()) out.push('Ortak directive’de diğer imzaları da yaz.')
  return out
}

export const newBill = (): Bill => ({ title: '', purpose: '', sponsors: '', findings: ['', ''], sections: [{ id: 'a', head: '', text: '' }], money: '', start: '' })
/** roma: ABD tasarısı yerine senato kararı biçimi kullanılır. */
export function billText(b: Bill, roma = false, us = true): string {
  const facts = b.findings.map(x => x.trim()).filter(Boolean), body = b.sections.filter(s => s.text.trim() || s.head.trim()), title = b.title.trim()
  if (roma) return ['DECREE OF THE SENATE', title && `Concerning ${title}`, b.sponsors.trim() && `Proposed by: ${b.sponsors.trim()}`, '', ...facts.map(x => `Whereas ${bare(x)};`), facts.length ? '' : false,
    'The Senate has decided:', ...body.map((s, i) => `${i + 1}. ${end([s.head.trim() && `${bare(s.head)}.`, s.text.trim()].filter(Boolean).join(' '))}`)].filter(x => x !== false && x !== undefined).join('\n').replace(/\n{3,}/g, '\n\n')
  const secs: [string, string][] = [['Short title', `This Act may be cited as the “${title || '[short title]'}”.`]]
  if (facts.length) secs.push(['Findings', [us ? 'Congress finds the following:' : 'Parliament finds the following:', ...facts.map((x, i) => `(${i + 1}) ${end(x)}`)].join('\n')])
  body.forEach(s => secs.push([s.head.trim() || 'Requirements', end(s.text)]))
  if (b.money.trim()) secs.push(['Authorization of appropriations', `There is authorized to be appropriated ${bare(b.money)} to carry out this Act.`])
  if (b.start.trim()) secs.push(['Effective date', `This Act shall take effect ${bare(b.start)}.`])
  return ['A BILL', `To ${bare(b.purpose).replace(/^to /i, '') || '[purpose]'}.`, b.sponsors.trim() && `Sponsors: ${b.sponsors.trim()}`, '', us ? 'Be it enacted by the Senate and House of Representatives of the United States of America in Congress assembled,' : 'Be it enacted by Parliament as follows:', '',
    ...secs.flatMap(([h, t], i) => [`${us ? (i ? 'SEC. ' : 'SECTION ') : ''}${i + 1}. ${bare(h).toUpperCase()}.`, t, ''])].join('\n').replace(/\n{3,}/g, '\n\n').trim()
}
export function billGaps(b: Bill, roma = false): string[] {
  const out: string[] = [], body = b.sections.filter(s => s.text.trim())
  if (!b.title.trim()) out.push(roma ? 'Kararın konusunu yaz.' : 'Kısa bir ad ver.')
  if (!roma && !b.purpose.trim()) out.push('Amacı tek cümleyle yaz.')
  if (!b.findings.some(x => x.trim())) out.push('En az bir gerçek ekle: Bu neden gerekli?')
  if (!body.length) out.push('En az bir bölümde yapılacak işi yaz.')
  if (!roma && body.some(s => !/\bshall\b|\bmay\b/i.test(s.text))) out.push('Bir bölümde “shall” yok. Görevi kimin yapacağını “… shall …” ile yaz.')
  if (!roma && !b.money.trim()) out.push('Para nereden gelecek? Tutarı ekle.')
  if (!roma && !b.start.trim()) out.push('Yasa ne zaman başlayacak?')
  return out
}

export type SenateVote = 'cloture' | 'yasa' | 'anlasma' | 'veto'
/** 100 senatörün hepsi oy verirse. tie: eşitlikte başkan yardımcısı belirler. */
export function senateResult(kind: SenateVote, yes: number): { need: number; pass: boolean; tie: boolean } {
  const need = kind === 'cloture' ? 60 : kind === 'yasa' ? 51 : 67
  return { need, pass: yes >= need, tie: kind === 'yasa' && yes === 50 }
}
/** Komitedeki sayılara göre: oran, evet ve hayır oyları üzerinden hesaplanır. */
export function shareResult(yes: number, no: number, kind: SenateVote): { pass: boolean; need: number } {
  const all = yes + no, need = kind === 'cloture' ? Math.ceil(all * 0.6 - 1e-9) : kind === 'yasa' ? Math.floor(all / 2) + 1 : Math.ceil((all * 2) / 3 - 1e-9)
  return { pass: all > 0 && yes >= need, need }
}

export const newBrief = (): Brief => ({ role: 'davaci', title: '', facts: ['', ''], issues: [{ id: 'a', q: '', rule: '', apply: '', end: '' }], counter: '', relief: '' })
export function briefText(b: Brief, me: string): string {
  const judge = b.role === 'yargic', facts = b.facts.map(x => x.trim()).filter(Boolean), issues = b.issues.filter(x => [x.q, x.rule, x.apply, x.end].some(y => y.trim()))
  const ask = (s: string) => s.trim().replace(/([^.!?])$/, '$1?')
  return [judge ? 'OPINION' : b.role === 'davaci' ? 'MEMORIAL OF THE APPLICANT' : 'MEMORIAL OF THE RESPONDENT', `Case: ${b.title.trim() || '[name of the case]'}`, `${judge ? 'Written by' : 'Submitted by'}: ${me}`, '',
    ...(facts.length ? ['STATEMENT OF FACTS', ...facts.map((x, i) => `${i + 1}. ${end(x)}`), ''] : []),
    ...issues.flatMap((x, i) => [`${judge ? 'QUESTION' : 'ARGUMENT'} ${i + 1}`, ...([[x.q.trim() && ask(x.q), 'Issue'], [x.rule.trim() && end(x.rule), 'Rule'], [x.apply.trim() && end(x.apply), 'Application'], [x.end.trim() && end(x.end), 'Conclusion']] as [string, string][]).filter(y => y[0]).map(([t, h]) => `${h}: ${t}`), '']),
    ...(b.counter.trim() ? [judge ? 'THE OTHER VIEW' : 'ANSWER TO THE OTHER SIDE', end(b.counter), ''] : []),
    ...(b.relief.trim() ? judge ? ['DECISION', `For these reasons, the Court ${bare(b.relief)}.`] : ['PRAYER FOR RELIEF', `For these reasons, we ask the Court to ${bare(b.relief).replace(/^to /i, '')}.`] : [])].join('\n').trim()
}
/** Metinde eksik kalan parçalar */
export function briefGaps(b: Brief): string[] {
  const out: string[] = [], some = b.issues.filter(x => x.q.trim() || x.rule.trim() || x.apply.trim() || x.end.trim())
  if (!b.title.trim()) out.push('Davanın adını yaz.')
  if (b.facts.filter(x => x.trim()).length < 2) out.push('En az iki olay yaz, tarihleriyle.')
  if (!some.length) out.push('En az bir soruyu cevapla.')
  if (some.some(x => !x.rule.trim())) out.push('Bir bölümde kural yok. Hangi maddeye dayanıyorsun?')
  if (some.some(x => x.rule.trim() && !x.apply.trim())) out.push('Kuralın bu olaya nasıl uyduğunu yaz.')
  if (some.some(x => x.apply.trim() && !x.end.trim())) out.push('Bir bölümün sonucu yazılmamış.')
  if (!b.counter.trim()) out.push('Karşı tarafın iddiasına bir cevap ekle.')
  if (!b.relief.trim()) out.push(b.role === 'yargic' ? 'Mahkeme ne karar verdi? Son cümleyi yaz.' : 'Mahkemeden ne istediğini yaz.')
  return out
}

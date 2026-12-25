import { axes, clause, countries, news, roles, scenes, type Axis, type Country, type Draft, type Mood, type SceneId, type Want } from '../data/game'
import type { Track } from '../data/lessons'

export type Stage = SceneId | 'konusma' | 'gorusme1' | 'gorusme2' | 'haber' | 'taslak' | 'degisiklik' | 'oylama'
/** THIMUN’da görüşme ve yazma baştadır, konuşmalar sonra gelir. */
export const stages: Record<Track, Stage[]> = {
  hmun: ['acilis', 'konusma', 'gorusme1', 'haber', 'taslak', 'onay', 'gorusme2', 'degisiklik', 'kapanis', 'oylama'],
  thimun: ['acilis', 'gorusme1', 'taslak', 'onay', 'konusma', 'haber', 'gorusme2', 'degisiklik', 'kapanis', 'oylama'],
}
export interface Run {
  role: string; track: Track; at: number; rep: number; news: number
  rel: Record<string, number>; known: Record<string, number>; promises: Record<string, Want>
  talks: number; draft: Draft | null
  /** Son seçimin sonucu. Doluysa “Devam” beklenir. */
  after: string
  amend: { by: string; axis: Axis; to: string } | null
  /** Usulde yanlış yapılan yerlerin dersleri */
  review: string[]
  end: string
}
export type Reply = 'soz' | 'dinle' | 'baski'
const TALKS = { gorusme1: 4, gorusme2: 3 }

export const newRun = (role: string, track: Track, rnd: () => number = Math.random): Run => ({ role, track, at: 0, rep: 0, news: Math.floor(rnd() * news.length), rel: {}, known: {}, promises: {}, talks: 0, draft: null, after: '', amend: null, review: [], end: '' })
export const stageOf = (r: Run) => stages[r.track][r.at]
export const roleOf = (r: Run) => roles.find(x => x.id === r.role)!
const add = (o: Record<string, number>, id: string, n: number) => ({ ...o, [id]: (o[id] ?? 0) + n })
const has = (d: Draft, [a, o]: Want) => d[a] === o

export type Vote = 'evet' | 'cekimser' | 'hayir'
/** Bir ülkenin taslağa bakışı ve nedeni */
export function opinion(r: Run, c: Country, d: Draft): { score: number; vote: Vote; why: string[] } {
  let score = 33 + r.rep / 2 + (r.rel[c.id] ?? 0)
  const why: string[] = []
  if (has(d, c.like)) { score += 17; why.push(`Önceliği metinde: ${clause(...c.like).short}.`) } else why.push(`Önceliği metinde yok: ${clause(...c.like).short}.`)
  if (has(d, c.also)) { score += 9; why.push(`Şunu da beğendi: ${clause(...c.also).short}.`) }
  if (has(d, c.red)) { score -= 24; why.push(`Kırmızı çizgisi metinde: ${clause(...c.red).short}.`) }
  const p = r.promises[c.id]
  if (p) { if (has(d, p)) { score += 6; why.push('Verdiğin sözü tuttun.') } else { score -= 14; why.push('Ona verdiğin sözü tutmadın.') } }
  if ((r.rel[c.id] ?? 0) >= 10) why.push('Seninle iyi anlaştı.')
  if ((r.rel[c.id] ?? 0) <= -8) why.push('Sana kırgındı.')
  return { score, vote: score >= 55 ? 'evet' : score >= 46 ? 'cekimser' : 'hayir', why }
}
export function tally(r: Run, d: Draft) {
  const votes = countries.map(c => ({ c, ...opinion(r, c, d) })), n = (v: Vote) => votes.filter(x => x.vote === v).length
  const yes = n('evet') + 1, no = n('hayir')
  return { votes, yes, no, abstain: n('cekimser'), passed: yes > no }
}

/** İlişki değişimi: karşındakinin hâline uyan cevap daha çok işe yarar. */
const effect: Record<Mood, Record<Reply, number>> = {
  cekingen: { dinle: 12, soz: 6, baski: -12 }, aceleci: { dinle: 3, soz: 10, baski: -3 }, temkinli: { dinle: 9, soz: 5, baski: -10 },
}
const reaction: Record<Mood, Record<Reply, string>> = {
  cekingen: { dinle: 'Ona zaman verdin. Açıldı ve bir şey daha anlattı.', soz: 'Sevindi, ama sözünü tutup tutmayacağını merak ediyor.', baski: 'Sesini kesti ve geri çekildi. Çekingen bir delegeyi sıkıştırmak ters teper.' },
  aceleci: { dinle: '“Bunu anlattım zaten” dedi. Acelesi olan delege somut bir teklif bekliyor.', soz: '“Harika, yaz bunu” dedi ve adını defterine not etti.', baski: 'Omzunu silkti ve başka gruba geçti.' },
  temkinli: { dinle: 'Nedenini anlattı. Onu ciddiye aldığını görünce yumuşadı.', soz: '“Metinde görünce inanırım” dedi, ama not aldı.', baski: 'Kaşlarını çattı. Temkinli bir delege acele ettirilmekten hoşlanmaz.' },
}
export const replies = (c: Country): [Reply, string, string][] => [
  ['dinle', 'Nedenini sor ve dinle', 'I see. Could you tell me why this matters to your country?'],
  ['soz', 'Söz ver', `We will include ${clause(...c.like).say} in our draft.`],
  ['baski', 'Destek için bastır', 'We need your vote now. Are you with us or not?'],
]

const enter = (r: Run): Run => { const s = stageOf(r); return s === 'gorusme1' || s === 'gorusme2' ? { ...r, talks: TALKS[s] } : s === 'degisiklik' ? { ...r, amend: propose(r) } : r }
/** Sonraki aşamaya geçer. */
export const next = (r: Run): Run => enter({ ...r, at: Math.min(r.at + 1, stages[r.track].length - 1), after: '' })

export function pickScene(r: Run, i: number): Run {
  const s = scenes[r.track][stageOf(r) as SceneId], p = s.picks[i]
  return { ...r, rep: r.rep + p.rep, after: p.after, review: p.rep < 0 && !r.review.includes(s.lesson) ? [...r.review, s.lesson] : r.review }
}
export function pickNews(r: Run, i: number): Run {
  const p = news[r.news].picks[i]
  return { ...r, rep: r.rep + p.rep, rel: p.to.reduce((o, [id, n]) => add(o, id, n), r.rel), after: p.after }
}
/** Konuşma: giriş cümlesi ve vurgulanan başlık */
export function speak(r: Run, opener: { rep: number; after: string }, axis: Axis): Run {
  const warm = countries.filter(c => c.like[0] === axis)
  return { ...r, rep: r.rep + opener.rep, rel: warm.reduce((o, c) => add(o, c.id, 5), r.rel), after: `${opener.after} “${axes.find(a => a.id === axis)!.title}” başlığını öne çıkarman şu ülkelerin ilgisini çekti: ${warm.map(c => c.id).join(', ') || 'henüz kimse'}.`, review: opener.rep < 0 && !r.review.includes('konusma') ? [...r.review, 'konusma'] : r.review }
}
export function talk(r: Run, id: string, reply: Reply): Run {
  const c = countries.find(x => x.id === id)!
  if (r.talks < 1) return r
  return { ...r, talks: r.talks - 1, rel: add(r.rel, id, effect[c.mood][reply]), known: { ...r.known, [id]: Math.min(2, (r.known[id] ?? 0) + (reply === 'dinle' ? 2 : 1)) }, promises: reply === 'soz' ? { ...r.promises, [id]: c.like } : r.promises, after: `${id} delegesi: ${reaction[c.mood][reply]}` }
}
export const write = (r: Run, draft: Draft): Run => ({ ...r, draft, after: 'Metin hazır. Yazdığın her madde bazı ülkeleri yaklaştırdı, bazılarını uzaklaştırdı. Birazdan göreceksin.' })

/** Taslağı desteklemeyen bir ülke, en çok oy getirecek değişikliği önerir. */
export function propose(r: Run): Run['amend'] {
  const d = r.draft!, now = tally(r, d)
  let best: Run['amend'] = null, top = -Infinity
  for (const a of axes) for (const o of a.options) {
    if (o.id === d[a.id]) continue
    const by = now.votes.find(v => v.vote !== 'evet' && (has({ ...d, [a.id]: o.id }, v.c.like) || has({ ...d, [a.id]: o.id }, v.c.also)) && ![v.c.like, v.c.also].some(w => w[0] === a.id && has(d, w)))
    if (!by) continue
    const t = tally(r, { ...d, [a.id]: o.id }), gain = t.yes - t.no
    if (gain > top) { top = gain; best = { by: by.c.id, axis: a.id, to: o.id } }
  }
  return best
}
export type Answer = 'kabul' | 'red' | 'ara'
export function answerAmend(r: Run, a: Answer): Run {
  const { by, axis, to } = r.amend!, d = r.draft!, changed = { ...d, [axis]: to }
  if (a === 'ara') return { ...r, rel: add(r.rel, by, 9), rep: r.rep + 1, after: `Maddeyi değiştirmeden, iki yıl sonra yeniden bakılmasını önerdin. ${by} delegesi istediğini almadı, ama dinlendiğini hissetti ve önerisini geri çekti.` }
  if (r.track === 'hmun' && a === 'kabul') return { ...r, draft: changed, rel: add(r.rel, by, 8), after: 'Bütün sponsorlar kabul etti. Değişiklik friendly sayıldı ve oylanmadan metne girdi.' }
  // Oylanan değişiklik: her ülke, metin kendisine yaklaşıyorsa evet der. Senin tavrın da bir oydur.
  let yes = a === 'kabul' ? 1 : 0, no = a === 'kabul' ? 0 : 1
  for (const c of countries) { const x = opinion(r, c, changed).score - opinion(r, c, d).score; if (x > 0) yes++; else if (x < 0) no++ }
  const ok = r.track === 'hmun' ? yes >= 2 * no : yes > no
  const rule = r.track === 'hmun' ? 'Sen karşı çıktığın için değişiklik unfriendly sayıldı ve üçte iki arandı' : 'THIMUN’da her değişiklik oylanır'
  return { ...r, draft: ok ? changed : d, rel: add(r.rel, by, a === 'kabul' ? 8 : -9), after: `${rule}. Sonuç: ${yes} evet, ${no} hayır. ${ok ? 'Değişiklik metne girdi.' : 'Değişiklik düştü.'}` }
}

export function mandate(r: Run) {
  const role = roleOf(r), d = r.draft!
  return { goals: role.goals.map(g => ({ g, ok: has(d, g) })), crossed: has(d, role.red) }
}
export function endingOf(r: Run) {
  const m = mandate(r), all = m.goals.every(g => g.ok), { passed } = tally(r, r.draft!)
  return passed ? (m.crossed ? 'bedel' : all ? 'usta' : 'uzlasma') : all && !m.crossed ? 'ilke' : 'ders'
}
/** Tek maddesi değişseydi en çok evet getirecek seçim */
export function betterClause(r: Run) {
  const d = r.draft!, yes = tally(r, d).yes
  let best: { axis: Axis; to: string; yes: number } | null = null
  for (const a of axes) for (const o of a.options) if (o.id !== d[a.id]) { const y = tally(r, { ...d, [a.id]: o.id }).yes; if (y > (best?.yes ?? yes)) best = { axis: a.id, to: o.id, yes: y } }
  return best
}
/** Kayıttan gelen oyun hâlâ açılabilir mi? */
export function validRun(x: unknown): x is Run {
  const r = x as Run
  return !!r && typeof r === 'object' && (r.track === 'hmun' || r.track === 'thimun') && roles.some(y => y.id === r.role) && !!stages[r.track][r.at] && !!news[r.news] && typeof r.rep === 'number' && typeof r.talks === 'number' && typeof r.after === 'string' && Array.isArray(r.review)
    && [r.rel, r.known, r.promises].every(o => !!o && typeof o === 'object') && (r.draft ? axes.every(a => a.options.some(o => o.id === r.draft![a.id])) : r.at <= stages[r.track].indexOf('taslak')) && (!r.amend || axes.some(a => a.id === r.amend!.axis && a.options.some(o => o.id === r.amend!.to)))
}

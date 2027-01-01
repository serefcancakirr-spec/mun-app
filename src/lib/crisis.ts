import { meters, type Crisis, type Directive, type Effect, type Event, type Meter, type Option } from '../data/crisis'
import type { Form } from '../data/crisisFile'

export type Levels = Record<Meter, number>
export interface Log { from: string; choice: string; en?: boolean; eff: Effect; after: string; seconds: number; /** Yazarak oynanınca delegenin metni, biçimi ve bulunan ayrıntı sayısı */ text?: string; form?: Form; score?: number }
export interface Play { at: number; levels: Levels; flags: string[]; log: Log[] }
export const startPlay = (): Play => ({ at: 0, levels: { halk: 45, dost: 45, kasa: 70 }, flags: [], log: [] })
/** Kriz sürdükçe her aşamada kendiliğinden kaybedilen */
export const drift: Effect = [-3, -3, 0]
/** Karar yetişmezse */
export const late: Effect = [-8, -6, -2]

export const eventFor = (events: Event[], flags: string[]) => events.find(e => e.if && flags.includes(e.if)) ?? events.find(e => !e.if)!
export const apply = (p: Play, entry: Log, flag?: string): Play => ({
  at: p.at + 1, flags: flag ? [...p.flags, flag] : p.flags, log: [...p.log, entry],
  levels: Object.fromEntries(meters.map(([m], i) => [m, Math.max(0, Math.min(100, p.levels[m] + entry.eff[i] + drift[i]))])) as Levels,
})
export const decide = (p: Play, e: Event, o: Option | null, seconds: number): Play =>
  o ? apply(p, { from: e.from, choice: o.text, en: o.en, eff: o.eff, after: o.after, seconds }, o.flag)
    : apply(p, { from: e.from, choice: 'Karar yetişmedi', eff: late, after: 'Süre doldu ve kurul karar veremedi. Olaylar senin yerine ilerledi.', seconds })

export const directiveText = (d: Directive, picks: number[]) => picks.map((n, i) => d.parts[i].options[n].en).join(' ')
export function order(p: Play, d: Directive, picks: number[] | null, seconds: number): Play {
  if (!picks) return apply(p, { from: 'Directive', choice: 'Directive yetişmedi', eff: late, after: 'Süre doldu. Ekipler emir beklerken zaman kaybetti.', seconds })
  const points = picks.reduce((n, x, i) => n + d.parts[i].options[x].points, 0)
  const [eff, after]: [Effect, string] = points === 6 ? [[11, 8, 1], 'Ekipler directive’i okur okumaz işe başladı. Soracak bir şey kalmamıştı.'] : points === 5 ? [[8, 6, 0], 'Ekipler hemen işe başladı. Yalnızca küçük bir ayrıntıyı sordular.'] : points >= 3 ? [[4, 2, -4], 'Ekipler ne istediğini anladı, ama eksikleri sormak zaman aldı.'] : [[-7, -5, -5], 'Kimse ne yapacağını anlamadı. Herkes farklı bir işe girişti.']
  return apply(p, { from: 'Directive', choice: directiveText(d, picks), en: true, eff, after: `${after} ${picks.map((x, i) => d.parts[i].options[x].note).join(' ')}`, seconds })
}
export const collapsed = (p: Play) => meters.some(([m]) => p.levels[m] <= 0)
export const finished = (c: Crisis, p: Play) => collapsed(p) || p.at >= c.steps.length
export function crisisEnding(p: Play) {
  const v = meters.map(([m]) => p.levels[m]), low = Math.min(...v)
  return low <= 0 ? 'coktu' : low >= 45 ? 'tam' : low >= 25 ? 'denge' : 'bedel'
}

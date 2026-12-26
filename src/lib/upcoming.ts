import data from '../data/conferences.json'
import type { RulesetId } from '../data/rules'
import type { Data } from './types'
import { daysUntil } from './logic'

/** Bilgiler yalnızca konferansın kendi sitesinden ya da kullanıcının gönderdiği Instagram duyurusundan alınır, url o sayfadır. Gavelling, mymun ve Munpoint listelerini kopyalamayı yasaklıyor.
    ruleset ve level yalnızca site yazıyorsa doldurulur. */
export interface Mun { name: string; start: string; end: string; country: string; city: string; cityEn?: string; url: string; ruleset?: RulesetId; level?: 'orta' | 'lise' | 'karma'; /** Başvurunun son günü */ apply?: string }
export const checked = data.checked
export const allMuns = data.list as Mun[]

/** Bitmemiş konferanslar, en yakını önce */
export const upcoming = (now = new Date(), list = allMuns) => list.filter(m => (daysUntil(m.end, now) ?? -1) >= 0).sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name))

export const near = (list: Mun[], n: Data['near']) => list.filter(m => (!n?.country || m.country === n.country) && (!n?.city || m.city === n.city))
/** Seçenekler ve kaçar konferans olduğu. Türkiye önce, sonra alfabetik */
export function places(list: Mun[], key: 'country' | 'city'): [string, number][] {
  const n = new Map<string, number>()
  for (const m of list) n.set(m[key], (n.get(m[key]) ?? 0) + 1)
  return [...n].sort((a, b) => +(b[0] === 'Türkiye') - +(a[0] === 'Türkiye') || a[0].localeCompare(b[0], 'tr'))
}

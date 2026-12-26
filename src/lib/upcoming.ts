import data from '../data/conferences.json'
import type { RulesetId } from '../data/rules'
import { daysUntil } from './logic'

/** Bilgiler yalnızca konferansın kendi sitesinden alınır, url o sayfadır. Gavelling, mymun ve Munpoint listelerini kopyalamayı yasaklıyor.
    ruleset ve level yalnızca site yazıyorsa doldurulur. */
export interface Mun { name: string; start: string; end: string; city: string; cityEn?: string; url: string; ruleset?: RulesetId; level?: 'orta' | 'lise' | 'karma'; /** Başvurunun son günü */ apply?: string }
export const checked = data.checked
export const allMuns = data.list as Mun[]

/** Bitmemiş konferanslar, en yakını önce */
export const upcoming = (now = new Date(), list = allMuns) => list.filter(m => (daysUntil(m.end, now) ?? -1) >= 0).sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name))

import data from '../data/conferences.json'
import { rulesets, type RulesetId } from '../data/rules'
import type { Data } from './types'
import { daysUntil } from './logic'
import { isNative } from './native'
import { SITE } from './site'
import { useSyncExternalStore } from 'react'

/** Bilgiler yalnızca konferansın kendi sitesinden ya da kullanıcının gönderdiği Instagram duyurusundan alınır, url o sayfadır. Gavelling, mymun ve Munpoint listelerini kopyalamayı yasaklıyor.
    ruleset ve level yalnızca site yazıyorsa doldurulur. */
export interface Mun { name: string; start: string; end: string; country: string; city: string; cityEn?: string; url: string; ruleset?: RulesetId; level?: 'orta' | 'lise' | 'karma'; /** Başvurunun son günü */ apply?: string }
export let checked = data.checked
export let allMuns = data.list as Mun[]

const KEY = 'mun-app-konferanslar', isDay = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && daysUntil(s) !== null
const str = (s: unknown): s is string => typeof s === 'string' && s.length > 0 && s.length < 300
/** Siteden gelen listeyi denetler. Bozuk satırlar atlanır, liste kullanılamıyorsa null döner. */
export function readMuns(x: unknown): { checked: string; list: Mun[] } | null {
  const d = x as { checked?: unknown; list?: unknown } | null
  if (!d || !isDay(d.checked) || !Array.isArray(d.list)) return null
  const list = (d.list as (Mun | null)[]).filter((m): m is Mun => !!m && [m.name, m.city, m.country, m.url].every(str) && isDay(m.start) && isDay(m.end) && m.end >= m.start && m.url.startsWith('https://')
    && (m.cityEn === undefined || str(m.cityEn)) && (m.apply === undefined || isDay(m.apply)) && (m.ruleset === undefined || Object.hasOwn(rulesets, m.ruleset)) && (m.level === undefined || ['orta', 'lise', 'karma'].includes(m.level)))
  return list.length ? { checked: d.checked, list } : null
}
const listeners = new Set<() => void>()
/** Eldekinden eski bir liste yenisinin yerine geçmez. */
function use(x: unknown) {
  const d = readMuns(x)
  if (!d || d.checked < checked) return false
  checked = d.checked; allMuns = d.list; listeners.forEach(f => f()); return true
}
/** Telefon uygulamasındaki liste, uygulama güncellenmeden de yenilensin: önce son indirilen, sonra sitedeki. İnternet yoksa eldeki kalır. */
export async function refreshMuns() {
  if (!isNative()) return
  try { use(JSON.parse(localStorage.getItem(KEY) ?? 'null')) } catch { /* bozuk kayıt yok sayılır */ }
  const res = await fetch(SITE + 'konferanslar.json')
  if (!res.ok) return
  const text = await res.text()
  if (use(JSON.parse(text))) localStorage.setItem(KEY, text)
}
export const useMuns = () => useSyncExternalStore(f => { listeners.add(f); return () => listeners.delete(f) }, () => allMuns)

/** Bitmemiş konferanslar, en yakını önce */
export const upcoming = (now = new Date(), list = allMuns) => list.filter(m => (daysUntil(m.end, now) ?? -1) >= 0).sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name))

export const near = (list: Mun[], n: Data['near']) => list.filter(m => (!n?.country || m.country === n.country) && (!n?.city || m.city === n.city))
/** Seçenekler ve kaçar konferans olduğu. Türkiye önce, sonra alfabetik */
export function places(list: Mun[], key: 'country' | 'city'): [string, number][] {
  const n = new Map<string, number>()
  for (const m of list) n.set(m[key], (n.get(m[key]) ?? 0) + 1)
  return [...n].sort((a, b) => +(b[0] === 'Türkiye') - +(a[0] === 'Türkiye') || a[0].localeCompare(b[0], 'tr'))
}

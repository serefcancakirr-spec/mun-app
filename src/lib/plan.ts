import { lessonsFor, trackOf } from '../data/lessons'
import { specialOf } from '../data/special'
import { dayKey } from './daily'
import { daysUntil } from './logic'
import { basics, learningPath, type Item } from './path'
import type { Conference, Data } from './types'

/** tick: uygulamanın kendisi göremediği için öğrencinin işaretlediği adım. Konferans hazırlık listesindeki maddeyle aynıdır. */
export interface Task extends Item { tick?: string }
export interface Group { /** Bugünden kaç gün sonra */ from: number; to: number; items: Task[] }
export interface Plan { left: number; phase: 'once' | 'gun' | 'sonra'; /** Az gün kaldığı için yalnızca gerekli adımlar var */ short: boolean; today: Task[]; later: Group[]; sig: string; /** Son güne kalan gün. Bilinmiyorsa null */ end: number | null }

export const planDate = (d: Data, c?: Conference) => (c ? c.start : d.intro?.date ?? '')
export const planEnd = (d: Data, c?: Conference) => (c ? c.end : d.intro?.end ?? '')
/** Son gün bilinmiyorsa konferans bu kadar gün sürüyor sayılır ve son gün sorulur. */
const LONGEST = 5
export const ticks = (d: Data, c?: Conference) => (c ? c.done : d.ticks ?? [])

/** Kalan güne göre seçilmiş adımlar, yapılacakları sırayla. Son gün işleri ayrı döner. */
function tasksFor(d: Data, c: Conference | undefined, left: number, deadline: number | null) {
  const done = ticks(d, c), track = trackOf(d.track, c?.ruleset), rule = lessonsFor(track).filter(l => l.ruleset).map(l => 'ders-' + l.id)
  const manual = (key: string, tick: string, title: string, why: string, href: string): Task => ({ key, tick, title, why, href, done: done.includes(tick) })
  const paper = !done.includes('paper') && (deadline === null ? left > 7 : deadline >= 0)
  const urgent = ['ders-nedir', 'ders-kriz', 'ders-senato', 'ders-roma', 'ders-temsil', 'ders-mahkeme', 'konu', 'ders-konusma', 'konusma'], soon = [...urgent, 'ders-arastirma', 'not', ...rule.slice(0, 2), 'durum', 'ders-directive', 'ders-tasari', 'ders-dilekce', 'belge', 'ozel']
  const wanted = (k: string) => (k === 'paper' || k === 'ders-paper' ? paper : left <= 2 ? urgent.includes(k) : left <= 7 ? soon.includes(k) : true) && !(d.intro?.level === 'some' && basics.includes(k))
  const list: Task[] = learningPath(d, c).flatMap(s => s.items).filter(i => wanted(i.key))
    // Az gün varken bir not bile işe yarar.
    .map(i => (i.key === 'not' && left <= 7 ? { ...i, title: 'İlk araştırma notunu al', done: !!c?.notes.length } : i))
  if (left > 2) {
    list.splice(list.findIndex(i => i.key === 'konu') + 1, 0, manual('guide', 'guide', 'Study guide’ı oku', 'Başkanların neyi tartışmak istediğini buradan öğrenirsin. Rehber, uzun metni nasıl okuyacağını gösterir.', '#rehber/guide'))
    list.push(manual('kural', 'rules', 'Konferansının kural kitabına bak', 'Her konferansta küçük farklar olur. Buradaki kurallarla karşılaştır.', '#kurallar'))
  }
  const last = [
    manual('prova', 'speech', 'Açılış konuşmanı süre tutarak prova et', 'Sesli okuduğun konuşma kürsüde daha kolay gelir.', '#prova'),
    manual('kart', 'print', 'Notlarını ve cep kartını yazdır', 'Kâğıt elinin altında olursa kürsüde ekranda arama yapmazsın.', '#kurallar'),
    manual('kiyafet', 'dress', 'Kıyafetini ve çantanı hazırla', 'Sabah telaşı olmasın. Çanta listesi ve günün akışı rehberde.', '#rehber/ilkgun')]
  return { list, last, paper }
}

/** Adımları [from, to) günlerine sırayla ve eşit dağıtır. */
const spread = (items: Task[], from: number, to: number) => items.map((t, i): [number, Task] => [from + Math.floor((i * Math.max(1, to - from)) / items.length), t])

export function makePlan(d: Data, c?: Conference, now = new Date()): Plan | null {
  const date = planDate(d, c), left = daysUntil(date, now)
  if (left === null) return null
  const end = daysUntil(planEnd(d, c), now), deadline = c ? daysUntil(c.deadline, now) : null
  const sig = [date, c?.id, specialOf(c?.committee), c?.deadline, trackOf(d.track, c?.ruleset), d.intro?.level].join('|')
  if (left <= 0) return { left, phase: Math.max(left, end ?? left + LONGEST - 1) < 0 ? 'sonra' : 'gun', short: false, today: [], later: [], sig, end }
  const { list, last, paper } = tasksFor(d, c, left, deadline), all = [...list, ...last]
  const kept = d.plan?.day === dayKey(now) && d.plan.sig === sig ? d.plan.keys : null
  const open = list.filter(t => !t.done && !kept?.includes(t.key)), first = kept ? 1 : 0
  // Son gün provaya ve çantaya ayrılır.
  const stop = Math.max(1, left - 1), days: [number, Task][] = []
  if (first >= stop) days.push(...open.map((t): [number, Task] => [0, t]))
  else {
    // Position paper'a kadarki adımlar son teslim gününü geçmez.
    const due = paper && deadline !== null ? Math.min(deadline, stop - 1) : -1, cut = due < 0 ? 0 : open.findIndex(t => t.key === 'paper') + 1
    const before = open.slice(0, cut), after = open.slice(cut)
    days.push(...(due < first ? before.map((t): [number, Task] => [0, t]) : spread(before, first, due + 1)))
    days.push(...spread(after, before.length ? Math.max(first, Math.min(due + 1, stop - 1)) : first, stop))
  }
  days.push(...last.filter(t => !t.done && !kept?.includes(t.key)).map((t): [number, Task] => [left - 1, t]))
  const today = [...(kept ?? []).flatMap(k => all.find(t => t.key === k) ?? []), ...days.filter(x => x[0] === 0).map(x => x[1])]
  const later: Group[] = []
  for (const [day, t] of days.filter(x => x[0] > 0)) {
    // Uzun planda günler yedişer günlük gruplarda toplanır, son gün ayrı kalır.
    const week = left > 14 && day < left - 1, from = week ? Math.floor((day - 1) / 7) * 7 + 1 : day, to = week ? Math.min(from + 6, left - 2) : day
    const g = later.find(x => x.from === from)
    if (g) g.items.push(t); else later.push({ from, to, items: [t] })
  }
  return { left, phase: 'once', short: left <= 7, today, later, sig, end }
}

import { details } from '../data/details'
import { drillsFor, type Drill } from '../data/drills'
import { glossary } from '../data/glossary'
import type { Track } from '../data/lessons'

export const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA')
/** 'YYYY-AA-GG' gününün sıra numarası. Saat dilimi ve yaz saati sonucu değiştirmez. */
export const dayNumber = (key: string) => { const [y, m, d] = key.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5) }
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
/** Listedeki her şey görülmeden hiçbir şey tekrar gelmez. */
export function turn<T>(list: T[], day: number, shift = 0): T { const n = list.length; let step = Math.max(1, Math.floor(n * 0.38)); while (gcd(step, n) !== 1) step++; return list[(((day + shift) * step) % n + n) % n] }

export interface DailyQuestion { id: string; now: string; ask: string; options: string[]; answer: number; why: string; others?: string; /** Alıştırma sonucuna da yazılır */ drill?: boolean }
const phrases = Object.entries(details).flatMap(([id, d]) => (id === 'arastirma' ? [] : (d.phrases ?? []).map(([when, en]) => ({ when, en, lesson: id }))))
const asDaily = ({ id, now, ask, options, answer, why, others }: Drill): DailyQuestion => ({ id, now, ask, options, answer, why, others, drill: true })

/** Aynı gün herkese aynı görev gelir. */
export function dailyTask(key: string, track: Track): { questions: DailyQuestion[]; phrase: (typeof phrases)[number] } {
  const day = dayNumber(key), word = turn(glossary, day), rest = glossary.filter(g => g.tr !== word.tr)
  const wrong: string[] = []
  for (let i = 1; wrong.length < 2; i++) { const t = turn(rest, day, i * 5).tr; if (!wrong.includes(t)) wrong.push(t) }
  const answer = day % 3, options = [...wrong]; options.splice(answer, 0, word.tr)
  const pool = drillsFor(track)
  return {
    questions: [
      { id: 'kelime', now: word.en, ask: 'Bu diplomatik kalıp ne demek?', options, answer, why: word.note },
      asDaily(turn(pool.filter(d => d.set === 'durum'), day)),
      asDaily(turn(pool.filter(d => d.set !== 'durum'), day)),
    ],
    phrase: turn(phrases.filter(p => p.lesson.startsWith('t-') ? track === 'thimun' : p.lesson.startsWith('h-') ? track === 'hmun' : true), day),
  }
}
/** Pazartesiden pazara bu haftanın günleri */
export function weekOf(key: string): string[] {
  const n = dayNumber(key), monday = n - ((n + 3) % 7)
  return Array.from({ length: 7 }, (_, i) => new Date((monday + i) * 864e5).toISOString().slice(0, 10))
}

import { words } from './logic'

export type Level = 'ilk' | 'otur' | 'ayak' | 'salon'
/** Yapılan bir prova. Ses burada durmaz, yalnızca süre ve kelime sayısı saklanır. */
export interface Rehearsal { at: string; level: Level; /** saniye */ sec: number; words: number; own: boolean }

/** Kürsüde kolay okunsun diye her cümle ayrı satıra konur. */
export const sentences = (s: string) => s.replace(/([.!?])\s+/g, '$1\n').split('\n').map(x => x.trim()).filter(Boolean)
export const firstSentence = (s: string) => sentences(s)[0] ?? ''

export type Pace = 'yavas' | 'rahat' | 'hizli'
/** Kısa denemelerde hız yanıltıcı olur, o yüzden hesaplanmaz. */
export function pace(text: string, sec: number): { wpm: number; pace: Pace } | null {
  const n = words(text)
  if (sec < 10 || n < 20) return null
  const wpm = Math.round((n / sec) * 60)
  return { wpm, pace: wpm > 160 ? 'hizli' : wpm < 100 ? 'yavas' : 'rahat' }
}

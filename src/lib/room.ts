import type { RulesetId } from '../data/rules'

export type Stance = 'evet' | 'hayir' | 'belirsiz' | ''
/** Oturumda alınan hızlı not */
export interface RoomNote { id: string; /** Hangi çalışmaya ait, ülke seçilmediyse boş */ conf: string; at: string; country: string; stance: Stance; text: string }
export type VoteKind = 'usul' | 'degisiklik' | 'karar'
export type Roll = 'present' | 'voting' | ''

/** Çekimser kalınabilir mi? null: yoklamada ne dendiğine bağlı. */
export function canAbstain(kind: VoteKind, r: RulesetId, roll: Roll): boolean | null {
  if (r === 'thimun') return kind !== 'usul'
  if (kind === 'usul') return false
  return roll === 'voting' ? false : roll === 'present' ? true : null
}
/** THIMUN'da ve UNA-USA'da değişiklik de salt çoğunlukla geçer. */
export const majority = (kind: VoteKind, r: RulesetId): 'simple' | 'twoThirds' => (kind === 'degisiklik' && r === 'hmun' ? 'twoThirds' : 'simple')

/** Her ülkenin son bilinen tutumu. Notlar eskiden yeniye sıralıdır. */
export function stances(notes: RoomNote[]): Map<string, Stance> {
  const m = new Map<string, Stance>()
  for (const n of notes) if (n.country && n.stance) m.set(n.country, n.stance)
  return m
}

import type { Run } from './game'
import type { RulesetId } from '../data/rules'

export interface Note { id: string; q: number; title: string; url: string; claim: string }
export interface Clause { id: string; kind: 'pre' | 'op'; phrase: string; text: string }
export interface Conference {
  id: string; name: string; start: string; end: string; deadline: string; ruleset: RulesetId
  country: string; committee: string; topic: string; keywords: string
  notes: Note[]; paper: string[]; speech: string
  resolution: { title: string; sponsors: string; signatories: string; clauses: Clause[] }
  done: string[]
}
export type Presence = 'absent' | 'present' | 'voting'
export interface Seat { name: string; status: Presence; spoken: number }
export interface Motion { id: string; type: string; by: string; detail: string }
export interface Chair { seats: Seat[]; queue: string[]; motions: Motion[]; /** Seçilmezse konferansın kuralları geçerlidir. */ ruleset?: RulesetId }
export interface Report { notes: number; covered: number; paperWords: number; speechWords: number; done: number; total: number; at: string; /** Eski kodlarda bulunmaz. */ study?: Study; /** Kazanılan rozetler. Eski kodlarda bulunmaz. */ badges?: string[] }
/** Seçili usulde biten dersler ve alıştırmadaki son cevaplar */
export interface Study { track: 'hmun' | 'thimun'; learned: string[]; right: string[]; wrong: string[] }
export interface Member { id: string; name: string; country: string; committee: string; report?: Report }
export interface Data { version: 1; conferences: Conference[]; active: string; learned: string[]; /** Ders başına doğru cevaplanan sorular */ answers?: Record<string, number[]>; /** Günün görevi yapılan günler, 'YYYY-AA-GG' */ days?: string[]; /** Kazanılan rozetler */ badges?: string[]; /** Kriz başına görülen sonlar */ crises?: Record<string, string[]>; /** Komite oyunu: süren oyun, görülen sonlar */ game?: { run?: Run; ends: string[]; plays: number }; /** Okudum denen konu rehberleri */ read?: string[]; /** Alıştırmadaki son cevap doğru muydu? */ drills?: Record<string, boolean>; track?: 'hmun' | 'thimun'; chair: Chair; team: Member[] }

import type { Run } from './game'
import type { Roll, RoomNote } from './room'
import type { Rehearsal } from './speech'
import type { RulesetId } from '../data/rules'

export interface Note { id: string; q: number; title: string; url: string; claim: string }
export interface Clause { id: string; kind: 'pre' | 'op'; phrase: string; text: string }
export interface Conference {
  id: string; name: string; start: string; end: string; deadline: string; ruleset: RulesetId
  country: string; committee: string; topic: string; keywords: string
  notes: Note[]; paper: string[]; speech: string
  resolution: { title: string; sponsors: string; signatories: string; clauses: Clause[] }
  done: string[]
  /** Eski kayıtlarda bulunmaz. */
  qtba?: Qtba[]
  /** Konferansın kendi gündem başlığı */
  agenda?: string
  /** Study guide’da olup konu rehberinde olmayanlar */
  agendaNotes?: string
  /** Kriz komitesinde yazılan emir ve mesajlar */
  orders?: Order[]
  /** Senatoda yazılan tasarı */
  bill?: Bill
  /** Mahkeme komitesinde yazılan metin */
  brief?: Brief
  /** Ülke yerine karakter canlandıranın kartı */
  role?: Role
}
export interface Role { /** characters.ts içindeki görev */ job?: string; /** İngilizce unvan */ title?: string; side?: string; want?: string; powers?: string; plan?: string; friends?: string; rivals?: string }
export interface Order { id: string; kind: 'kisisel' | 'ortak' | 'komite' | 'not' | 'mesaj' | 'basin'; title: string; /** Diğer imzalar */ from: string; /** Uygulayan ya da mesajın gittiği yer */ who: string; what: string; how: string; when: string; goal: string; backup: string }
export interface Bill { title: string; purpose: string; sponsors: string; findings: string[]; sections: { id: string; head: string; text: string }[]; money: string; start: string }
/** Memorial ya da yargıç görüşü */
export interface Brief { role: 'davaci' | 'savunma' | 'yargic'; title: string; facts: string[]; issues: { id: string; q: string; rule: string; apply: string; end: string }[]; counter: string; relief: string }
export type Presence = 'absent' | 'present' | 'voting'
export interface Seat { name: string; status: Presence; spoken: number; /** Konuşmacıya sorduğu sorular */ asked?: number; /** Verdiği öneriler */ moved?: number }
export interface Motion { id: string; type: string; by: string; detail: string; /** dakika */ mins?: number; /** saniye */ each?: number }
export interface Caucus { kind: 'mod' | 'unmod'; topic: string; /** dakika */ total: number; /** saniye */ each: number; done: number; /** Uzatma, dakika */ ext?: number; speaker?: string }
export type DocStatus = 'Geldi' | 'Düzeltilecek' | 'Onaylandı' | 'Tanıtıldı' | 'Geçti' | 'Düştü'
export interface Doc { id: string; kind: 'Working paper' | 'Resolution' | 'Amendment' | 'Directive' | 'Bill'; name: string; by: string; status: DocStatus }
/** Study guide sorusuna verilen cevap */
export interface Qtba { id: string; q: string; stance: string; why: string; who: string; how: string; proof: string }
export interface Chair { seats: Seat[]; queue: string[]; motions: Motion[]; /** Seçilmezse konferansın kuralları geçerlidir. */ ruleset?: RulesetId; caucus?: Caucus; docs?: Doc[]; log?: { id: string; at: string; text: string }[] }
export interface Report { notes: number; covered: number; paperWords: number; speechWords: number; done: number; total: number; at: string; /** Eski kodlarda bulunmaz. */ study?: Study; /** Kazanılan rozetler. Eski kodlarda bulunmaz. */ badges?: string[] }
/** Seçili usulde biten dersler ve alıştırmadaki son cevaplar */
export interface Study { track: 'hmun' | 'thimun'; learned: string[]; right: string[]; wrong: string[] }
export interface Member { id: string; name: string; country: string; committee: string; report?: Report }
/** Karşılama sorularının cevapları. Tarih, ülke seçilmeden plan yapabilmek için burada da durur. */
export interface Intro { level: 'new' | 'some'; date: string; end?: string; /** Davet bağlantısından gelir */ name?: string; ruleset?: RulesetId }
/** Bugünün adımları gün içinde değişmesin diye saklanır. */
export interface DayPlan { day: string; sig: string; keys: string[] }
export interface Data { version: 1; /** Yaklaşan MUN'larda seçilen ülke ve il, boşsa hepsi */ near?: { country: string; city: string }; intro?: Intro; /** Son 60 kürsü provası */ rehearsals?: Rehearsal[]; /** Oturum modunda alınan notlar */ room?: RoomNote[]; /** Son yoklamadaki cevap */ roll?: Roll; /** Uygulamadaki günlük hatırlatma saati, 'SS:DD' */ remind?: string; plan?: DayPlan; /** Ülke seçilmeden elle işaretlenen adımlar */ ticks?: string[]; conferences: Conference[]; active: string; learned: string[]; /** Ders başına doğru cevaplanan sorular */ answers?: Record<string, number[]>; /** Günün görevi yapılan günler, 'YYYY-AA-GG' */ days?: string[]; /** Kazanılan rozetler */ badges?: string[]; /** Bitirilen caucus sohbetleri */ chats?: string[]; /** Kriz başına görülen sonlar */ crises?: Record<string, string[]>; /** Komite oyunu: süren oyun, görülen sonlar */ game?: { run?: Run; ends: string[]; plays: number }; /** Okudum denen konu rehberleri */ read?: string[]; /** Alıştırmadaki son cevap doğru muydu? */ drills?: Record<string, boolean>; track?: 'hmun' | 'thimun'; chair: Chair; team: Member[] }

import { crises } from './crisis'
import { drills } from './drills'
import { lessons } from './lessons'
import { orders, talks } from './practice'
import { questions } from './questions'
import { words } from '../lib/logic'
import type { Conference, Data } from '../lib/types'

export type Group = 'ogren' | 'yaz' | 'pratik' | 'oyun' | 'gun'
export const badgeGroups: [Group, string][] = [['ogren', 'Öğren'], ['yaz', 'Araştır ve yaz'], ['pratik', 'Alıştırma'], ['oyun', 'Oyunlar'], ['gun', 'Günün görevi']]
export interface Badge { id: string; group: Group; title: string; how: string; href: string; need: number; have: (d: Data) => number }

const list = (x: unknown): string[] => (Array.isArray(x) ? x : [])
const learned = (d: Data, ids: string[]) => ids.filter(i => d.learned.includes(i)).length
const base = lessons.filter(l => !l.ruleset && !l.special).map(l => l.id), rules = (r: string) => lessons.filter(l => l.ruleset === r).map(l => l.id)
/** Birden çok çalışma varsa en ileride olan sayılır. */
const best = (d: Data, f: (c: Conference) => number) => Math.max(0, ...d.conferences.map(f))
/** Doğru ya da yanlış, denenen her parça sayılır. */
const tried = (d: Data, ids: string[]) => ids.filter(i => d.drills?.[i] !== undefined).length
const all = drills.map(x => x.id), session = (t: string) => drills.filter(x => x.set === 'durum' && x.track === t).map(x => x.id)
const crisisEnds = (d: Data) => crises.map(c => list(d.crises?.[c.id]))

export const badges: Badge[] = [
  { id: 'ilk-ders', group: 'ogren', title: 'İlk adım', how: 'Bir dersi tamamla.', href: '#ogren', need: 1, have: d => learned(d, lessons.map(l => l.id)) },
  { id: 'temel', group: 'ogren', title: 'Temeli sağlam', how: 'Yedi temel dersi tamamla.', href: '#ogren', need: base.length, have: d => learned(d, base) },
  { id: 'usul', group: 'ogren', title: 'Usul bilen', how: 'Harvard ya da THIMUN usulünün üç dersini tamamla.', href: '#ogren', need: 3, have: d => Math.max(learned(d, rules('hmun')), learned(d, rules('thimun'))) },
  { id: 'ozel', group: 'ogren', title: 'Özel görev', how: 'Özel komite derslerinden ikisini tamamla.', href: '#ogren/kriz', need: 2, have: d => learned(d, lessons.filter(l => l.special).map(l => l.id)) },
  { id: 'merakli', group: 'ogren', title: 'Meraklı', how: 'Üç konu rehberini okuyup “Okudum” de.', href: '#konular', need: 3, have: d => list(d.read).length },
  { id: 'ilk-kaynak', group: 'yaz', title: 'Kaynak avcısı', how: 'İlk araştırma notunu kaydet.', href: '#arastir', need: 1, have: d => best(d, c => c.notes.length) },
  { id: 'arastirmaci', group: 'yaz', title: 'Araştırmacı', how: 'Altı araştırma sorusunun hepsi için not al.', href: '#arastir', need: questions.length, have: d => best(d, c => new Set(c.notes.map(n => n.q)).size) },
  { id: 'kalem', group: 'yaz', title: 'Kalem sahibi', how: 'Position paper’ında 150 kelimeye ulaş.', href: '#yaz', need: 150, have: d => best(d, c => words(c.paper.slice(0, 3).join(' '))) },
  { id: 'soz', group: 'yaz', title: 'Sözü hazır', how: 'En az 60 kelimelik bir konuşma yaz.', href: '#yaz', need: 60, have: d => best(d, c => words(c.speech)) },
  { id: 'madde', group: 'yaz', title: 'Madde ustası', how: 'Kararına dört madde ekle.', href: '#yaz', need: 4, have: d => best(d, c => c.resolution.clauses.length) },
  { id: 'cesur', group: 'pratik', title: 'Denemekten korkmaz', how: '25 soru dene. Doğru ya da yanlış, hepsi sayılır.', href: '#alistirma', need: 25, have: d => tried(d, all) },
  { id: 'plaka', group: 'pratik', title: 'Plakası hazır', how: 'Bir usulün 25 oturum durumunu dene.', href: '#alistirma/durum', need: 25, have: d => Math.max(tried(d, session('hmun')), tried(d, session('thimun'))) },
  { id: 'sirali', group: 'pratik', title: 'Adım adım', how: 'Beş sıralamayı bitir.', href: '#alistirma/sirala', need: 5, have: d => tried(d, orders.map(o => o.id)) },
  { id: 'hatip', group: 'pratik', title: 'Hatip', how: 'Beş sesli konuşma dene.', href: '#alistirma/konus', need: 5, have: d => tried(d, talks.map(t => t.id)) },
  { id: 'kursu', group: 'pratik', title: 'Kürsüye çıktı', how: 'Kürsü provasında dört basamağı da dene.', href: '#prova', need: 4, have: d => new Set(list(d.rehearsals?.map(r => r?.level))).size },
  { id: 'sohbet', group: 'pratik', title: 'Sohbeti tatlı', how: 'Beş farklı caucus sohbetini bitir.', href: '#sohbet', need: 5, have: d => list(d.chats).length },
  { id: 'komite', group: 'oyun', title: 'Komite üyesi', how: 'Komite oyununu bir kez bitir.', href: '#oyun', need: 1, have: d => d.game?.plays ?? 0 },
  { id: 'diplomat', group: 'oyun', title: 'Usta diplomat', how: 'Kararını, ülkenin bütün istekleriyle geçir.', href: '#oyun', need: 1, have: d => (list(d.game?.ends).includes('usta') ? 1 : 0) },
  { id: 'nobetci', group: 'oyun', title: 'Kriz nöbetçisi', how: 'Üç krizin hepsini bitir.', href: '#oyun/kriz', need: crises.length, have: d => crisisEnds(d).filter(x => x.length).length },
  { id: 'sogukkanli', group: 'oyun', title: 'Soğukkanlı', how: 'Bir krizi üç alanı da koruyarak bitir.', href: '#oyun/kriz', need: 1, have: d => (crisisEnds(d).some(x => x.includes('tam')) ? 1 : 0) },
  { id: 'gun1', group: 'gun', title: 'Güne hazır', how: 'İlk günün görevini yap.', href: '#gorev', need: 1, have: d => list(d.days).length },
  { id: 'gun7', group: 'gun', title: 'Yedi gün', how: 'Toplam yedi günün görevini yap. Arka arkaya olması gerekmez.', href: '#gorev', need: 7, have: d => list(d.days).length },
  { id: 'gun20', group: 'gun', title: 'Ayın delegesi', how: 'Toplam 20 günün görevini yap.', href: '#gorev', need: 20, have: d => list(d.days).length },
]
export const newBadges = (d: Data) => badges.filter(b => !list(d.badges).includes(b.id) && b.have(d) >= b.need)
export const earned = (d: Data) => badges.filter(b => list(d.badges).includes(b.id))

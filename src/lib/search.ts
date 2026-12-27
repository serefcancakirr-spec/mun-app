import { committeeFacts } from '../data/committeeFacts'
import { chats } from '../data/chats'
import { committees } from '../data/committees'
import { countries } from '../data/countries'
import { committeeAngle, depth, topicHref } from '../data/depth'
import { details } from '../data/details'
import { daySteps } from '../data/firstday'
import { glossary } from '../data/glossary'
import { guides } from '../data/guides'
import { handbooks, type Block } from '../data/handbook'
import { help } from '../data/help'
import { tasks, type Task } from '../data/howto'
import { lessons, type Track } from '../data/lessons'
import { pairs } from '../data/pairs'
import { sets } from '../data/practice'
import { needsFor } from '../data/room'
import { book, chairTalk, ruleDetails } from '../data/ruleDetails'
import { sayCards } from '../data/points'
import { rulesets, type RulesetId } from '../data/rules'
import { emptyWords, searchWords, taskExtra, taskWords } from '../data/searchWords'
import { specialNeeds, type Special } from '../data/special'
import { calm, rescue } from '../data/stage'
import { topics } from '../data/topics'
import { both, getLang } from '../i18n'
import { fold, formatDate } from './logic'
import { upcoming } from './upcoming'

export type Kind = 'sayfa' | 'ders' | 'komite' | 'konu' | 'rehber' | 'kural' | 'cumle' | 'kelime' | 'soru' | 'ulke' | 'mun'
export const kindNames: Record<Kind, string> = { sayfa: 'Sayfalar ve araçlar', ders: 'Dersler', komite: 'Komiteler', konu: 'Konular', rehber: 'Rehberler', kural: 'Kurallar', cumle: 'Söyleyeceğin cümleler', kelime: 'Kelimeler', soru: 'Sorular ve cevaplar', ulke: 'Ülkeler', mun: 'Konferanslar' }
export interface Doc {
  kind: Kind; title: string; href: string
  /** Başlık İngilizce mi? */
  en?: boolean
  /** Kürsüde söylenecek İngilizce cümle */
  say?: string
  /** Türkçe karşılığı */
  tr?: string
  /** Sonuçta görünen kısa cevap */
  text?: string
  /** Yalnızca aranan kelimeler. keys başlığa yakın, body metin kadar değerlidir. */
  keys?: string; body?: string
}
export interface Scope { rules: RulesetId; track: Track; special?: Special }

let places: { id: string; name: string; about?: string }[] = []
/** Sayfa listesi App içinde durur, arama onu buradan alır. */
export const setPlaces = (p: typeof places) => { places = p }

const blockText = (b: Block): string => (b.k === 'tool' ? '' : b.k === 'versus' ? b.rows.flat().map(both).join(' ') : b.k === 'compare' ? b.items.map(x => both(x.why)).join(' ') : b.items.flat().map(both).join(' '))
const link = (page: string, s: string) => `#${page}/${encodeURIComponent(s)}`
const many = (...s: string[]) => s.map(both).join(' ')

export function buildDocs({ rules, track, special }: Scope): Doc[] {
  const rs = rulesets[rules], extra = ruleDetails[rules], kit = rules === 'una' ? null : rules
  return [
    ...places.filter(p => p.about && p.id !== 'ara').map(p => ({ kind: 'sayfa' as const, title: p.name, text: p.about, href: '#' + p.id, keys: searchWords[p.id] })),
    ...tasks.map(x => ({ kind: 'sayfa' as const, title: x.title, text: 'Adım adım ne yapacağını gör.', href: '#nasil/' + x.id })),
    ...chats.map(x => ({ kind: 'sayfa' as const, title: x.title, text: x.about, href: '#sohbet/' + x.id, keys: 'sohbet caucus chat' })),
    ...help.map(([id, title, text]) => ({ kind: 'sayfa' as const, title, text, href: '#' + id, keys: id.includes('/') ? searchWords[id] : undefined })),
    ...sets.map(s => ({ kind: 'sayfa' as const, title: s.title, text: s.goal, href: '#alistirma/' + s.id, body: many(s.why) })),
    ...lessons.filter(l => !l.ruleset || l.ruleset === track).flatMap((l): Doc[] => { const d = details[l.id], href = '#ogren/' + l.id; return [
      { kind: 'ders', title: l.title, text: l.goal, href, keys: many(...d.heads) + ' ' + l.words.map(w => w[0]).join(' '), body: many(...l.body, ...d.recap) },
      ...l.words.map(([title, text]) => ({ kind: 'kelime' as const, title, text, href, en: true })),
      ...d.faq.map(([title, text]) => ({ kind: 'soru' as const, title, text, href })),
      ...(d.phrases ?? []).map(([title, say]) => ({ kind: 'cumle' as const, title, say, href })),
    ] }),
    ...committees.map(c => { const f = committeeFacts[c.id]; return { kind: 'komite' as const, title: c.name, text: f.who, href: '#komiteler/' + c.id.toLowerCase(), keys: `${c.short} ${c.organ} ${c.id}`, body: many(f.text, f.vote, f.prep, committeeAngle[c.id]) } }),
    ...topics.flatMap((t): Doc[] => { const g = guides[t.tr], d = depth[t.tr], href = topicHref(t.tr); return [
      { kind: 'konu', title: t.tr, text: g.summary, href, keys: t.keywords.join(' '), body: many(d.who, ...d.why.flat(), ...d.ideas.map(x => x[0])) },
      ...g.concepts.map(([title, text]) => ({ kind: 'kelime' as const, title, text, href, en: true })),
      ...d.hard.map(([title, text]) => ({ kind: 'soru' as const, title, text, href, en: true, body: both(t.tr) })),
    ] }),
    ...handbooks.flatMap((b): Doc[] => { const href = '#rehber/' + b.id; return [
      { kind: 'rehber', title: b.title, text: b.about, href, keys: searchWords[b.id] ?? searchWords['rehber/' + b.id], body: many(b.lead) },
      ...b.sections.flatMap((s, i): Doc[] => (s.track && s.track !== track ? [] : [
        { kind: 'rehber', title: s.h, text: b.title, href: `${href}/${i}`, body: s.blocks.filter(x => x.k !== 'faq').map(blockText).join(' ') },
        ...s.blocks.flatMap(x => (x.k === 'faq' ? x.items : [])).map(([title, text]) => ({ kind: 'soru' as const, title, text, href: `${href}/${i}`, keys: searchWords[title] })),
      ])),
    ] }),
    ...daySteps.filter(s => !s.track || s.track === track).map(s => ({ kind: 'rehber' as const, title: s.t, text: s.what, href: '#rehber/ilkgun', body: many(...s.you) })),
    ...sayCards.filter(c => c.only.includes(rules)).map(c => ({ kind: 'cumle' as const, title: c.name, en: true, text: c.what, href: '#kurallar/k-' + c.kind, keys: searchWords['kurallar/k-' + c.kind], body: many(c.rule, ...c.say.flat()) })),
    ...rs.rules.map(r => { const d = extra[r.say]; return { kind: 'kural' as const, title: r.want, say: r.say, text: r.how, href: link('kurallar', r.say), body: many(r.vote, d.when, d.avoid) + ' ' + d.line } }),
    ...(kit ? [
      ...chairTalk[kit].map(([title, a, b]) => ({ kind: 'kural' as const, title, en: true, text: a, href: '#kurallar/k-baskan', body: both(b) })),
      ...book[kit].flatMap(([, list]) => list.map(([, title, text]) => ({ kind: 'kural' as const, title, text, href: '#kurallar/k-kitap' }))),
    ] : []),
    ...(special ? specialNeeds[special] : needsFor(rules)).map(n => ({ kind: 'cumle' as const, title: n.t, say: n.lines[0]?.[0], text: n.tip, href: link('salon', n.id), body: n.lines.map(l => `${l[0]} ${both(l[1])}`).join(' ') })),
    ...rescue.map(([say, title]) => ({ kind: 'cumle' as const, title, say, href: '#prova' })),
    ...calm.map(([title, text]) => ({ kind: 'soru' as const, title, text, href: '#prova', keys: 'heyecan stres nervous' })),
    ...Object.values(pairs).flat().map(([tr, title]) => ({ kind: 'cumle' as const, title, tr, en: true, href: link('ceviri', title) })),
    ...glossary.map(g => ({ kind: 'kelime' as const, title: g.en, tr: g.tr, text: g.note, en: true, href: link('ceviri', g.en) })),
    ...countries.map(c => ({ kind: 'ulke' as const, title: c.tr, keys: c.en, text: 'Bu ülke için hazır aramalar Araştır sayfasında.', href: '#arastir' })),
    ...upcoming().map(m => ({ kind: 'mun' as const, title: m.name, en: true, text: [getLang() === 'en' ? m.cityEn ?? m.city : m.city, formatDate(m.start)].join(', '), href: '#munlar', keys: [m.city, both(m.country), 'mun konferans conference'].join(' ') })),
  ]
}

/** ı/i, ç/c, ş/s gibi farkları yok sayar. */
export const plain = (s: string) => fold(s).normalize('NFD').replace(/\p{M}/gu, '')
const wordsOf = (s: string) => plain(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean)

const weights = [6, 3, 1]
interface Index { docs: Doc[]; titles: string[]; /** kelime → [belge sırası, alan değeri] */ words: Map<string, Map<number, number>> }
export function makeIndex(docs: Doc[]): Index {
  const words: Index['words'] = new Map(), titles = docs.map(d => plain(both(d.title)))
  docs.forEach((d, i) => {
    const fields = [`${both(d.title)} ${d.tr ?? ''}`, `${d.keys ?? ''} ${d.say ?? ''}`, `${d.text ? both(d.text) : ''} ${d.body ?? ''}`]
    fields.forEach((f, n) => { for (const w of wordsOf(f)) { const at = words.get(w) ?? words.set(w, new Map()).get(w)!; at.set(i, Math.max(at.get(i) ?? 0, weights[n])) } })
  })
  return { docs, titles, words }
}

/** İki kelime arasındaki harf farkı max'tan büyük mü? */
export function close(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false
  let row = Array.from({ length: b.length + 1 }, (_, i) => i), old: number[] = []
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + +(a[i - 1] !== b[j - 1]))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], old[j - 2] + 1)
    }
    if (Math.min(...next) > max) return false
    old = row; row = next
  }
  return row[b.length] <= max
}
/** Türkçe ekler yüzünden kelimenin başı aynıysa da eşleşir: vetoyu/veto, heyecanlanıyorum/heyecan */
function alike(q: string, w: string): number {
  if (q === w) return 1
  if (q.length > 1 && w.startsWith(q)) return 0.75
  if (w.length > 3 && q.startsWith(w)) return 0.6
  let n = 0
  while (n < q.length && q[n] === w[n]) n++
  return n > 4 && n >= Math.min(q.length, w.length) - 2 ? 0.4 : 0
}

export function search(ix: Index, query: string): Doc[] {
  const all = wordsOf(query), useful = all.filter(w => !emptyWords.includes(w)), tokens = [...new Set(useful.length ? useful : all)], phrase = plain(query).trim()
  if (!tokens.length || phrase.length < 2) return []
  const score = new Map<number, number>(), found = new Map<number, number>()
  let total = 0
  for (const q of tokens) {
    const hits = new Map<number, number>()
    const add = (w: string, by: number) => ix.words.get(w)!.forEach((v, i) => hits.set(i, Math.max(hits.get(i) ?? 0, v * by)))
    // Kelimenin kendisi sitede varsa yalnızca başı benzeyenler geriye düşer: acıktım, açık değildir.
    const exact = ix.words.has(q)
    for (const w of ix.words.keys()) { const a = alike(q, w); if (a) add(w, exact && a < 0.75 ? a / 4 : a) }
    if (!hits.size && q.length > 3) for (const w of ix.words.keys()) if (close(q, w, q.length > 7 ? 2 : 1) || close(q, w.slice(0, q.length), 1)) add(w, 0.35)
    const rare = Math.log(1 + ix.docs.length / Math.max(1, hits.size))
    total += rare
    hits.forEach((v, i) => { score.set(i, (score.get(i) ?? 0) + v * rare); found.set(i, (found.get(i) ?? 0) + rare) })
  }
  const out: [number, number][] = []
  score.forEach((v, i) => {
    const share = found.get(i)! / total, t = ix.titles[i]
    if (share < 0.45) return
    // “PCC” yazan önce komitenin kendisini görür.
    const named = ix.docs[i].kind === 'komite' && wordsOf(t).some(w => tokens.includes(w)) ? 2 : 1
    out.push([i, named * v * share ** 2 * (t === phrase || t.split(' ').includes(phrase) && t.length < phrase.length + 9 ? 2 : t.startsWith(phrase) ? 1.6 : t.includes(phrase) ? 1.3 : 1)])
  })
  out.sort((a, b) => b[1] - a[1] || a[0] - b[0])
  const top = out[0]?.[1] ?? 0, seen = new Set<string>()
  return out.filter(x => x[1] > top * 0.08).map(x => ix.docs[x[0]]).filter(d => { const k = d.kind + plain(d.title); return !seen.has(k) && !!seen.add(k) })
}
const taskSets = tasks.map(t => new Set(wordsOf(taskWords[t.id]))), extraWords = new Set(taskExtra.flatMap(wordsOf))
/** Aranan şey bir iş ise (“resolution yazma”) o işin adımları. Yazılan kelimelerin hepsi aynı işe uymalıdır. */
export function taskFor(query: string): Task | undefined {
  const tokens = wordsOf(query).filter(w => !emptyWords.includes(w) && !extraWords.has(w))
  if (!tokens.length || tokens.some(q => q.length < 3)) return
  const fits = (loose: boolean) => tasks.find((_, i) => tokens.every(q => [...taskSets[i]].some(w => w === q || q.length > 3 && w.startsWith(q) || loose && q.length > 5 && close(q, w, q.length > 7 ? 2 : 1))))
  return fits(false) ?? fits(true)
}
/** Türlere ayırır. Sıra, her türün en iyi sonucuna göredir. */
export function grouped(list: Doc[]): [Kind, Doc[]][] {
  const m = new Map<Kind, Doc[]>()
  for (const d of list) m.set(d.kind, [...(m.get(d.kind) ?? []), d])
  return [...m]
}

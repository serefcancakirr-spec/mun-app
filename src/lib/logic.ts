import { locale } from '../i18n'
import type { Chair, Clause, Conference, Data, Member, Motion, Presence, Report, Seat, Study } from './types'

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
export const words = (s: string) => s.trim().match(/\S+/g)?.length ?? 0
/** Arama için: büyük küçük harf ve ı/i farkını yok sayar. */
export const fold = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i')
/** Adresin bölümleri: #kurallar/veto için hashPart() 'veto' verir. */
export function hashPart(n = 1): string { try { return decodeURIComponent(location.hash.split('/')[n] ?? '') } catch { return '' } }
export const readingMinutes = (s: string) => Math.max(1, Math.round(words(s) / 150))
export const speechSeconds = (s: string) => Math.round((words(s) / 130) * 60)
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** 'YYYY-AA-GG' tarihine yerel takvimle kaç gün kaldığı. */
export function daysUntil(date: string, now = new Date()): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  if (!m) return null
  const a = Date.UTC(+m[1], +m[2] - 1, +m[3])
  return Math.round((a - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5)
}
export function formatDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  return y && m && d ? new Date(y, m - 1, d).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }) : ''
}

/** Çekimserler sayılmaz. */
export const passes = (yes: number, no: number, rule: 'simple' | 'twoThirds') =>
  rule === 'simple' ? yes > no : yes > 0 && yes >= 2 * no

/** Sonucu ve kaç oy eksik ya da fazla olduğunu söyler. */
export function voteResult(yes: number, no: number, rule: 'simple' | 'twoThirds') {
  const need = rule === 'simple' ? no + 1 : Math.max(1, 2 * no)
  return { pass: passes(yes, no, rule), need, gap: yes - need }
}
/** Oturumu açmak ve oylama yapmak için gereken üye sayısı */
export const quorumFor = (members: number, opensAt: number) => ({ open: Math.ceil(members / opensAt), vote: Math.floor(members / 2) + 1 })

export function rollCount(seats: Seat[], opensAt = 4) {
  const here = seats.filter(s => s.status !== 'absent').length
  return { total: seats.length, here, canOpen: seats.length > 0 && here >= Math.ceil(seats.length / opensAt), canVote: here > seats.length / 2 }
}
export const canAbstain = (p: Presence) => p === 'present'

/** En bozucu öneri önce oylanır (HMUN 2027, madde 36). Eşitlikte uzun süreli olan değil, önce gelen önce kalır. */
export const motionOrder = ['Adjournment', 'Suspension', 'Extension', 'Unmoderated caucus', 'Moderated caucus', 'Speaking time', 'Introduce resolutions', 'Introduce amendment', 'Voting procedure']
export const sortMotions = (m: Motion[]) => [...m].sort((a, b) => motionOrder.indexOf(a.type) - motionOrder.indexOf(b.type))

export const parseSeats = (text: string, old: Seat[] = []): Seat[] =>
  [...new Set(text.split(/[\n,;]+/).map(s => s.trim()).filter(Boolean))]
    .map(name => old.find(s => s.name === name) ?? { name, status: 'absent', spoken: 0 })

/** THIMUN'da kararı main submitter sunar, diğer ülkeler co-submitter olur. */
export const submitterNames = (r: Conference['ruleset']) => (r === 'thimun' ? ['Main submitter', 'Co-submitters'] : ['Sponsors', 'Signatories'])

const clean = (s: string) => s.trim().replace(/[.,;\s]+$/, '')
/** Ara alt maddeler Harvard'da noktalı virgülle biter, THIMUN'da işaretsizdir. */
const subs = (s: string, thimun: boolean) => s.split('\n').map((l, i, all) => (i < all.length - 1 && /^\s*[a-z]\)/.test(l) && clean(l).length > 2 ? clean(l) + (thimun ? '' : ';') : l)).join('\n')
export function resolutionParts(clauses: Clause[], ruleset: Conference['ruleset'] = 'hmun') {
  const pre = clauses.filter(c => c.kind === 'pre'), op = clauses.filter(c => c.kind === 'op')
  return {
    pre: pre.map(c => ({ phrase: c.phrase, text: clean(c.text), end: ',' })),
    op: op.map((c, i) => ({ phrase: c.phrase, text: subs(clean(c.text), ruleset === 'thimun'), end: i === op.length - 1 ? '.' : ';' })),
  }
}
export function resolutionText(c: Conference, committee: string, organ: string) {
  const p = resolutionParts(c.resolution.clauses, c.ruleset), r = c.resolution
  const line = (x: { phrase: string; text: string; end: string }) => [x.phrase, x.text.replace(/\n\s*/g, '\n   ')].filter(Boolean).join(' ') + x.end
  const head = [['Committee', committee], ['Topic', r.title], [submitterNames(c.ruleset)[0], r.sponsors], [submitterNames(c.ruleset)[1], r.signatories]].filter(x => x[1])
  return ['DRAFT RESOLUTION', head.map(x => x.join(': ')).join('\n'), `The ${organ},`, ...p.pre.map(line), ...p.op.map((x, i) => `${i + 1}. ${line(x)}`)].join('\n\n')
}

export function makeReport(c: Conference, total: number): Report {
  return { notes: c.notes.length, covered: new Set(c.notes.map(n => n.q)).size, paperWords: words(c.paper.slice(0, 3).join(' ')), speechWords: words(c.speech), done: c.done.length, total, at: new Date().toISOString() }
}
const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)))
const unb64 = (s: string) => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)))

/** Öğrencinin danışmanına yolladığı ilerleme kodu. Not ve metin içeriği taşımaz: sayılar, biten dersler, alıştırma sonuçları ve rozetler. */
export const encodeProgress = (name: string, c: Conference, committee: string, total: number, study?: Study, badges?: string[]) =>
  'MUN1.' + b64(JSON.stringify({ name, country: c.country, committee, report: { ...makeReport(c, total), study, badges } }))
const ids = (a: unknown[]) => a.filter((i): i is string => typeof i === 'string' && /^[a-z0-9-]{1,20}$/.test(i)).slice(0, 200)
function readStudy(s: unknown): Study | undefined {
  const x = s as Study | undefined
  if (!x || (x.track !== 'hmun' && x.track !== 'thimun') || ![x.learned, x.right, x.wrong].every(Array.isArray)) return undefined
  return { track: x.track, learned: ids(x.learned), right: ids(x.right), wrong: ids(x.wrong) }
}
export function decodeProgress(code: string): Omit<Member, 'id'> | null {
  try {
    const m = /MUN1\.([A-Za-z0-9+/=]+)/.exec(code)
    const v = JSON.parse(unb64(m![1]))
    const nums = ['notes', 'covered', 'paperWords', 'speechWords', 'done', 'total'] as const
    if (![v.name, v.country, v.committee, v.report.at].every(x => typeof x === 'string') || !v.name.trim() || isNaN(Date.parse(v.report.at))) return null
    if (!nums.every(k => Number.isFinite(v.report[k]) && v.report[k] >= 0)) return null
    const report = Object.fromEntries(nums.map(k => [k, v.report[k]])) as Omit<Report, 'at'>
    return { name: v.name.trim().slice(0, 80), country: v.country.slice(0, 80), committee: v.committee.slice(0, 80), report: { ...report, at: v.report.at, study: readStudy(v.report.study), badges: Array.isArray(v.report.badges) ? ids(v.report.badges) : undefined } }
  } catch { return null }
}
export function mergeMember(team: Member[], m: Omit<Member, 'id'>): Member[] {
  const same = (x: Member) => x.name.toLocaleLowerCase('tr') === m.name.toLocaleLowerCase('tr')
  return team.some(same) ? team.map(x => (same(x) ? { ...x, ...m } : x)) : [...team, { ...m, id: uid() }]
}

export function shuffle<T>(list: T[], random = Math.random): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export const emptyChair: Chair = { seats: [], queue: [], motions: [] }
export const emptyData: Data = { version: 1, conferences: [], active: '', learned: [], chair: emptyChair, team: [] }
export function parseData(text: string): Data | null {
  try {
    const d = JSON.parse(text)
    const ok = d?.version === 1 && Array.isArray(d.team) && Array.isArray(d.learned) && ['read', 'ticks', 'rehearsals', 'room', 'chats'].every(k => d[k] === undefined || Array.isArray(d[k]))
      && (d.remind === undefined || /^\d\d:\d\d$/.test(d.remind)) && (d.near === undefined || (typeof d.near?.country === 'string' && typeof d.near.city === 'string')) && (d.intro === undefined || (typeof d.intro?.date === 'string' && ['end', 'name'].every(k => d.intro[k] === undefined || typeof d.intro[k] === 'string') && [undefined, 'hmun', 'una', 'thimun'].includes(d.intro.ruleset))) && (d.plan === undefined || Array.isArray(d.plan?.keys))
      && ['seats', 'queue', 'motions'].every(k => Array.isArray(d.chair?.[k])) && ['docs', 'log'].every(k => d.chair[k] === undefined || Array.isArray(d.chair[k]))
      && Array.isArray(d.conferences) && d.conferences.every((c: Conference) => c && typeof c.id === 'string' && ['hmun', 'una', 'thimun'].includes(c.ruleset)
        && ['name', 'country', 'committee', 'keywords', 'speech', 'start', 'end', 'deadline'].every(k => typeof c[k as keyof Conference] === 'string')
        && [c.notes, c.paper, c.done, c.resolution?.clauses].every(Array.isArray) && (c.qtba === undefined || Array.isArray(c.qtba)) && [c.agenda, c.agendaNotes].every(x => x === undefined || typeof x === 'string') && (c.orders === undefined || Array.isArray(c.orders)) && (c.role === undefined || (!!c.role && typeof c.role === 'object' && Object.values(c.role).every(x => typeof x === 'string'))) && (c.bill === undefined || (Array.isArray(c.bill?.findings) && Array.isArray(c.bill.sections))))
    return ok ? d : null
  } catch { return null }
}

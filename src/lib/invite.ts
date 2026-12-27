import { rulesets, type RulesetId } from '../data/rules'
import { daysUntil } from './logic'

/** Danışmanın gönderdiği bağlantı: #katil/başlangıç/bitiş/usul/ad */
export interface Invite { start: string; end: string; ruleset: RulesetId; name: string }
const isDate = (s?: string): s is string => !!s && /^\d{4}-\d\d-\d\d$/.test(s) && daysUntil(s) !== null

export const inviteHash = (i: Invite) => '#' + ['katil', i.start, i.end, i.ruleset, encodeURIComponent(i.name.trim())].join('/')
/** Danışmanın mesajı bütün hâliyle yapıştırılsa da içindeki davet adresini bulur. */
export function inviteIn(text: string): string | null {
  const hash = /#katil\/[^\s"<>]+/.exec(text)?.[0] ?? ''
  return readInvite(hash) ? hash : null
}
export function readInvite(hash: string): Invite | null {
  const [page, start, end, ruleset, name = ''] = hash.slice(1).split('/')
  if (page !== 'katil' || !isDate(start) || !isDate(end) || end < start || !ruleset || !Object.hasOwn(rulesets, ruleset)) return null
  try { return { start, end, ruleset: ruleset as RulesetId, name: decodeURIComponent(name).trim().slice(0, 60) } } catch { return null }
}

import { findCountry } from '../data/countries'
import { passes } from './logic'
import type { Caucus, Chair, Doc, Motion, Seat } from './types'

export type Vote = 'yes' | 'no' | 'abstain' | 'pass'
export type VoteKind = 'proc' | 'simple' | 'twoThirds' | 'council'

/** Moderated caucus'ta kaç konuşma sığar? Harvard usulünde her konuşma tam süre sayılır. */
export const slots = (c: Pick<Caucus, 'total' | 'each' | 'ext'>) => (c.each > 0 ? Math.floor((c.total * 60) / c.each) + Math.floor(((c.ext ?? 0) * 60) / c.each) : 0)
export const maxExtension = (total: number) => total / 2

/** Öneri alınırken başkanın görmesi gereken eksikler. Boşsa öneri tamdır. */
export function motionIssues(m: Omit<Motion, 'id'>, c?: Caucus, docs: Doc[] = []): string[] {
  const out: string[] = [], mins = m.mins ?? 0, each = m.each ?? 0
  if (['Moderated caucus', 'Unmoderated caucus', 'Extension'].includes(m.type) && mins <= 0) out.push('Süre söylenmedi.')
  if (m.type === 'Moderated caucus') {
    if (!m.detail.trim()) out.push('Konu söylenmedi.')
    if (each <= 0) out.push('Konuşma süresi söylenmedi.')
    else if (mins > 0 && mins * 60 < each) out.push('Toplam süre tek bir konuşmaya yetmiyor.')
    else if (mins > 0 && (mins * 60) % each) out.push('Süreler tam bölünmüyor, sonda boşluk kalır.')
  }
  if (m.type === 'Extension') {
    if (!c) out.push('Uzatılacak bir caucus yok.')
    else if (mins > maxExtension(c.total)) out.push(`Uzatma en çok ${String(maxExtension(c.total)).replace('.', ',')} dakika olabilir.`)
  }
  if (m.type === 'Speaking time' && each <= 0) out.push('Yeni konuşma süresi söylenmedi.')
  if (m.type === 'Introduce resolutions' && !docs.some(d => d.kind === 'Resolution' && d.status === 'Onaylandı')) out.push('Belgeler sekmesinde onaylanmış karar yok.')
  if (m.type === 'Introduce amendment' && !docs.some(d => d.kind === 'Resolution' && d.status === 'Tanıtıldı')) out.push('Belgeler sekmesinde tanıtılmış karar yok.')
  return out
}

const permanent = ['US', 'GB', 'FR', 'RU', 'CN']
export const isPermanent = (name: string) => permanent.includes(findCountry(name).code.toUpperCase())

/** Oylamanın sonucu ve nedeni */
export function outcome(yes: number, no: number, kind: VoteKind, vetoes: string[] = []): { pass: boolean; why: string } {
  if (kind === 'council') {
    if (yes < 9) return { pass: false, why: `Dokuz evet gerekir, ${9 - yes} evet eksik.` }
    if (vetoes.length) return { pass: false, why: `Daimî üye hayır dedi: ${vetoes.join(', ')}.` }
    return { pass: true, why: 'Dokuz evet var ve daimî üyelerden hiçbiri hayır demedi.' }
  }
  const pass = passes(yes, no, kind === 'twoThirds' ? 'twoThirds' : 'simple')
  if (kind === 'twoThirds') return { pass, why: pass ? 'Evet, hayırın en az iki katı.' : `Bu hayır sayısına karşı en az ${Math.max(1, no * 2)} evet gerekirdi.` }
  return { pass, why: pass ? 'Evet, hayırdan fazla.' : yes === no ? 'Eşitlikte kabul edilmez.' : 'Hayır daha fazla.' }
}

export const activity = (s: Seat) => s.spoken + (s.asked ?? 0) + (s.moved ?? 0)

export function tallyText(ch: Chair, thimun: boolean): string {
  const rows = [...ch.seats].sort((a, b) => activity(b) - activity(a)).map(s => `${s.name}: ${s.spoken} konuşma, ${s.asked ?? 0} soru, ${s.moved ?? 0} ${thimun ? 'değişiklik ya da öneri' : 'öneri'}`)
  const docs = (ch.docs ?? []).map(d => `${d.kind} ${d.name}: ${d.status}${d.by ? ` (${d.by})` : ''}`)
  const log = (ch.log ?? []).map(l => `${l.at} ${l.text}`)
  return [['Katılım', rows], ['Belgeler', docs], ['Oturum kaydı', log]].filter(([, x]) => x.length).map(([t, x]) => `${t}\n${(x as string[]).join('\n')}`).join('\n\n')
}

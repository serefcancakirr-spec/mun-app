import { isNative } from './native'
import { daysUntil } from './logic'
import { makePlan, planDate, type Task } from './plan'
import type { Conference, Data } from './types'

/** step varsa body'nin sonuna eklenir. İkisi ayrı çevrilir. */
export interface Reminder { id: number; at: Date; title: string; body: string; step?: string; href: string }
const LAST = 30

/** Bugünden konferans gününe kadar, günde en çok bir hatırlatma. */
export function makeReminders(d: Data, c?: Conference, now = new Date()): Reminder[] {
  const plan = d.remind ? makePlan(d, c, now) : null
  if (!plan || plan.left < 0) return []
  const [h, m] = d.remind!.split(':').map(Number), due = c ? daysUntil(c.deadline, now) : null, left = plan.left
  const at = (day: number, hour: number, min: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + day, hour, min)
  const list: Reminder[] = []
  const push = (day: number, title: string, body: string, href: string, step?: string, when = at(day, h, m)) => { if (when > now) list.push({ id: day + 1, at: when, title, body, href, step }) }
  const open = (l: Task[]) => l.filter(t => !t.done)
  for (let i = 0; i <= Math.min(left, LAST); i++) {
    // Konferans sabahı seçilen saat beklenmez, yola çıkmadan önce gelir.
    if (i === left) { push(i, 'Bugün konferans günü', 'İlk cümleni bir kez söyle. Başarılar!', '#rehber/ilkgun', undefined, at(i, 7, 0)); continue }
    const title = i === left - 1 ? 'Yarın konferans var' : `Konferansa ${left - i} gün kaldı`
    if (due !== null && i === due - 1 && c && !c.done.includes('paper')) { push(i, title, 'Position paper’ın son günü yarın.', '#yaz'); continue }
    if (i === left - 1 && i > 0) { push(i, title, 'Çantanı hazırla, konuşmanı bir kez daha söyle.', '#rehber/ilkgun'); continue }
    const g = i === 0 ? { from: 0, items: open(plan.today) } : plan.later.find(x => x.from <= i && i <= x.to)
    if (!g?.items.length) continue
    const t = g.items[(i - g.from) % g.items.length]
    push(i, title, 'Sıradaki adım:', t.href, t.title)
  }
  return list
}
export const canRemind = (d: Data, c?: Conference) => { const l = daysUntil(planDate(d, c)); return l !== null && l >= 0 }

/** Telefondaki bildirim izni: 'granted' ise verilmiştir. */
export async function askReminders(ask: boolean): Promise<boolean> {
  if (!isNative()) return false
  const { LocalNotifications: N } = await import('@capacitor/local-notifications')
  return (await (ask ? N.requestPermissions() : N.checkPermissions())).display === 'granted'
}
let last = '', chain = Promise.resolve()
/** Kurulu hatırlatmaları listeyle değiştirir. Sırayla çalışır, aynı listeyi yeniden kurmaz. */
export function setReminders(list: Reminder[], tr: (s: string) => string) {
  if (!isNative()) return
  const notes = list.map(r => ({ id: r.id, title: tr(r.title), body: [r.body, r.step ?? ''].filter(Boolean).map(tr).join(' '), isExactNotification: false, schedule: { at: r.at }, extra: { href: r.href } }))
  const key = JSON.stringify(notes)
  if (key === last) return
  last = key
  chain = chain.then(async () => {
    const { LocalNotifications: N } = await import('@capacitor/local-notifications')
    const old = (await N.getPending()).notifications
    if (old.length) await N.cancel({ notifications: old.map(x => ({ id: x.id })) })
    if (notes.length && (await N.checkPermissions()).display === 'granted') await N.schedule({ notifications: notes })
    else if (notes.length) last = ''
  }).catch(() => { last = '' })
}
/** Bildirime dokununca ilgili sayfa açılır. */
export async function listenReminders() {
  if (!isNative()) return
  const { LocalNotifications: N } = await import('@capacitor/local-notifications')
  await N.addListener('localNotificationActionPerformed', e => { const h = e.notification.extra?.href; if (typeof h === 'string' && h.startsWith('#')) location.hash = h })
}

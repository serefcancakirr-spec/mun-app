import { useEffect, useState } from 'react'
import { t, useLang } from '../i18n'
import { isNative } from '../lib/native'
import { askReminders, canRemind, makeReminders, setReminders } from '../lib/reminders'
import { useStore } from '../lib/store'
import { Text } from '../ui'

/** Plan, tarih ya da dil değişince telefondaki hatırlatmaları yeniler. */
export function RemindWatch() {
  const { data, conf } = useStore(), lang = useLang()
  useEffect(() => {
    if (!isNative()) return
    const run = () => { if (document.visibilityState === 'visible') setReminders(makeReminders(data, conf), t) }
    const wait = setTimeout(run, 800)
    document.addEventListener('visibilitychange', run)
    return () => { clearTimeout(wait); document.removeEventListener('visibilitychange', run) }
  }, [data, conf, lang])
  return null
}

export function Remind() {
  const { data, conf, update, say } = useStore(), [allowed, setAllowed] = useState(true)
  const on = !!data.remind, next = makeReminders(data, conf)[0]
  useEffect(() => {
    const look = () => { askReminders(false).then(setAllowed, () => {}) }
    look(); document.addEventListener('visibilitychange', look)
    return () => document.removeEventListener('visibilitychange', look)
  }, [on])
  const toggle = async () => {
    if (on) return update(d => ({ ...d, remind: undefined }))
    const ok = await askReminders(true).catch(() => false)
    setAllowed(ok)
    if (!ok) return say('Bildirim izni verilmedi. Telefonun ayarlarından açabilirsin.')
    update(d => ({ ...d, remind: '18:00' }))
  }
  return <section className="panel"><h2>Hatırlatmalar</h2>
    <p>Günde en çok bir bildirim gelir ve planındaki sıradaki adımı söyler. Bildirimleri telefonun kendisi kurar, internet gerekmez.</p>
    <label className="check"><input type="checkbox" checked={on} onChange={toggle} />Bana her gün hatırlat</label>
    {on && <Text label="Saat" type="time" value={data.remind!} onChange={v => { if (v) update(d => ({ ...d, remind: v })) }} />}
    {on && !allowed && <p className="warn">Telefon bu uygulamanın bildirimlerini kapatmış. Telefonun ayarlarından açabilirsin.</p>}
    {on && allowed && (next ? <p role="status">Sıradaki: <b>{next.title}</b></p> : canRemind(data, conf) ? <p>Şimdilik kurulacak hatırlatma yok.</p> : <p>Önce konferansının tarihini gir. <a href={conf ? '#panel' : '#baslangic'}>Tarihi gir</a></p>)}
    <p><small>Telefon pil tasarrufundaysa bildirim biraz gecikebilir.</small></p></section>
}

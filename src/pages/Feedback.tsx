import { useState } from 'react'
import { contact, mail, mailTo } from '../data/privacy'
import { getLang, t } from '../i18n'
import { isNative } from '../lib/native'
import { Area, Copy, Select, Text } from '../ui'

const kinds: [string, string][] = [['Bir şey çalışmıyor', 'Bir şey çalışmıyor'], ['Bir bilgi yanlış', 'Bir bilgi yanlış'], ['Aradığımı bulamadım', 'Aradığımı bulamadım'], ['Bir önerim var', 'Bir önerim var']]
/** Telefonun ve tarayıcının adı, sorunu bulmaya yeter. Kimliği belli etmez. */
export const phone = (ua: string) => [/Android [\d.]+/.exec(ua)?.[0] ?? (/iPhone OS (\d+)/.exec(ua) ? `iPhone, iOS ${/iPhone OS (\d+)/.exec(ua)![1]}` : /Windows|Macintosh|CrOS|Linux/.exec(ua)?.[0]), /(SamsungBrowser|Firefox|Edg|Chrome|Version)\/(\d+)/.exec(ua)?.slice(1).join(' ').replace('Version', 'Safari').replace('Edg ', 'Edge ')].filter(Boolean).join(', ')

/** Sunucu olmadığı için geri bildirim de öğrencinin kendisinin göndereceği bir mesaja dönüşür. */
export function Feedback() {
  const [kind, setKind] = useState(kinds[0][0]), [where, setWhere] = useState(''), [what, setWhat] = useState(''), [ready, setReady] = useState(false)
  const text = [`${t('MUN çantası geri bildirimi')}: ${t(kind)}`, where.trim() && `${t('Sayfa')}: ${where.trim()}`, what.trim(), `${t(isNative() ? 'Telefon uygulaması' : 'Site')}, ${getLang().toUpperCase()}, ${phone(navigator.userAgent)}`].filter(Boolean).join('\n')
  const edit = (f: (v: string) => void) => (v: string) => { f(v); setReady(false) }
  return <><p><a href="#daha">Daha fazla</a></p><h1>Geri bildirim</h1><p className="lead">Bozuk, eksik ya da yanlış bir şey mi gördün? Yaz, düzeltelim.</p>
    <form className="panel" onSubmit={e => { e.preventDefault(); if (what.trim()) setReady(true) }}>
      <Select label="Ne oldu?" value={kind} onChange={edit(setKind)} options={kinds} />
      <Text label="Hangi sayfada? (istersen)" maxLength={80} value={where} onChange={edit(setWhere)} />
      <Area label="Anlat" hint="Ne yaptın, ne bekliyordun, ne oldu?" rows={4} value={what} onChange={edit(setWhat)} />
      <div className="row"><button className="main" disabled={!what.trim()}>Mesajı hazırla</button></div></form>
    {ready && <section className="panel" role="status"><h2>Mesajın hazır</h2><p className="ready" translate="no">{text}</p><p>Bize e-postayla ya da danışmanına WhatsApp’tan gönder. Son satır yalnızca telefonunun ve tarayıcının türünü yazar, sorunu bulmamıza yarar.</p>
      <div className="row"><a className="main" href={mailTo(`${t('MUN çantası geri bildirimi')}: ${t(kind)}`, text)}>E-postayla gönder</a><a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">WhatsApp’tan gönder</a><Copy text={text}>Mesajı kopyala</Copy>
        <a href={`${contact}/new?title=${encodeURIComponent(t(kind))}&body=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">Proje sayfasından gönder</a></div>
      <p>E-posta açılmazsa mesajı kopyalayıp <b translate="no">{mail}</b> adresine gönder.</p>
      <p><small>Proje sayfası GitHub hesabı ister ve herkese açıktır. Oraya telefon ya da e-posta yazma.</small></p></section>}</>
}

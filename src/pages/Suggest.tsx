import { useState } from 'react'
import { contact, mail, mailTo } from '../data/privacy'
import { t } from '../i18n'
import { formatDate } from '../lib/logic'
import { Copy, Select, Text } from '../ui'

const blank = { name: '', start: '', end: '', city: '', link: '', rules: '', level: '', apply: '' }
const rules: [string, string][] = [['', 'Bilmiyorum'], ['Harvard usulü', 'Harvard usulü'], ['THIMUN usulü', 'THIMUN usulü']]
const levels: [string, string][] = [['', 'Bilmiyorum'], ['Ortaokul', 'Ortaokul'], ['Lise', 'Lise'], ['Üniversite', 'Üniversite'], ['Lise ve üniversite', 'Lise ve üniversite']]
/** Yazılan bağlantıyı tam adrese çevirir. '@hesap' Instagram hesabı sayılır. Geçersizse boş döner. */
export function fullLink(s: string): string {
  const x = s.trim(), at = /^@([\w.]+)$/.exec(x)
  if (at) return `https://www.instagram.com/${at[1]}/`
  try { const u = new URL(/^https?:\/\//i.test(x) ? x : 'https://' + x); return /^https?:$/.test(u.protocol) && /^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname) ? u.href : '' } catch { return '' }
}

/** Uygulamanın sunucusu yok. Öneri, öğrencinin kendisinin göndereceği bir mesaja dönüşür. */
export function Suggest() {
  const [m, setM] = useState(blank), [ready, setReady] = useState(false)
  const set = (p: Partial<typeof blank>) => { setM(x => ({ ...x, ...p })); setReady(false) }
  const link = fullLink(m.link), wrong = !!m.end && !!m.start && m.end < m.start, late = !!m.apply && !!m.end && m.apply > m.end
  const rows: [string, string][] = [['Konferans', m.name.trim()], ['Tarih', m.start === m.end ? formatDate(m.start) : `${formatDate(m.start)} – ${formatDate(m.end)}`], ['İl ya da şehir', m.city.trim()], ['Kurallar', t(m.rules)], ['Düzey', t(m.level)], ['Son başvuru', formatDate(m.apply)], ['Duyuru', link]]
  const text = [t('MUN çantası için konferans önerisi'), ...rows.filter(r => r[1]).map(r => `${t(r[0])}: ${r[1]}`)].join('\n')
  return <><p><a href="#munlar">Yaklaşan MUN’lar</a></p><h1>Konferans öner</h1><p className="lead">Listede olmayan bir MUN mu var? Bilgilerini yaz, duyurusuyla karşılaştırıp ekleyelim.</p>
    <form className="panel" onSubmit={e => { e.preventDefault(); if (link && !wrong && !late) setReady(true) }}>
      <Text label="Konferansın adı" required maxLength={80} value={m.name} onChange={name => set({ name })} />
      <div className="grid2"><Text label="İlk gün" type="date" required value={m.start} onChange={start => set({ start, ...(!m.end && { end: start }) })} />
        <Text label="Son gün" type="date" required min={m.start} value={m.end} onChange={end => set({ end })} /></div>
      <Text label="İl ya da şehir" required maxLength={60} value={m.city} onChange={city => set({ city })} />
      <Text label="Duyurunun bağlantısı" hint="Instagram gönderisi, @hesap adı ya da konferansın sitesi" required inputMode="url" autoCapitalize="none" value={m.link} onChange={link => set({ link })} />
      {m.link.trim() && !link && <p className="warn">Bu bağlantı eksik görünüyor. Instagram’da paylaş düğmesinden bağlantıyı kopyalayabilirsin.</p>}
      <details><summary>Biliyorsan ekle</summary><div className="grid2"><Select label="Kurallar" value={m.rules} onChange={rules => set({ rules })} options={rules} /><Select label="Düzey" value={m.level} onChange={level => set({ level })} options={levels} />
        <Text label="Son başvuru" type="date" max={m.end} value={m.apply} onChange={apply => set({ apply })} /></div></details>
      {late && <p className="warn">Son başvuru, konferanstan sonra olamaz.</p>}
      <div className="row"><button className="main">Mesajı hazırla</button></div></form>
    {ready && <section className="panel" role="status"><h2>Mesajın hazır</h2><p className="ready" translate="no">{text}</p><p>Bize e-postayla ya da danışmanına WhatsApp’tan gönder.</p>
      <div className="row"><a className="main" href={mailTo([t('MUN çantası için konferans önerisi'), m.name.trim()].join(': '), text)}>E-postayla gönder</a><a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">WhatsApp’tan gönder</a><Copy text={text}>Mesajı kopyala</Copy>
        <a href={`${contact}/new?title=${encodeURIComponent(`Konferans önerisi: ${m.name.trim()}`)}&body=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">Proje sayfasından gönder</a></div>
      <p>E-posta açılmazsa mesajı kopyalayıp <b translate="no">{mail}</b> adresine gönder.</p>
      <p><small>Proje sayfası GitHub hesabı ister ve herkese açıktır. Oraya telefon ya da e-posta yazma.</small></p></section>}</>
}

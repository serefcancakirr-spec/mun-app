import { useState } from 'react'
import { defaultRuleset } from '../data/rules'
import { getLang } from '../i18n'
import { inviteHash } from '../lib/invite'
import { daysUntil, fold, formatDate } from '../lib/logic'
import { checked, upcoming, type Mun } from '../lib/upcoming'
import { Text } from '../ui'

const levels = { orta: 'Ortaokul', lise: 'Lise', karma: 'Lise ve üniversite' }
/** İçeriğini kopyalamadığımız, yalnızca yönlendirdiğimiz listeler */
const more: [string, string][] = [['MUNTurkey', 'https://www.munturkey.com/calendar/'], ['Munpoint', 'https://www.munpoint.com/conferences'], ['Gavelling', 'https://gavelling.com/conferences/in/turkiye'], ['mymun', 'https://mymun.com/conferences/turkey']]
const place = (m: Mun) => (getLang() === 'en' && m.cityEn ? m.cityEn : m.city)
const dates = (m: Mun) => (m.start === m.end ? formatDate(m.start) : `${formatDate(m.start)} – ${formatDate(m.end)}`)
function When({ m }: { m: Mun }) {
  const left = daysUntil(m.start) ?? 0
  return <b className="when">{left > 1 ? `${left} gün kaldı` : left === 1 ? 'Yarın başlıyor' : left === 0 ? 'Bugün başlıyor' : 'Şu an sürüyor'}</b>
}
const Row = ({ m, full }: { m: Mun; full?: boolean }) => {
  const apply = m.apply ? daysUntil(m.apply) : null
  return <li><div><h3 translate="no">{m.name}</h3><p>{dates(m)}</p><p>{place(m)}</p>
    {full && apply !== null && <p>{apply >= 0 ? `Son başvuru: ${formatDate(m.apply!)}` : 'Başvuru günü geçti.'}</p>}
    {full && m.level && <p>{levels[m.level]}</p>}
    {full && <p>{m.ruleset === 'thimun' ? 'THIMUN usulü' : m.ruleset ? 'Harvard usulü' : 'Usulünü sitesinden kontrol et.'}</p>}
    {full && <p><a href={m.url} target="_blank" rel="noopener noreferrer">Konferansın sitesi</a></p>}</div>
    <div><When m={m} /><a className="go" href={inviteHash({ start: m.start, end: m.end, ruleset: m.ruleset ?? defaultRuleset, name: m.name })} aria-label={`${m.name}: buna katılıyorum`}>Buna katılıyorum</a></div></li>
}

/** İlk sayfada en yakın üç konferans */
export function UpcomingCard() {
  const list = upcoming()
  if (!list.length) return null
  return <section className="home"><h2>Yaklaşan MUN’lar</h2><ul className="muns">{list.slice(0, 3).map(m => <Row key={m.name} m={m} />)}</ul><p><a href="#munlar">{list.length > 3 ? `${list.length} konferansın hepsini gör` : 'Ayrıntıları gör'}</a></p></section>
}

export function Upcoming() {
  const [q, setQ] = useState(''), list = upcoming(), f = fold(q.trim()), shown = list.filter(m => fold([m.name, m.city, m.cityEn].join(' ')).includes(f))
  return <><h1>Yaklaşan MUN’lar</h1><p className="lead">Katılacağın konferansı seç, planın onun tarihine göre kurulsun.</p>
    {list.length > 6 && <Text label="Konferans ya da şehir ara" type="search" value={q} onChange={setQ} />}
    {shown.length ? <ul className="muns">{shown.map(m => <Row key={m.name} m={m} full />)}</ul> : <p>{list.length ? 'Bu aramaya uyan konferans yok.' : 'Listede yaklaşan konferans yok.'}</p>}
    <p>{`Tarihlere ${formatDate(checked)} günü bakıldı.`} Tarihler değişebilir. Başvurmadan önce konferansın kendi sayfasına bak.</p>
    <section className="home"><h2>Daha çok konferans</h2><p>Bu siteler Türkiye’deki konferansları listeler. Aradığını orada bulursan tarihini buraya kendin girebilirsin.</p><ul className="links">{more.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener noreferrer" translate="no">{n}</a></li>)}</ul></section>
    <p>Konferansın listede yok mu? <a href="#baslangic">Tarihini kendin gir</a></p></>
}

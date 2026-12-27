import { useState } from 'react'
import { defaultRuleset } from '../data/rules'
import { findCountry } from '../data/countries'
import { getLang, locale } from '../i18n'
import { inviteHash } from '../lib/invite'
import { daysUntil, fold, formatDate } from '../lib/logic'
import { useStore } from '../lib/store'
import { allMuns, checked, near, places, upcoming, type Mun } from '../lib/upcoming'
import { Select, Text } from '../ui'

const levels = { orta: 'Ortaokul', lise: 'Lise', karma: 'Lise ve üniversite' }
/** İçeriğini kopyalamadığımız, yalnızca yönlendirdiğimiz listeler */
const more: [string, string][] = [['MUNTurkey', 'https://www.munturkey.com/calendar/'], ['Munpoint', 'https://www.munpoint.com/conferences'], ['Gavelling', 'https://gavelling.com/conferences/in/turkiye'], ['mymun', 'https://mymun.com/conferences/turkey']]
const countryName = (c: string) => (getLang() === 'en' ? findCountry(c).en : c)
const cityName = (m: { city: string; cityEn?: string }) => (getLang() === 'en' && m.cityEn ? m.cityEn : m.city)
const place = (m: Mun) => (m.country === 'Türkiye' ? cityName(m) : `${cityName(m)}, ${countryName(m.country)}`)
const dates = (m: Mun) => (m.start === m.end ? formatDate(m.start) : `${formatDate(m.start)} – ${formatDate(m.end)}`)
function When({ m }: { m: Mun }) {
  const left = daysUntil(m.start) ?? 0
  return <b className="when">{left > 1 ? `${left} gün kaldı` : left === 1 ? 'Yarın başlıyor' : left === 0 ? 'Bugün başlıyor' : 'Şu an sürüyor'}</b>
}
const Row = ({ m, full }: { m: Mun; full?: boolean }) => {
  const apply = m.apply ? daysUntil(m.apply) : null
  const first = new Date(m.start + 'T12:00')
  const H = full ? 'h2' : 'h3'
  return <li><div className="leaf" aria-hidden="true"><span>{first.toLocaleDateString(locale(), { month: 'short' })}</span><b>{first.getDate()}</b></div><div><H translate="no">{m.name}</H><p>{dates(m)}</p><p>{place(m)}</p>
    {full && apply !== null && <p>{apply >= 0 ? `Son başvuru: ${formatDate(m.apply!)}` : 'Başvuru günü geçti.'}</p>}
    {full && m.level && <p>{levels[m.level]}</p>}
    {full && <p>{m.ruleset === 'thimun' ? 'THIMUN usulü' : m.ruleset ? 'Harvard usulü' : 'Usulünü sitesinden kontrol et.'}</p>}
    {full && <p><a href={m.url} target="_blank" rel="noopener noreferrer">{/^https:\/\/(www\.)?instagram\.com\//.test(m.url) ? 'Instagram duyurusu' : 'Konferansın sitesi'}</a></p>}</div>
    <div><When m={m} /><a className="go" href={inviteHash({ start: m.start, end: m.end, ruleset: m.ruleset ?? defaultRuleset, name: m.name })} aria-label={`${m.name}: buna katılıyorum`}>Buna katılıyorum</a></div></li>
}

/** İlk sayfada en yakın üç konferans. İl seçildiyse ve orada konferans varsa yalnızca onlar */
export function UpcomingCard() {
  const { data } = useStore(), all = upcoming(), mine = near(all, data.near), list = mine.length ? mine : all, n = data.near
  if (!all.length) return null
  return <section className="home"><h2>Yaklaşan MUN’lar</h2>{mine.length > 0 && !!(n?.city || n?.country) && <p translate="no">{n.city ? cityName(all.find(m => m.city === n.city)!) : countryName(n.country)}</p>}<ul className="muns">{list.slice(0, 3).map(m => <Row key={m.name} m={m} />)}</ul><p><a href="#munlar">{list.length > 3 ? `${list.length} konferansın hepsini gör` : 'Ayrıntıları ve diğer illeri gör'}</a></p></section>
}

export function Upcoming() {
  const { data, update } = useStore(), [q, setQ] = useState(''), list = upcoming(), f = fold(q.trim())
  const country = data.near?.country ?? '', city = data.near?.city ?? '', set = (country: string, city = '') => update(d => ({ ...d, near: country || city ? { country, city } : undefined }))
  const shown = near(list, data.near).filter(m => fold([m.name, m.city, m.cityEn].join(' ')).includes(f)), cities = places(near(list, { country, city: '' }), 'city'), countries = places(list, 'country')
  // Seçili yerdeki son konferans da bittiyse seçenek kaybolmasın.
  if (country && !countries.some(x => x[0] === country)) countries.push([country, 0])
  if (city && !cities.some(x => x[0] === city)) cities.push([city, 0])
  return <><h1>Yaklaşan MUN’lar</h1><p className="lead">Katılacağın konferansı seç, planın onun tarihine göre kurulsun.</p>
    {list.length > 0 && <div className="grid2"><Select label="Ülke" value={country} onChange={c => set(c)} options={[['', 'Bütün ülkeler'], ...countries.map(([c, n]): [string, string] => [c, `${countryName(c)} (${n})`])]} />
      <Select label="İl ya da şehir" value={city} onChange={c => set(c ? allMuns.find(m => m.city === c)?.country ?? country : country, c)} options={[['', 'Hepsi'], ...cities.map(([c, n]): [string, string] => [c, `${cityName(allMuns.find(m => m.city === c) ?? { city: c })} (${n})`])]} /></div>}
    {list.length > 6 && <Text label="Konferans ara" type="search" value={q} onChange={setQ} />}
    {shown.length ? <ul className="muns">{shown.map(m => <Row key={m.name} m={m} full />)}</ul> : <p>{list.length ? 'Burada yaklaşan konferans bulamadık. Aşağıdaki listelere de bakabilirsin.' : 'Listede yaklaşan konferans yok.'}</p>}
    {(country || city || q) && <div className="row"><button onClick={() => { set(''); setQ('') }}>Bütün konferansları göster</button></div>}
    <p>{`Tarihlere ${formatDate(checked)} günü bakıldı.`} Tarihler değişebilir. Başvurmadan önce konferansın kendi sayfasına bak.</p>
    <section className="home"><h2>Daha çok konferans</h2><p>Bu siteler Türkiye’deki konferansları listeler. Aradığını orada bulursan tarihini buraya kendin girebilirsin.</p><ul className="links">{more.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener noreferrer" translate="no">{n}</a></li>)}</ul></section>
    <section className="home"><h2>Konferansın listede yok mu?</h2><p>Bize öner, herkes görsün. Beklemeden plan yapmak istersen tarihini kendin gir.</p><div className="row"><a className="main" href="#oner">Konferans öner</a><a href="#baslangic">Tarihini kendin gir</a></div></section></>
}

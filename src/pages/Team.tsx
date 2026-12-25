import { useState } from 'react'
import { committees } from '../data/committees'
import { decodeProgress, formatDate, mergeMember, uid } from '../lib/logic'
import { useStore } from '../lib/store'
import { Area, Copy, Select, Text } from '../ui'

export function TeamPage() {
  const { data, update, remove, say } = useStore()
  const [code, setCode] = useState('')
  const blank = { name: '', country: '', committee: committees[0].short }
  const [m, setM] = useState(blank)
  const team = data.team
  const behind = team.filter(t => !t.report || t.report.covered < 6 || t.report.paperWords < 150)
  const summary = team.map(t => `${t.name}, ${t.country}, ${t.committee}: ${t.report ? `araştırma ${t.report.covered}/6, position paper ${t.report.paperWords} kelime, liste ${t.report.done}/${t.report.total}` : 'ilerleme gelmedi'}`).join('\n')
  const importAll = () => {
    const found = [...code.matchAll(/MUN1\.[A-Za-z0-9+/=]+/g)].map(x => decodeProgress(x[0])).filter(x => x !== null)
    if (!found.length) return say('Geçerli kod bulunamadı. Öğrenciden kodu yeniden kopyalamasını iste.')
    update(d => ({ ...d, team: found.reduce(mergeMember, d.team) })); setCode(''); say(`${found.length} öğrencinin ilerlemesi alındı.`)
  }
  return <><h1>Takım</h1><p className="lead">{team.length ? `${team.length} öğrenci, ${behind.length} tanesinin eksiği var.` : 'Danışmanlar için: kim hangi ülkede, kim nerede kaldı?'}</p>
    <div className="cols"><section className="panel"><h2>İlerleme kodlarını al</h2><p>Öğrenci kodunu Panel’den kopyalayıp sana gönderir. Birkaç kodu birlikte yapıştırabilirsin.</p><Area label="Kodlar" rows={4} value={code} onChange={setCode} /><div className="row"><button className="main" disabled={!code.trim()} onClick={importAll}>İçeri al</button></div></section>
      <form className="panel" onSubmit={e => { e.preventDefault(); if (team.some(t => t.name.toLocaleLowerCase('tr') === m.name.trim().toLocaleLowerCase('tr'))) return say('Bu adla bir öğrenci zaten var.'); update(d => ({ ...d, team: [...d.team, { ...m, name: m.name.trim(), id: uid() }] })); setM({ ...blank, committee: m.committee }) }}><h2>Öğrenci ekle</h2><Text label="Adı" required value={m.name} onChange={name => setM({ ...m, name })} /><Text label="Ülkesi" value={m.country} onChange={country => setM({ ...m, country })} /><Select label="Komitesi" value={m.committee} onChange={committee => setM({ ...m, committee })} options={committees.map(c => [c.short, c.name])} /><div className="row"><button className="main" disabled={!m.name.trim()}>Ekle</button></div></form></div>
    {team.map(t => <div className="member" key={t.id}><div><h3>{t.name}</h3><small>{[t.country, t.committee].filter(Boolean).join(', ')}</small></div>
      {t.report ? <div className="bars">{([['Araştırma', t.report.covered / 6, `${t.report.covered}/6`], ['Position paper', t.report.paperWords / 400, `${t.report.paperWords} kelime`], ['Liste', t.report.total ? t.report.done / t.report.total : 0, `${t.report.done}/${t.report.total}`]] as [string, number, string][]).map(([l, v, s]) => <div key={l}><span>{l}</span><i><em style={{ width: `${Math.min(100, v * 100)}%` }} /></i><span>{s}</span></div>)}<small>Son kod: {formatDate(new Date(t.report.at).toLocaleDateString('en-CA'))}</small></div> : <p>İlerleme kodu gelmedi.</p>}
      <button onClick={() => remove(`${t.name} silindi.`, d => ({ ...d, team: d.team.filter(x => x.id !== t.id) }))}>Sil</button></div>)}
    {team.length > 0 && <div className="row"><Copy text={summary}>Özeti kopyala</Copy></div>}
    <p>Liste yalnızca bu cihazda durur.</p></>
}

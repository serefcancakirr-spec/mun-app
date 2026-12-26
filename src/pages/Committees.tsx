import { useState } from 'react'
import { committeeFacts } from '../data/committeeFacts'
import { committeeGroups, committees, type Committee, type CommitteeGroup } from '../data/committees'
import { committeeAngle } from '../data/depth'
import { specialOf, type Special } from '../data/special'
import { fold } from '../lib/logic'
import { useStore } from '../lib/store'
import { Tabs, Text } from '../ui'

const lessonOf: Record<Special, [string, string]> = { kriz: ['kriz', 'Kriz komitesi dersini aç'], senato: ['senato', 'Senato dersini aç'], roma: ['roma', 'Roma Senatosu dersini aç'], temsil: ['temsil', 'Meclis dersini aç'], mahkeme: ['mahkeme', 'Mahkeme dersini aç'] }
const consensus = ['WTO', 'NATO', 'G20', 'COP', 'EUCO', 'OSCE', 'ASEAN', 'AU', 'OIC', 'WB']
const href = (c: Committee) => '#komiteler/' + c.id.toLowerCase()

function One({ c }: { c: Committee }) {
  const { conf, setConf, say } = useStore(), f = committeeFacts[c.id], same = conf && specialOf(conf.committee) === c.special, mine = conf?.committee === c.id
  const next: [string, string] = c.special ? lessonOf[c.special] : consensus.includes(c.id) ? ['uzlasi', 'Uzlaşıyla karar alma dersini aç'] : ['komite', 'Komitenin yetkisi dersini aç']
  return <article><p className="up"><a href="#komiteler">Bütün komiteler</a></p><h1>{c.name}</h1><p className="lead" lang="en">{c.organ}</p>
    <div className="talks facts"><section><h2>Kimi temsil edersin?</h2><p>{f.who}</p></section><section><h2>Ne yazılır?</h2><p>{f.text}</p></section><section><h2>Nasıl karar alınır?</h2><p>{f.vote}</p></section><section><h2>Hazırlanırken</h2><p>{f.prep}</p></section></div>
    <div className="panel"><h2>Konuna şu soruyla bak</h2><p>{committeeAngle[c.id]}</p></div>
    <div className="row">{mine ? <span className="ok">✓ Bu senin komiten</span> : same ? <button className="main" onClick={() => { setConf({ committee: c.id }); say('Komiten değişti.') }}>Komitem bu</button> : !conf && <a className="next" href="#panel">Konferansını ekle</a>}<a href={'#ogren/' + next[0]}>{next[1]}</a></div>
    <p><small>{f.source && <><b>Kaynak:</b> <a href={f.source[1]} target="_blank" rel="noopener noreferrer">{f.source[0]}</a>. </>}MUN konferansları bu kuralları sadeleştirebilir. Kendi kılavuzun farklıysa o geçerlidir.</small></p></article>
}

/** Bütün komitelerin kısa tanıtımı */
export function Committees() {
  const { conf } = useStore(), [q, setQ] = useState(''), id = location.hash.split('/')[1]?.toUpperCase(), one = committees.find(c => c.id === id)
  if (one) return <One key={one.id} c={one} />
  const hit = (c: Committee) => fold([c.name, c.short, c.organ, c.id].join(' ')).includes(fold(q.trim())), mine = committees.find(c => c.id === conf?.committee), [group, setGroup] = useState<CommitteeGroup>(mine?.group ?? 'bm'), found = committees.filter(c => (q.trim() ? hit(c) : c.group === group))
  return <><h1>Komiteler</h1><p className="lead">Komiteni bul: kimi temsil edersin, ne yazarsın, kararlar nasıl alınır?</p>
    {mine && <div className="panel"><h2>Senin komiten: {mine.name}</h2><p>{committeeFacts[mine.id].vote}</p><p><a className="next" href={href(mine)}>Komiteni tanı</a></p></div>}
    <Text label="Komite ara" hint="Örnek: WTO, PCC, Temsilciler Meclisi" value={q} onChange={setQ} />
    {!found.length && <p role="status">Bu adla komite bulamadık. <a href="#komiteler/x">Listede olmayan komiteye nasıl hazırlanırım?</a></p>}
    {!q.trim() && <Tabs value={group} onChange={setGroup} options={committeeGroups} />}
    <ul className="hub coms">{found.map(c => <li key={c.id}><a href={href(c)}><b>{c.name}</b><span>{committeeAngle[c.id]}</span></a></li>)}</ul></>
}

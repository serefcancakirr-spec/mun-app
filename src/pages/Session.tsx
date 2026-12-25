import { useState } from 'react'
import { lower } from '../data/countries'
import { defaultRuleset, rulesetOptions, rulesets, type RulesetId } from '../data/rules'
import { motionOrder } from '../lib/logic'
import { useStore } from '../lib/store'
import { Select, Text } from '../ui'

export function Session() {
  const { conf } = useStore()
  const [id, setId] = useState<RulesetId>(conf?.ruleset ?? defaultRuleset)
  const [find, setFind] = useState('')
  const rs = rulesets[id], f = lower(find)
  const list = rs.rules.filter(r => !f || lower(Object.values(r).join(' ')).includes(f) || r.say.toLowerCase().includes(find.toLowerCase().trim()))
  return <><h1>Ne yapmak istiyorsun?</h1><p className="lead">Niyetini bul, İngilizcesini söyle.</p>
    <div className="grid2"><Select label="Kurallar" value={id} onChange={v => setId(v as RulesetId)} options={rulesetOptions(id)} /><Text label="Kurallarda ara" type="search" placeholder="Örneğin soru, ara, oylama" value={find} onChange={setFind} /></div>
    {rs.official ? <p>Kaynak: <a href={rs.sourceUrl} target="_blank" rel="noopener noreferrer">{rs.source}</a>. Son söz Moderator ve Director’ındır.</p> : <p className="warn">Bu liste yaygın uygulamayı anlatır, resmî bir kitaptan alınmadı. Konferansının kural kitabıyla karşılaştır.</p>}
    <div className="rules">{list.map(r => <div key={r.say}><h3>{r.want}</h3><div><b lang="en">{r.say}</b><p>{r.how}</p></div><span>{r.vote}</span></div>)}</div>{!list.length && <p>Sonuç yok. Başka bir kelime dene.</p>}
    {rs.strict.length > 0 && <><h2>Katı kurallar</h2><div className="facts text">{rs.strict.map(s => <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></>}
    {id === 'hmun' && <><h2>Hangi öneri önce oylanır?</h2><ol className="order">{motionOrder.map(m => <li key={m}>{m}</li>)}</ol></>}</>
}

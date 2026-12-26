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
    <p>Ayrıntı için: <a href="#rehber/usul">rules of procedure</a>, <a href="#rehber/motion">motion</a>, <a href="#rehber/gsl">GSL</a>, <a href="#rehber/davranis">code of conduct</a>.</p>
    <div className="grid2"><Select label="Kurallar" value={id} onChange={v => setId(v as RulesetId)} options={rulesetOptions} /><Text label="Kurallarda ara" type="search" placeholder="Örneğin soru, ara, oylama" value={find} onChange={setFind} /></div>
    {rs.official ? <p>Kaynak: <a href={rs.sourceUrl} target="_blank" rel="noopener noreferrer">{rs.source}</a>{rs.alsoSource && <> ve <a href={rs.alsoSourceUrl} target="_blank" rel="noopener noreferrer">{rs.alsoSource}</a></>}. Konferansının kural kitabı farklı diyorsa o geçerlidir.</p> : <p className="warn">Bu liste yaygın uygulamayı anlatır, resmî bir kitaptan alınmadı. Konferansının kural kitabıyla karşılaştır.</p>}
    <div className="rules">{list.map(r => <div key={r.say}><h3>{r.want}</h3><div><b lang="en">{r.say}</b><p>{r.how}</p></div><span>{r.vote}</span></div>)}</div>{!list.length && <p>Sonuç yok. Başka bir kelime dene.</p>}
    {id === 'hmun' && <><h2>Hangi öneri önce oylanır?</h2><ol className="order">{motionOrder.map(m => <li key={m}>{m}</li>)}</ol></>}
    {rs.flow && <><h2>Oturum nasıl ilerler?</h2><ol className="flow">{rs.flow.map(([a, b]) => <li key={a}><b>{a}</b><p>{b}</p></li>)}</ol></>}
    {rs.phrases && <><h2>Kürsü kalıpları</h2><dl className="list">{rs.phrases.map(([a, b]) => <div key={a}><dt lang="en">{b}</dt><dd>{a}</dd></div>)}</dl></>}</>
}

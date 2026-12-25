import { useState } from 'react'
import { checkedAt, docUrl, guides } from '../data/guides'
import { topics } from '../data/topics'
import { useStore } from '../lib/store'
import { Select } from '../ui'

export function Topics() {
  const { data, update, conf, setConf, say } = useStore()
  const [name, setName] = useState(conf && guides[conf.topic] ? conf.topic : topics[0].tr)
  const g = guides[name], t = topics.find(x => x.tr === name)!
  return <><h1>Konu rehberi</h1><p className="lead">Araştırmaya başlamadan önce konuyu on dakikada kavra.</p>
    <Select label="Konu" value={name} onChange={setName} options={topics.map(x => [x.tr, x.tr])} />
    <div className="topic"><div><h2>{name}</h2><p>{g.summary}</p></div><div className="stat"><b>{g.stat.value}</b><p>{g.stat.text}</p><small>{g.stat.source}</small></div></div>
    <div className="cols"><section><h2>Bilmen gereken terimler</h2><dl className="list">{g.concepts.map(([a, b]) => <div key={a}><dt lang="en">{a}</dt><dd>{b}</dd></div>)}</dl></section>
      <section><h2>Ülkeler neyi tartışıyor?</h2><dl className="list">{g.debate.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section></div>
    <h2>Bugüne kadar ne yapıldı?</h2><ol className="steps">{g.steps.map(s => <li key={s.year + s.text}><b>{s.year}</b><p>{s.text}{s.doc && <> <a href={docUrl(s.doc)} target="_blank" rel="noopener noreferrer">{s.doc}</a></>}</p></li>)}</ol>
    <div className="cols"><section><h2>Ülken için cevapla</h2><ol>{g.asks.map(a => <li key={a}>{a}</li>)}</ol></section>
      <section><h2>Buradan başla</h2><ul className="links">{g.starts.map(([a, q]) => <li key={a}><a href={'https://www.google.com/search?udm=14&q=' + encodeURIComponent(q)} target="_blank" rel="noopener noreferrer">{a}</a><small>{q}</small></li>)}</ul></section></div>
    <div className="row">{data.read?.includes(name) ? <span className="ok">✓ Bu rehberi okudun</span> : <button onClick={() => update(d => ({ ...d, read: [...(d.read ?? []), name] }))}>Okudum</button>}{!conf || conf.topic === name ? <a className="next" href="#arastir">Bu konuyu araştır</a> : <button className="main" onClick={() => { setConf({ topic: name, keywords: t.keywords[0] }); say(`Konun “${name}” oldu.`) }}>Konferans konum yap</button>}</div>
    <p>Sayılar ve gelişmeler {checkedAt} itibarıyladır. Bu sayfa başlangıç içindir: konuşmanda kullanmadan önce asıl kaynağı aç ve onu kaynak göster.</p></>
}

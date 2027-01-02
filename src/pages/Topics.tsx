import { useState, type ReactNode } from 'react'
import { committeeOptions } from '../data/committees'
import { committeeAngle, depth, topicGroups, topicHref } from '../data/depth'
import { checkedAt, docUrl, guides } from '../data/guides'
import { specialOf } from '../data/special'
import { topics } from '../data/topics'
import { useStore } from '../lib/store'
import { Flips, Sides, Steps } from '../play'
import { Select } from '../ui'
import { Agenda } from './Agenda'

const google = (q: string) => 'https://www.google.com/search?udm=14&q=' + encodeURIComponent(q)
const Ext = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>

/** Terimi doğru açıklamayla eşleştirme */
function Terms({ list }: { list: [string, string][] }) {
  const [i, setI] = useState(0), [pick, setPick] = useState(-1)
  if (i >= list.length) return <div className="panel"><p className="ok">✓ {list.length} terimi de gözden geçirdin.</p><button onClick={() => { setI(0); setPick(-1) }}>Baştan bak</button></div>
  // Seçenekler hep aynı sırada durur, doğru cevap terime göre yer değiştirir.
  const order = list.map((_, k) => list[(k * 3 + 1) % list.length]).filter((x, k, a) => a.indexOf(x) === k), options = order.length === list.length ? order : [...list].reverse()
  const right = options.indexOf(list[i])
  return <div className="panel quiz"><p><small>{i + 1}/{list.length}</small></p><h3 lang="en">{list[i][0]}</h3><p>Hangi açıklama buna ait?</p>
    <div className="opts">{options.map((o, k) => <button key={o[0]} aria-pressed={pick === k} onClick={() => setPick(k)}>{o[1]}</button>)}</div>
    <div role="status">{pick >= 0 && (pick === right ? <p className="ok">✓ Doğru.</p> : <p>Bu, <b lang="en">{options[pick][0]}</b> teriminin açıklaması. Bir daha dene.</p>)}</div>
    {pick === right && <button className="main" onClick={() => { setI(i + 1); setPick(-1) }}>Devam et</button>}</div>
}

function Angle({ name }: { name: string }) {
  const { conf } = useStore()
  const own = Object.keys(depth[name].angle)
  const [id, setId] = useState(conf && conf.committee !== 'X' && !specialOf(conf.committee) ? conf.committee : own[0])
  return <div className="panel"><Select label="Komiten" value={id} onChange={setId} options={committeeOptions('id', x => !x.special)} />
    <p role="status">{depth[name].angle[id] ?? <>{committeeAngle[id]} <small>Bu konu bu komitede daha az görülür, o yüzden genel soruyu gösteriyoruz.</small></>}</p></div>
}

function TopicPage({ name }: { name: string }) {
  const { data, update, conf, setConf, say } = useStore()
  const g = guides[name], d = depth[name], t = topics.find(x => x.tr === name)!, order = topicGroups.flatMap(x => x[2]), after = order[(order.indexOf(name) + 1) % order.length]
  const dl = (list: [string, string][], en = false) => <dl className="list">{list.map(([a, b]) => <div key={a}><dt lang={en ? 'en' : undefined}>{a}</dt><dd>{b}</dd></div>)}</dl>
  const sections: [string, ReactNode][] = [
    ['Neden böyle?', dl(d.why)],
    ['Kimi etkiliyor?', <p>{d.who}</p>],
    ['Bilmen gereken terimler', <><Flips list={g.concepts} /><details><summary>Terimleri yokla</summary><Terms list={g.concepts} /></details></>],
    ['Bugüne kadar ne yapıldı?', <ol className="steps">{g.steps.map(s => <li key={s.year + s.text}><b>{s.year}</b><p>{s.text}{s.doc && <> <Ext href={docUrl(s.doc)}>{s.doc}</Ext></>}</p></li>)}</ol>],
    ['Ülkeler neyi tartışıyor?', dl(g.debate)],
    ['Kim nerede duruyor?', <><div className="sides">{d.sides.map(([a, b, c]) => <div key={a}><h3>{a}</h3><p>{b}</p><p className="say" lang="en">{c}</p></div>)}</div><p>Bu genel bir tablodur. Grubundaki her ülke aynı düşünmeyebilir, kendi ülkeni ayrıca araştır. İngilizce cümleler ülkelerin gerçek sözü değildir, tutumu duyman için yazıldı.</p><Sides sides={d.sides} /></>],
    ['Dünyadan bir örnek', <><h3>{d.example.title}</h3><p>{d.example.what}</p>{dl([['Ne işe yaradı?', d.example.worked], ['Sınırı ne?', d.example.limit]])}<p><Ext href={google(d.example.find)}>Bu örneğin kaynaklarını ara</Ext></p></>],
    ['Masaya getirebileceğin üç öneri', <><div className="ideas">{d.ideas.map(([a, b, c]) => <div key={a}><h3>{a}</h3><p>{b}</p><p><b>İtiraz ve cevap:</b> {c}</p></div>)}</div><p>Bunları olduğu gibi alma. Ülkenin çıkarına göre değiştir ve <a href="#rehber/karar">karar maddesine çevir</a>.</p></>],
    ['Sana sorulabilecek zor sorular', <div className="faq">{d.hard.map(([q, a]) => <details key={q}><summary lang="en">{q}</summary><p>{a}</p></details>)}</div>],
    ['Moderated caucus için alt konular', <><dl className="list">{d.caucus.map(([a, b]) => <div key={a}><dt lang="en">{a}</dt><dd>{b}</dd></div>)}</dl><p>Birini seç ve <a href="#rehber/motion">motion cümleni kur</a>. THIMUN’da bunları lobbying’de taslağının başlıkları olarak kullan.</p></>],
    ['Komiten konuya nasıl bakar?', <Angle name={name} />],
    ['Sık yapılan yanlışlar', dl(d.wrong)],
    ['Ülken için cevapla', <ol className="how">{g.asks.map(a => <li key={a}>{a}</li>)}</ol>],
    ['Kaynağa buradan başla', <><ul className="links">{g.starts.map(([a, q]) => <li key={a}><Ext href={google(q)}>{a}</Ext><small>{q}</small></li>)}</ul><p><b>İngilizce arama kelimeleri:</b> <span lang="en">{t.keywords.join(', ')}</span></p></>],
  ]
  const pack = (...ids: number[]) => <>{ids.map(n => <section key={n}><h2>{sections[n][0]}</h2>{sections[n][1]}</section>)}</>
  const parts = [{ name: 'Sorun', el: pack(0, 1, 2) }, { name: 'Geçmiş', el: pack(3, 6) }, { name: 'Taraflar', el: pack(4, 5) }, { name: 'Fikirler', el: pack(7, 8, 9) }, { name: 'Sen', el: pack(10, 11, 12, 13) }]
  return <article className="lesson"><p className="up"><a href="#konular">Bütün konular</a></p><h1>{name}</h1><div className="topic"><div className="stat"><b>{g.stat.value}</b><p>{g.stat.text}</p><small>{g.stat.source}</small></div><p>{g.summary}</p></div>
    <Agenda />
    <Steps parts={parts} end={<>
      <div className="row">{data.read?.includes(name) ? <span className="ok">✓ Bu rehberi okudun</span> : <button onClick={() => update(x => ({ ...x, read: [...(x.read ?? []), name] }))}>Okudum</button>}{!conf || conf.topic === name ? <a className="next" href="#arastir">Bu konuyu araştır</a> : <button className="main" onClick={() => { setConf({ topic: name, keywords: t.keywords[0] }); say(`Konun “${name}” oldu.`) }}>Konferans konum yap</button>}</div>
      <p>Sayılar ve gelişmeler {checkedAt} itibarıyladır. Rehber yapay zekâ yardımıyla hazırlandı, öneriler ve cevap yolları tartışma içindir. Konuşmanda kullanmadan önce asıl kaynağı aç ve onu kaynak göster.</p></>} />
    <div className="row turn"><span /><a href={topicHref(after)}>Sonraki: {after}</a></div></article>
}

export function Topics() {
  const { data, conf } = useStore()
  const slug = location.hash.split('/')[1], name = topics.find(t => depth[t.tr].slug === slug)?.tr
  if (name) return <TopicPage key={name} name={name} />
  const mine = conf && depth[conf.topic] ? conf.topic : ''
  return <><h1>Konu rehberi</h1><p className="lead">Konuyu, tarafları ve çözüm fikirlerini Türkçe öğren. Araştırmaya hazır başla.</p>
    <Agenda />
    {mine && <div className="panel"><h2>Senin konun: {mine}</h2><p>{guides[mine].summary}</p><p><a className="next" href={topicHref(mine)}>Rehberi aç</a></p></div>}
    {topicGroups.map(([t, about, list]) => <section className="stage" key={t}><div><h2>{t}</h2><p>{about}</p></div><ul className="lessons topics">{list.map(x => <li key={x} className={data.read?.includes(x) ? 'done' : ''}><a href={topicHref(x)}>{x}</a>{data.read?.includes(x) && <span className="ok"> ✓ Okundu</span>}<p>{depth[x].caucus.map(c => c[1]).slice(0, 3).join(', ')}</p></li>)}</ul></section>)}
    <p>Konun listede yoksa <a href="#rehber/arastirma">araştırma rehberindeki</a> yöntemle başla.</p></>
}

import { useState } from 'react'
import { drills, drillsFor as shared, type Drill } from '../data/drills'
import { specialDrills } from '../data/special'
import { lessons, lessonsFor, trackOf, tracks, type Track } from '../data/lessons'
import { groups, orders, plans, sets, talks, topicsOf, type Order, type PracticeId, type PracticeSet, type Talk } from '../data/practice'
import { findCountry } from '../data/countries'
import { shuffle } from '../lib/logic'
import { useStore } from '../lib/store'
import type { Data } from '../lib/types'
import { makeVotes, type VoteQuestion } from '../lib/votes'
import { Tabs, Timer } from '../ui'

/** Bu sayfada senato ve kriz soruları da görünür. */
const drillsFor = (t: Track) => [...shared(t), ...specialDrills]
type Q = Drill | VoteQuestion
const dot = (s: string) => s.replace(/([^.!?;,])$/, '$1.')
const idsOf = (id: PracticeId, t: Track) => id === 'sirala' ? orders.filter(o => !o.track || o.track === t).map(o => o.id) : id === 'konus' ? talks.map(x => x.id) : drillsFor(t).filter(d => d.set === id).map(d => d.id)
const useTrack = () => { const { data, conf } = useStore(); return trackOf(data.track, conf?.ruleset) }
const mark = (id: string, ok: boolean) => (x: Data): Data => ({ ...x, drills: { ...x.drills, [id]: ok } })
const Back = () => <p><a href="#alistirma">Bütün alıştırmalar</a></p>
function TrackTabs() {
  const { update } = useStore()
  return <Tabs<Track> value={useTrack()} onChange={v => update(x => ({ ...x, track: v }))} options={tracks} />
}

/** Soruları sırayla sorar. Şıkların yeri her turda değişir. */
function Runner({ title, list, save, again, onExit }: { title: string; list: Q[]; save: boolean; again?: () => void; onExit: () => void }) {
  const { update } = useStore()
  const deal = (l: Q[]) => l.map(q => ({ q, order: shuffle(q.options.map((_, i) => i)) }))
  const [run, setRun] = useState(() => deal(list))
  const [at, setAt] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [missed, setMissed] = useState<Q[]>([])
  const cur = run[at]
  const choose = (i: number) => {
    if (pick !== null) return
    setPick(i)
    const ok = i === cur.q.answer
    if (!ok) setMissed([...missed, cur.q])
    if (save) update(mark(cur.q.id, ok))
  }
  if (!cur) return <><h1>Tur bitti</h1>
    <p className="lead">{missed.length ? `${run.length} sorudan ${run.length - missed.length} tanesini bildin. Diğerlerinin açıklaması aşağıda.` : 'Hepsini bildin.'}</p>
    {missed.length > 0 && <dl className="list">{missed.map(m => <div key={m.id}><dt>{m.now} {m.ask}</dt><dd><b>{dot(m.options[m.answer])}</b> {m.why}</dd></div>)}</dl>}
    <div className="row">{missed.length > 0 && <button className="main" onClick={() => { setRun(deal(shuffle(missed))); setMissed([]); setAt(0); scrollTo(0, 0) }}>Bunları tekrar et</button>}{again && <button className={missed.length ? '' : 'main'} onClick={again}>Yeni tur</button>}<button onClick={onExit}>Alıştırma sayfasına dön</button></div></>
  const { q, order } = cur
  return <><h1>{title}</h1><p className="lead">Soru {at + 1} / {run.length}</p>
    <div className="drill"><p>{q.now}</p></div>
    <div className="quiz" key={at}><h3>{q.ask}</h3>{order.map(i => <button key={i} disabled={pick !== null && i !== pick && i !== q.answer} aria-pressed={pick === i} className={pick === null ? '' : i === q.answer ? 'right' : i === pick ? 'wrong' : ''} onClick={() => choose(i)}>{q.options[i]}</button>)}
      {pick === null && <button className="plain" onClick={() => choose(-1)}>Bilmiyorum, açıkla</button>}
      <div role="status">{pick !== null && <><p>{pick === q.answer ? 'Doğru.' : <><b>Doğrusu:</b> {dot(q.options[q.answer])}</>} {q.why}</p><p><b>Diğerleri neden olmaz?</b> {q.others}</p></>}</div></div>
    <div className="row">{pick !== null && <button className="main" onClick={() => { setAt(at + 1); setPick(null); scrollTo(0, 0) }}>{at < run.length - 1 ? 'Sonraki soru' : 'Turu bitir'}</button>}<button onClick={onExit}>Alıştırmayı bırak</button></div></>
}

function Guide({ s }: { s: PracticeSet }) {
  const track = useTrack()
  return <><div className="cols"><section><h2>Nasıl çalışılır?</h2><ol className="how">{s.how.map(x => <li key={x}>{x}</li>)}</ol></section>
    <section><h2>İpuçları</h2><dl className="list">{s.tips.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section></div>
    <p><b>Takılırsan şu derslere bak:</b> {(s.id === 'ozel' ? lessons : lessonsFor(track)).filter(l => s.lessons.includes(l.id)).map((l, n) => <span key={l.id}>{n > 0 && ', '}<a href={`#ogren/${l.id}`}>{l.title}</a></span>)}</p></>
}
const Head = ({ s }: { s: PracticeSet }) => <><Back /><h1>{s.title}</h1><p className="lead">{s.goal}</p><p><b>Neden gerekli?</b> {s.why}</p></>

function Choice({ s }: { s: PracticeSet }) {
  const { data } = useStore()
  const track = useTrack(), res = data.drills ?? {}, all = drillsFor(track).filter(d => d.set === s.id)
  const [run, setRun] = useState<{ n: number; list: Q[] } | null>(null)
  const start = (list: Q[]) => { setRun({ n: (run?.n ?? 0) + 1, list }); scrollTo(0, 0) }
  const random = () => start(s.id === 'oy' ? makeVotes(track) : shuffle(all).slice(0, 5))
  if (run) return <Runner key={run.n} title={s.title} list={run.list} save={s.id !== 'oy'} again={random} onExit={() => { setRun(null); scrollTo(0, 0) }} />
  const wrong = all.filter(d => res[d.id] === false), known = all.filter(d => res[d.id]).length, fresh = all.filter(d => res[d.id] === undefined)
  const topics = s.id === 'durum' ? topicsOf[track].map(([t, ns]) => [t, ns.map(n => all.find(d => d.id === (track === 'hmun' ? 'h' : 't') + n)!)] as [string, Drill[]]) : null
  return <><Head s={s} />
    {(s.id === 'durum' || s.id === 'oy') && <TrackTabs />}
    {s.id === 'oy' ? <div className="row"><button className="main" onClick={random}>10 yeni hesapla başla</button></div> : <>
      <p>{known + wrong.length ? `${all.length} sorudan ${known} tanesini biliyorsun.${wrong.length ? ` ${wrong.length} soruyu tekrar edebilirsin.` : ''}` : `${all.length} soru var. Yanlış yapmaktan çekinme, istediğin kadar tekrar edebilirsin.`}</p>
      <div className="row"><button className="main" onClick={random}>5 soruyla başla</button>{fresh.length > 0 && fresh.length < all.length && <button onClick={() => start(shuffle(fresh))}>Görmediklerim ({fresh.length})</button>}<button onClick={() => start(shuffle(all))}>Hepsi ({all.length})</button>{wrong.length > 0 && <button onClick={() => start(shuffle(wrong))}>Zorlandıklarım ({wrong.length})</button>}</div></>}
    {topics && <section className="home"><h2>Konu seçerek çalış</h2><ul className="lessons">{topics.map(([t, l]) => <li key={t}><button onClick={() => start(shuffle(l))}>{t}</button><small>{l.length} durum, {l.filter(d => res[d.id]).length} tanesini biliyorsun</small></li>)}</ul></section>}
    <Guide s={s} />
    {all.length > 0 && <section className="home faq"><h2>Okuyarak çalış</h2><p>Soru çözmek istemiyorsan buradan oku. Dokununca cevabı ve nedeni açılır.</p>{all.map(d => <details key={d.id}><summary>{d.now} {d.ask}</summary><p><b>{dot(d.options[d.answer])}</b> {d.why}</p><p><b>Diğerleri neden olmaz?</b> {d.others}</p></details>)}</section>}
    {s.id !== 'oy' && <p><small>Sonuçların bu cihazda kalır. Danışmanın onları yalnızca sen kod gönderirsen görür.</small></p>}</>
}

function Sort({ o, onNext }: { o: Order; onNext?: () => void }) {
  const { update } = useStore()
  const [pool] = useState(() => { let p = shuffle(o.items); while (p.every((x, i) => x === o.items[i])) p = shuffle(o.items); return p })
  const [n, setN] = useState(0)
  const [bad, setBad] = useState('')
  const done = n === o.items.length, lang = o.en ? 'en' : undefined
  const tap = (x: string) => { if (x !== o.items[n]) return setBad(x); setBad(''); setN(n + 1); if (n + 1 === o.items.length) update(mark(o.id, true)) }
  return <div className="quiz"><h2>{o.title}</h2>{n > 0 && <ol className="how" lang={lang}>{o.items.slice(0, n).map(x => <li key={x}>{x}</li>)}</ol>}
    {!done && <p>{n ? 'Sıradaki hangisi?' : 'İlk hangisi?'}</p>}
    {pool.filter(x => o.items.indexOf(x) >= n).map(x => <button key={x} lang={lang} className={bad === x ? 'wrong' : ''} onClick={() => tap(x)}>{x}</button>)}
    <div role="status">{done ? <p><b>Sıra tamam.</b> {o.note}</p> : bad && <p>Bundan önce başka bir şey gelir. Yeniden dene.</p>}</div>
    <div className="row">{done ? onNext && <button className="main" onClick={onNext}>Sonraki sıralama</button> : <button onClick={() => { setN(n + 1); setBad(''); if (n + 1 === o.items.length) update(mark(o.id, true)) }}>Sıradakini göster</button>}</div></div>
}
function Orders({ s }: { s: PracticeSet }) {
  const { data } = useStore()
  const track = useTrack(), list = orders.filter(o => !o.track || o.track === track)
  const [id, setId] = useState('')
  const i = list.findIndex(o => o.id === id), open = (x: string) => { setId(x); scrollTo(0, 0) }
  if (i >= 0) return <><p><button onClick={() => open('')}>Sıralamalara dön</button></p><h1>{s.title}</h1><p className="lead">{i + 1} / {list.length}</p><Sort key={id} o={list[i]} onNext={i < list.length - 1 ? () => open(list[i + 1].id) : undefined} /></>
  return <><Head s={s} /><TrackTabs />
    <ul className="lessons">{list.map(o => <li key={o.id}><button onClick={() => open(o.id)}>{o.title}</button><small className={data.drills?.[o.id] ? 'ok' : ''}>{data.drills?.[o.id] ? '✓ Yaptın' : `${o.items.length} adım`}</small></li>)}</ul><Guide s={s} /></>
}

function TalkCard({ t, fill, onNext }: { t: Talk; fill: (s: string) => string; onNext?: () => void }) {
  const { data, update } = useStore()
  const [on, setOn] = useState<string[]>([])
  return <><h1>{t.title}</h1><div className="drill"><p>{t.task}</p></div>
    <div className="cols"><section><Timer seconds={t.seconds}><p>Konuşma süresi</p></Timer></section>
      <section><h2>Kullanabileceğin kalıplar</h2><ul lang="en">{t.frame.map(x => <li key={x}>{fill(x)}</li>)}</ul></section></div>
    <h2>Konuştuktan sonra kontrol et</h2>{t.check.map(x => <label className="check" key={x}><input type="checkbox" checked={on.includes(x)} onChange={e => setOn(e.target.checked ? [...on, x] : on.filter(y => y !== x))} />{x}</label>)}
    {on.length > 0 && on.length < t.check.length && <p>İkinci denemede yalnızca işaretlemediğin bir maddeye odaklan.</p>}
    <details><summary>Örnek konuşmayı göster</summary><p lang="en">{t.sample}</p><p><small>Bu bir yazım örneğidir, Kenya’nın gerçek tutumu ya da önerisi değildir.</small></p></details>
    <div className="row">{data.drills?.[t.id] ? <span className="ok">✓ Denedin</span> : <button className="main" onClick={() => update(mark(t.id, true))}>Denedim</button>}{onNext && <button onClick={onNext}>Sonraki konuşma</button>}</div></>
}
function Talks({ s }: { s: PracticeSet }) {
  const { data, conf } = useStore()
  const [id, setId] = useState('')
  const i = talks.findIndex(t => t.id === id), open = (x: string) => { setId(x); scrollTo(0, 0) }
  const country = conf ? findCountry(conf.country).en : ''
  const fill = (x: string) => country ? x.replace('[Ülke]', country).replace('I represent…', `I represent ${country}.`) : x
  if (i >= 0) return <><p><button onClick={() => open('')}>Konuşmalara dön</button></p><TalkCard key={id} t={talks[i]} fill={fill} onNext={i < talks.length - 1 ? () => open(talks[i + 1].id) : undefined} /></>
  return <><Head s={s} /><ul className="lessons">{talks.map(t => <li key={t.id}><button onClick={() => open(t.id)}>{t.title}</button><p>{t.task}</p><small className={data.drills?.[t.id] ? 'ok' : ''}>{data.drills?.[t.id] ? '✓ Denedin' : `${t.seconds} saniye`}</small></li>)}</ul><Guide s={s} /></>
}

/** Bütün alıştırmalarda zorlanılan sorular */
function Hard() {
  const { data } = useStore()
  const wrong = drills.filter(d => data.drills?.[d.id] === false)
  const [list, setList] = useState<Drill[] | null>(null)
  if (list) return <Runner title="Zorlandıklarım" list={list} save onExit={() => { setList(null); scrollTo(0, 0) }} />
  return <><Back /><h1>Zorlandıklarım</h1><p className="lead">{wrong.length ? `Bütün alıştırmalardan ${wrong.length} soru burada birikti. Doğru cevaplayınca listeden çıkar.` : 'Şu an tekrar edilecek soru yok. Bir alıştırma çözünce zorlandıkların burada birikir.'}</p>
    {wrong.length > 0 && <><div className="row"><button className="main" onClick={() => { setList(shuffle(wrong)); scrollTo(0, 0) }}>Tekrar et</button></div>
      <div className="faq">{wrong.map(d => <details key={d.id}><summary>{d.now} {d.ask}</summary><p><b>{dot(d.options[d.answer])}</b> {d.why}</p><p><b>Diğerleri neden olmaz?</b> {d.others}</p></details>)}</div></>}</>
}

function Overview() {
  const { data } = useStore()
  const track = useTrack(), res = data.drills ?? {}, wrong = drills.filter(d => res[d.id] === false).length
  const flow = groups.flatMap(g => g.ids).map(id => sets.find(s => s.id === id)!)
  const seen = (s: PracticeSet) => idsOf(s.id, track).filter(id => res[id] !== undefined).length
  const next = flow.find(s => s.id !== 'oy' && seen(s) < Math.min(5, idsOf(s.id, track).length)) ?? flow[2]
  return <><h1>Alıştırma</h1><p className="lead">Oturumdan önce dene, yanıl, nedenini oku. Not verilmez, bilmiyorsan cevabı açabilirsin.</p>
    {wrong >= 5 ? <section className="today"><p>Bugünün pratiği</p><h2>Zorlandıklarını tekrar et</h2><p>{wrong} soru birikti. Kısa bir tekrar, yeni soru çözmekten daha çok işe yarar.</p><a href="#alistirma/zor">Tekrara başla</a></section>
      : <section className="today"><p>Bugünün pratiği</p><h2>{next.title}</h2><p>{next.why}</p><a href={`#alistirma/${next.id}`}>Alıştırmayı aç</a></section>}
    <section className="panel"><h2>Oyunlar</h2><p>Bir ülkeyi yönet, müttefik bul, kararını oylamadan geçir. Öğrendiklerinin hepsini tek bir hikâyede kullanırsın.</p><p><a href="#oyun">Komite oyununu aç</a></p><p>Hızlı karar vermeyi seviyorsan üç krizden birini yönet.</p><p><a href="#oyun/kriz">Kriz anını aç</a></p></section>
    {groups.map((g, i) => <section className="stage" key={g.title}><div><h2>{i + 1}. {g.title}</h2><p>{g.about}</p>{g.track && <TrackTabs />}</div>
      <ul className="lessons">{g.ids.map(id => { const s = sets.find(x => x.id === id)!, n = idsOf(id, track).length, k = seen(s); return <li key={id}><a href={`#alistirma/${id}`}>{s.title}</a><p>{s.goal}</p><small className={n && k === n ? 'ok' : ''}>{!n ? 'Her turda yeni sayılar' : k === n ? '✓ Hepsini gördün' : k ? `${n} parçadan ${k} tanesini yaptın` : id === 'konus' ? `${n} konuşma` : id === 'sirala' ? `${n} sıralama` : `${n} soru`}</small></li> })}</ul></section>)}
    {wrong > 0 && wrong < 5 && <p><a href="#alistirma/zor">Zorlandıklarım ({wrong})</a></p>}
    <section className="home"><h2>Ne kadar vaktin var?</h2><div className="plans">{plans.map(p => <div key={p.title}><h3>{p.title}</h3><ul>{p.items.map(([h, t]) => <li key={t}><a href={h}>{t}</a></li>)}</ul></div>)}</div></section></>
}

export function Practice() {
  const id = location.hash.split('/')[1], s = sets.find(x => x.id === id)
  if (id === 'zor') return <Hard />
  if (!s) return <Overview />
  return s.id === 'sirala' ? <Orders s={s} /> : s.id === 'konus' ? <Talks s={s} /> : <Choice s={s} />
}

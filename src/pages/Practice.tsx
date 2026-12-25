import { useState } from 'react'
import { drills, rightAnswer, type Drill } from '../data/drills'
import { trackOf, tracks, type Track } from '../data/lessons'
import { shuffle } from '../lib/logic'
import { useStore } from '../lib/store'
import { Tabs } from '../ui'

export function Practice() {
  const { data, update, conf } = useStore()
  const track = trackOf(data.track, conf?.ruleset), all = drills.filter(d => d.track === track)
  const res = data.drills ?? {}, wrong = all.filter(d => res[d.id] === false), known = all.filter(d => res[d.id] === true).length
  const [run, setRun] = useState<Drill[]>([])
  const [at, setAt] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [missed, setMissed] = useState<Drill[]>([])
  const start = (list: Drill[]) => { setRun(shuffle(list)); setAt(0); setPick(null); setMissed([]); scrollTo(0, 0) }
  const d = run[at]
  const choose = (i: number) => {
    if (pick !== null) return
    setPick(i)
    const ok = i === d.answer
    if (!ok) setMissed([...missed, d])
    update(x => ({ ...x, drills: { ...x.drills, [d.id]: ok } }))
  }
  if (d) return <><h1>Oturum alıştırması</h1><p className="lead">{tracks.find(x => x[0] === track)![1]}, durum {at + 1} / {run.length}</p>
    <div className="drill"><p>{d.now}</p></div>
    <div className="quiz" key={d.id}><h3>{d.ask}</h3>{d.options.map((o, i) => <button key={o} disabled={pick !== null && i !== pick && i !== d.answer} aria-pressed={pick === i} className={pick === null ? '' : i === d.answer ? 'right' : i === pick ? 'wrong' : ''} onClick={() => choose(i)}>{o}</button>)}
      {pick === null && <button className="plain" onClick={() => choose(-1)}>Bilmiyorum, açıkla</button>}
      <p role="status">{pick === null ? '' : pick === d.answer ? `Doğru. ${d.why}` : `Doğrusu: ${rightAnswer(d)} ${d.why}`}</p></div>
    <div className="row">{pick !== null && <button className="main" onClick={() => { setAt(at + 1); setPick(null) }}>{at < run.length - 1 ? 'Sonraki durum' : 'Sonucu gör'}</button>}<button onClick={() => setRun([])}>Alıştırmayı bırak</button></div></>
  if (run.length) return <><h1>Tur bitti</h1>
    <p className="lead">{missed.length ? `${run.length} durumdan ${run.length - missed.length} tanesini bildin. Diğerlerinin açıklaması aşağıda.` : 'Hepsini bildin.'}</p>
    {missed.length > 0 && <dl className="list">{missed.map(m => <div key={m.id}><dt>{m.now} {m.ask}</dt><dd>{rightAnswer(m)} {m.why}</dd></div>)}</dl>}
    <div className="row">{missed.length > 0 && <button className="main" onClick={() => start(missed)}>Bunları tekrar et</button>}<button onClick={() => start(all)}>Baştan çöz</button><button onClick={() => setRun([])}>Alıştırma sayfasına dön</button></div></>
  return <><h1>Oturum alıştırması</h1><p className="lead">Bir durum okursun, ne diyeceğini seçersin. Bilmiyorsan cevabı ve nedenini açıp okuyabilirsin. Not verilmez.</p>
    <h3>Hangi usul?</h3><Tabs<Track> value={track} onChange={v => update(x => ({ ...x, track: v }))} options={tracks} />
    <p>{known || wrong.length ? `${known} durumu biliyorsun.${wrong.length ? ` Tekrar edebileceğin ${wrong.length} durum var.` : ''}` : 'Yanlış yapmaktan çekinme, istediğin kadar tekrar edebilirsin.'}</p>
    <p>Sonuçların bu cihazda kalır. Danışmanın onları yalnızca sen kod gönderirsen görür.</p>
    <div className="row"><button className="main" onClick={() => start(shuffle(all).slice(0, 5))}>5 durumla başla</button><button onClick={() => start(all)}>15 durumun hepsi</button>{wrong.length > 0 && <button onClick={() => start(wrong)}>Bilemediklerimi tekrar et ({wrong.length})</button>}</div>
    <p>Kuralları bilmiyorsan önce <a href="#ogren">usul derslerine</a> bak.</p></>
}

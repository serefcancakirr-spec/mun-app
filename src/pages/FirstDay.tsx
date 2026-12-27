import { speak, specialOf } from '../data/special'
import { findCountry } from '../data/countries'
import { bag, daySteps, hmunDay } from '../data/firstday'
import { trackOf } from '../data/lessons'
import { ticks } from '../lib/plan'
import { useStore } from '../lib/store'

const useTrack = () => { const { data, conf } = useStore(); return trackOf(data.track, conf?.ruleset) }

export function DayFlow() {
  const { conf } = useStore(), track = useTrack(), en = conf ? findCountry(conf.country).en : 'Kenya'
  return <>{specialOf(conf?.committee) && <p>Karakterin varsa plakanda ülke yerine karakterinin adı ya da görevi yazar. Akış büyük ölçüde aynıdır.</p>}<ol className="path flowday">{daySteps.filter(s => !s.track || s.track === track).map((s, i) => <li key={s.t}><details open={i === 0}><summary><b>{i + 1}</b><span>{s.t}<small>{s.when}</small></span></summary>
    <p>{s.what}</p><ul>{s.you.map(x => <li key={x}>{x}</li>)}</ul>{s.say && <dl className="list">{s.say.map(([a, b]) => <div key={a}><dt lang="en">{speak(a, en, !!specialOf(conf?.committee))}</dt><dd>{b}</dd></div>)}</dl>}</details></li>)}</ol></>
}
export const Hours = () => <><p>HMUN 2027’nin ilk günü, 28 Ocak Perşembe:</p><dl className="list hours">{hmunDay.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></>

export function Bag() {
  const { data, conf, setConf, update } = useStore(), track = useTrack(), done = ticks(data, conf)
  const list = bag.filter(g => !g.track || g.track === track), all = list.flatMap(g => g.items.map(x => 'canta-' + x[0])), n = all.filter(x => done.includes(x)).length
  // Çanta tamamlanınca hazırlık listesindeki madde kendiliğinden işaretlenmez, kıyafet de aynı maddededir.
  const flip = (id: string) => { const f = (l: string[]) => (l.includes(id) ? l.filter(x => x !== id) : [...l, id]); if (conf) setConf({ done: f(conf.done) }); else update(d => ({ ...d, ticks: f(d.ticks ?? []) })) }
  return <><p role="status"><b>{n === all.length ? 'Çantan hazır.' : `${n} / ${all.length} hazır.`}</b></p>
    <div className="bag">{list.map(g => <div key={g.title}><h3>{g.title}</h3>{g.items.map(([id, t]) => <label className="check" key={id}><input type="checkbox" checked={done.includes('canta-' + id)} onChange={() => flip('canta-' + id)} />{t}</label>)}</div>)}</div></>
}

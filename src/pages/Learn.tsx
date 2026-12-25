import { useState } from 'react'
import { lessons } from '../data/lessons'
import { useStore } from '../lib/store'

export function Learn() {
  const { data, update } = useStore()
  const [i, setI] = useState(() => Math.max(0, lessons.findIndex(l => !data.learned.includes(l.id))))
  const [pick, setPick] = useState<number | null>(null)
  const l = lessons[i], right = pick === l.answer
  const go = (n: number) => { setI(n); setPick(null); scrollTo(0, 0) }
  const choose = (n: number) => { setPick(n); if (n === l.answer && !data.learned.includes(l.id)) update(d => ({ ...d, learned: [...d.learned, l.id] })) }
  return <><h1>Sıfırdan MUN</h1><p className="lead">Sekiz kısa ders. Sonundaki soruyu doğru cevaplayınca ders tamamlanır.</p>
    <div className="learn">
      <ol className="lessons">{lessons.map((x, n) => <li key={x.id}><button aria-current={n === i ? 'step' : undefined} onClick={() => go(n)}>{x.title}<small>{data.learned.includes(x.id) ? 'Tamam' : 'Bekliyor'}</small></button></li>)}</ol>
      <article><h2>{l.title}</h2>{l.body.map(p => <p key={p}>{p}</p>)}
        <div className="quiz"><h3>{l.question}</h3>{l.options.map((o, n) => <button key={o} className={pick === n ? (right ? 'right' : 'wrong') : ''} aria-pressed={pick === n} onClick={() => choose(n)}>{o}</button>)}
          <p role="status">{pick === null ? '' : right ? `Doğru. ${l.why}` : 'Olmadı. Metne bakıp yeniden dene.'}</p>
          {right && (i < lessons.length - 1 ? <button className="main" onClick={() => go(i + 1)}>Sonraki ders</button> : <a href="#arastir">Araştırmaya geç</a>)}</div>
      </article></div></>
}

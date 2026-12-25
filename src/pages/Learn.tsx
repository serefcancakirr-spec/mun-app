import { useEffect, useRef, useState } from 'react'
import { lessons, type Question } from '../data/lessons'
import { useStore } from '../lib/store'

function Quiz({ n, q, onRight }: { n: number; q: Question; onRight: () => void }) {
  const [pick, setPick] = useState<number | null>(null)
  const right = pick === q.answer
  return <div className="quiz"><h3>{n}. {q.q}</h3>{q.options.map((o, i) => <button key={o} disabled={right && i !== pick} className={pick === i ? (right ? 'right' : 'wrong') : ''} aria-pressed={pick === i} onClick={() => { setPick(i); if (i === q.answer) onRight() }}>{o}</button>)}
    <p role="status">{pick === null ? '' : right ? `Doğru. ${q.why}` : 'Olmadı. Derse bakıp yeniden dene.'}</p></div>
}

export function Learn() {
  const { data, update } = useStore()
  const [i, setI] = useState(() => Math.max(0, lessons.findIndex(l => !data.learned.includes(l.id))))
  const [solved, setSolved] = useState<number[]>([])
  const moved = useRef(false)
  const l = lessons[i], done = data.learned.includes(l.id)
  const go = (n: number) => { setI(n); setSolved([]); moved.current = true }
  useEffect(() => { if (moved.current) document.getElementById('ders')?.scrollIntoView() }, [i])
  const solve = (n: number) => {
    const all = [...new Set([...solved, n])]
    setSolved(all)
    if (all.length === l.questions.length && !done) update(d => ({ ...d, learned: [...d.learned, l.id] }))
  }
  return <><h1>Sıfırdan MUN</h1><p className="lead">Hiç MUN’a katılmadıysan buradan başla. Sekiz ders, her birinin sonunda üç soru var.</p>
    <div className="learn">
      <ol className="lessons">{lessons.map((x, n) => <li key={x.id}><button aria-current={n === i ? 'step' : undefined} onClick={() => go(n)}>{x.title}<small>{data.learned.includes(x.id) ? 'Tamam' : 'Bekliyor'}</small></button></li>)}</ol>
      <article key={l.id} id="ders"><h2>{l.title}</h2><p className="goal">{l.goal}</p>{l.body.map(p => <p key={p}>{p}</p>)}
        <h3>Yeni kelimeler</h3><dl className="list">{l.words.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        <div className="example"><h3>{l.example.title}</h3><ul lang={l.example.en ? 'en' : undefined}>{l.example.lines.map(x => <li key={x}>{x}</li>)}</ul><p>{l.example.note}</p></div>
        <h3>Sık yapılan hata</h3><dl className="list"><div><dt>Böyle yapma</dt><dd>{l.mistake.wrong}</dd></div><div><dt>Böyle yap</dt><dd>{l.mistake.right}</dd></div></dl>
        <h3>Kendini dene</h3><p>{done ? 'Bu dersi tamamladın. Soruları istersen yeniden çözebilirsin.' : `Üç soruyu da doğru cevaplayınca ders tamamlanır. Şu an ${solved.length} / ${l.questions.length}.`}</p>
        {l.questions.map((q, n) => <Quiz key={q.q} n={n + 1} q={q} onRight={() => solve(n)} />)}
        {done && <div className="panel"><h3>Şimdi uygula</h3><p>{l.todo.text}</p><div className="row"><a href={l.todo.href}>{l.todo.link}</a>{i < lessons.length - 1 && <button className="main" onClick={() => go(i + 1)}>Sonraki ders</button>}</div></div>}
      </article></div></>
}

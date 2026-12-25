import { useEffect, useRef, useState } from 'react'
import { lessonsFor, trackOf, tracks, type Lesson, type Question } from '../data/lessons'
import { useStore } from '../lib/store'
import { Tabs } from '../ui'

function Quiz({ n, q, solved, onRight }: { n: number; q: Question; solved: boolean; onRight: () => void }) {
  const [pick, setPick] = useState<number | null>(solved ? q.answer : null)
  const right = pick === q.answer
  return <div className="quiz"><h3>{n}. {q.q}</h3>{q.options.map((o, i) => <button key={o} disabled={right && i !== pick} className={pick === i ? (right ? 'right' : 'wrong') : ''} aria-pressed={pick === i} onClick={() => { setPick(i); if (i === q.answer) onRight() }}>{o}</button>)}
    <p role="status">{pick === null ? '' : right ? `Doğru. ${q.why}` : 'Olmadı. Derse bakıp yeniden dene.'}</p></div>
}

export function Learn() {
  const { data, update, conf } = useStore()
  const track = trackOf(data.track, conf?.ruleset), list = lessonsFor(track)
  const isDone = (l: Lesson) => data.learned.includes(l.id)
  const [id, setId] = useState(() => (list.find(l => l.id === location.hash.split('/')[1]) ?? list.find(l => !isDone(l)) ?? list[0]).id)
  const moved = useRef(false)
  const i = Math.max(0, list.findIndex(l => l.id === id)), l = list[i], done = isDone(l)
  const solvedOf = (x: Lesson) => { const a = data.answers?.[x.id]; return Array.isArray(a) ? a : [] }
  const left = l.questions.map((_, n) => n).filter(n => !solvedOf(l).includes(n))
  const go = (next: string) => { moved.current = true; setId(next) }
  useEffect(() => { if (moved.current) document.getElementById('ders')?.scrollIntoView() }, [id])
  const solve = (n: number) => update(d => {
    const mine = [...new Set([...(Array.isArray(d.answers?.[l.id]) ? d.answers[l.id] : []), n])]
    return { ...d, answers: { ...d.answers, [l.id]: mine }, learned: mine.length === l.questions.length && !d.learned.includes(l.id) ? [...d.learned, l.id] : d.learned }
  })
  const status = (x: Lesson) => isDone(x) ? <small className="ok">✓ Tamamlandı</small> : <small>{solvedOf(x).length ? `${solvedOf(x).length} / ${x.questions.length} soru çözüldü` : ''}</small>
  const group = (items: Lesson[]) => <ol className="lessons">{items.map(x => <li key={x.id}><button aria-current={x.id === l.id ? 'step' : undefined} onClick={() => go(x.id)}>{x.title}{status(x)}</button></li>)}</ol>
  return <><h1>Sıfırdan MUN</h1><p className="lead">Hiç MUN’a katılmadıysan ilk dersten başla. Merak ettiğin derse doğrudan da geçebilirsin.</p>
    <div className="learn">
      <div><h3>Temel dersler</h3>{group(list.filter(x => !x.ruleset))}
        <h3>Usul dersleri</h3><Tabs value={track} onChange={t => { update(d => ({ ...d, track: t })); if (l.ruleset) setId(lessonsFor(t).find(x => x.ruleset)!.id) }} options={tracks} />{group(list.filter(x => x.ruleset))}</div>
      <article key={l.id} id="ders"><h2>{l.title}</h2><p className="goal">{l.goal}</p>{l.body.map(p => <p key={p}>{p}</p>)}
        <h3>Yeni kelimeler</h3><dl className="list">{l.words.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        <div className="example"><h3>{l.example.title}</h3><ul lang={l.example.en ? 'en' : undefined}>{l.example.lines.map(x => <li key={x}>{x}</li>)}</ul><p>{l.example.note}</p></div>
        <h3>Sık yapılan hata</h3><dl className="list"><div><dt>Böyle yapma</dt><dd>{l.mistake.wrong}</dd></div><div><dt>Böyle yap</dt><dd>{l.mistake.right}</dd></div></dl>
        <h3>Kendini dene</h3><p>{done ? 'Bu dersi tamamladın.' : 'Sorular öğrendiğini pekiştirmek için. Yanlış cevapta yeniden deneyebilir ya da soruları atlayabilirsin.'}</p>
        {l.questions.map((q, n) => <Quiz key={q.q} n={n + 1} q={q} solved={solvedOf(l).includes(n)} onRight={() => solve(n)} />)}
        {!done && left.length < l.questions.length && <p><b>Kalan soru: {left.map(n => n + 1).join(' ve ')}</b></p>}
        <div className="panel"><h3>Şimdi uygula</h3><p>{l.todo.text}</p><div className="row"><a href={l.todo.href}>{l.todo.link}</a>{i < list.length - 1 && <button className="main" onClick={() => go(list[i + 1].id)}>Sonraki ders</button>}{i === list.length - 1 && <a href="#alistirma">Oturum alıştırmasına geç</a>}</div></div>
      </article></div></>
}

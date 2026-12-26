import { useState } from 'react'
import { details } from '../data/details'
import { forLesson, handbooks } from '../data/handbook'
import { sets } from '../data/practice'
import { lessons, lessonsFor, trackOf, tracks, type Lesson, type Question } from '../data/lessons'
import { specialLessons } from '../data/specialLessons'
import { specialOf } from '../data/special'
import { fold, readingMinutes } from '../lib/logic'
import { both } from '../i18n'
import { useStore } from '../lib/store'
import type { Data } from '../lib/types'
import { Says } from '../art'
import { Flips, OrderFix, SenateFloor, HouseFloor, ConsensusFloor, Steps, Veto } from '../play'
import { Tabs, Text } from '../ui'

const href = (l: Lesson) => `#ogren/${l.id}`
const solvedOf = (d: Data, l: Lesson) => { const a = d.answers?.[l.id]; return Array.isArray(a) ? a : [] }
const minutes = (l: Lesson) => { const d = details[l.id]; return readingMinutes([l.goal, d.why, ...l.body, ...l.words.flat(), ...l.example.lines, l.example.note, l.mistake.wrong, l.mistake.right, ...d.steps.items, ...(d.phrases ?? []).flat(), ...d.faq.flat(), ...d.recap].join(' ')) }

const stages: { title: string; about: string; ids?: string[] }[] = [
  { title: 'MUN’u tanı', about: 'MUN’da ne yapılır, komiten neye karar verebilir?', ids: ['nedir', 'komite'] },
  { title: 'Konferansa hazırlan', about: 'Kaynak bulmayı, position paper’ı ve ilk konuşmanı öğren.', ids: ['arastirma', 'paper', 'konusma'] },
  { title: 'Karar yaz, destek topla', about: 'Madde yazmayı, ülkeleri ikna etmeyi ve oy hesabını öğren.', ids: ['karar', 'oylama'] },
  { title: 'Oturumda ne olur?', about: 'Bu dersler usule göre değişir. Konferansının usulünü seç.' },
]

function Quiz({ n, q, solved, onRight }: { n: number; q: Question; solved: boolean; onRight: () => void }) {
  const [pick, setPick] = useState<number | null>(solved ? q.answer : null)
  const right = pick === q.answer
  return <div className="quiz"><h3>{n}. {q.q}</h3>{q.options.map((o, i) => <button key={o} disabled={right && i !== pick} className={pick === i ? (right ? 'right' : 'wrong') : ''} aria-pressed={pick === i} onClick={() => { setPick(i); if (i === q.answer) onRight() }}>{o}</button>)}
    <p role="status">{pick === null ? '' : right ? `Doğru. ${q.why}` : 'Olmadı. Derse bakıp yeniden dene.'}</p></div>
}

/** Derslerdeki soru ve kelimelerde arama */
function Ask({ list }: { list: Lesson[] }) {
  const [find, setFind] = useState('')
  const f = fold(find.trim())
  const whole = f ? [...list, ...specialLessons] : list
  const faq = whole.flatMap(l => details[l.id].faq.map(([q, a]) => ({ q, a, l }))), words = whole.flatMap(l => l.words.map(([w, m]) => ({ q: w, a: m, l })))
  const hit = (x: { q: string; a: string }) => fold(both(x.q) + ' ' + both(x.a)).includes(f)
  const found = f ? [...words.filter(hit), ...faq.filter(hit)] : list.map(l => faq.find(x => x.l === l)!)
  return <section className="home"><h2>Aklına takılan ne?</h2><p>Bir kelime yaz ya da sık sorulanlardan birini aç.</p>
    <Text label="Derslerde ara" hint="Örnek: veto, çekimser, heyecan" type="search" value={find} onChange={setFind} />
    <div className="faq" role="status">{found.map(x => <details key={x.l.id + x.q} open={!!f && found.length < 4}><summary>{x.q}</summary><p>{x.a}</p><p><a href={href(x.l)}>“{x.l.title}” dersine git</a></p></details>)}{!found.length && <p>Sonuç yok. Daha kısa bir kelime dene ya da <a href="#anla">diplomatik sözlüğe</a> bak.</p>}</div></section>
}

function Overview() {
  const { data, update, conf } = useStore()
  const track = trackOf(data.track, conf?.ruleset), list = lessonsFor(track)
  const next = list.find(l => !data.learned.includes(l.id)), began = data.learned.length > 0 || Object.keys(data.answers ?? {}).length > 0
  const row = (l: Lesson) => { const n = solvedOf(data, l).length; return <li key={l.id} className={data.learned.includes(l.id) ? 'done' : l === next ? 'next1' : ''}><a href={href(l)}>{l.title}</a><p>{l.goal}</p><small className={data.learned.includes(l.id) ? 'ok' : ''}>{data.learned.includes(l.id) ? '✓ Tamamlandı' : `Yaklaşık ${minutes(l)} dakika${n ? `, ${n} / ${l.questions.length} soru çözüldü` : ''}`}</small></li> }
  const sp = specialOf(conf?.committee), mine = sp && specialLessons.find(l => l.special === sp && !data.learned.includes(l.id))
  return <><h1>Sıfırdan MUN</h1><p className="lead">Hiç MUN’a katılmadıysan ilk dersten başla. Merak ettiğin derse doğrudan da geçebilirsin.</p>
    {mine ? <section className="today"><p>Komiten için</p><h2>{mine.title}</h2><p>{details[mine.id].why}</p><a href={href(mine)}>Dersi aç</a></section>
      : next ? <section className="today"><p>{began ? 'Kaldığın yerden devam et' : 'Buradan başla'}</p><h2>{next.title}</h2><p>{details[next.id].why}</p><a href={href(next)}>Dersi aç</a></section>
      : <section className="today"><h2>Bütün dersleri bitirdin</h2><p>Şimdi oturumda karşına çıkacak durumlarla pratik yap.</p><a href="#alistirma">Pratik yap</a></section>}
    {stages.map((s, i) => <section className="stage" key={s.title}><div><h2>{i + 1}. {s.title}</h2><p>{s.about}</p>{!s.ids && <Tabs value={track} onChange={t => update(d => ({ ...d, track: t }))} options={tracks} />}</div>
      <ul className="lessons">{list.filter(l => s.ids ? s.ids.includes(l.id) : l.ruleset).map(row)}</ul></section>)}
    <section className="stage" id="ozel"><div><h2>Özel komiteler</h2><p>Kriz, meclis, senato, mahkeme ya da WTO gibi bir komitedeysen buradan başla. Değilsen atlayabilirsin. <a href="#komiteler">Komiteni bul</a></p></div><ul className="lessons">{specialLessons.map(row)}</ul></section>
    <Ask list={list} /></>
}

function LessonPage({ l }: { l: Lesson }) {
  const { data, update, conf } = useStore()
  const list = l.special ? specialLessons : lessonsFor(l.ruleset ? trackOf(l.ruleset) : trackOf(data.track, conf?.ruleset)), i = list.indexOf(l), d = details[l.id]
  const done = data.learned.includes(l.id), solved = solvedOf(data, l), prev = list[i - 1], next = list[i + 1]
  const solve = (n: number) => update(x => {
    const mine = [...new Set([...solvedOf(x, l), n])]
    return { ...x, answers: { ...x.answers, [l.id]: mine }, learned: mine.length === l.questions.length && !x.learned.includes(l.id) ? [...x.learned, l.id] : x.learned }
  })
  const tip = (n: number) => d.recap[n] && <Says><p>{d.recap[n]}</p></Says>
  const parts = [
    { name: 'Konu', el: <><p><b>Neden gerekli?</b> {d.why}</p><div className="talks">{l.body.map((p, n) => <section key={p}><h2>{d.heads[n]}</h2><p>{p}</p></section>)}</div>{l.id === 'komite' && <Veto />}{l.id === 'directive' && <OrderFix />}{l.id === 'tasari' && <SenateFloor />}{l.id === 'temsil' && <HouseFloor />}{l.id === 'uzlasi' && <ConsensusFloor />}{tip(0)}</> },
    { name: 'Adımlar', el: <><section><h2>{d.steps.title}</h2><ol className="how">{d.steps.items.map(x => <li key={x}>{x}</li>)}</ol></section>{tip(1)}</> },
    { name: 'Örnek', el: <><section className="example"><h2>{l.example.title}</h2><ul lang={l.example.en ? 'en' : undefined}>{l.example.lines.map(x => <li key={x}>{x}</li>)}</ul><p>{l.example.note}</p></section>
      {l.id === 'oylama' && <a className="invite" href="#sohbet"><b>Sıra sende: bir gruba gir</b><span>Mesajlaşır gibi iki ülkeyi ikna et</span></a>}
      {d.phrases && <section><h2>Hazır kalıplar</h2><p>Köşeli parantezleri kendi bilginle değiştir.</p><dl className="list">{d.phrases.map(([a, b]) => <div key={a}><dt>{a}</dt><dd lang="en">{b}</dd></div>)}</dl></section>}{tip(2)}</> },
    { name: 'Kelimeler', el: <><section><h2>Yeni kelimeler</h2><Flips list={l.words} /></section>
      <section><h2>Sık yapılan hata</h2><div className="dodont"><div><b>Böyle yapma</b><p>{l.mistake.wrong}</p></div><div><b>Böyle yap</b><p>{l.mistake.right}</p></div></div></section>
      <section className="faq"><h2>Sık sorulanlar</h2>{d.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></> },
    { name: 'Dene', el: <><section><h2>Kısaca</h2><ul className="recap">{d.recap.map(x => <li key={x}>{x}</li>)}</ul></section>
      <section id="dene"><h2>Kendini dene</h2><p>İsteğe bağlı. Öğrendiğini pekiştirmek için, not verilmez.</p>
        {l.questions.map((q, n) => <Quiz key={q.q} n={n + 1} q={q} solved={solved.includes(n)} onRight={() => solve(n)} />)}</section></> },
  ]
  return <article className="lesson" id="ders"><p className="up"><a href="#ogren">Bütün dersler</a><span>{`Ders ${i + 1} / ${list.length}. Yaklaşık ${minutes(l)} dakika.`}</span></p><h1>{l.title}</h1><p className="goal">{l.goal}</p>
    <Steps parts={parts} end={<div className="panel"><h2>Şimdi uygula</h2><p>{l.todo.text}</p><p><a href={l.todo.href}>{l.todo.link}</a></p><p><b>Bu konuda pratik yap:</b> {sets.filter(s => s.lessons.includes(l.id)).map((s, n) => <span key={s.id}>{n > 0 && ', '}<a href={`#alistirma/${s.id}`}>{s.title}</a></span>)}</p>{forLesson[l.id] && <p><b>Daha ayrıntılı oku:</b> {forLesson[l.id].map((h, n) => <span key={h}>{n > 0 && ', '}<a href={`#rehber/${h}`}>{handbooks.find(x => x.id === h)!.title}</a></span>)}</p>}
      <div className="row">{done ? <><span className="ok">✓ Bu dersi tamamladın</span><button onClick={() => update(x => ({ ...x, learned: x.learned.filter(y => y !== l.id) }))}>İşareti kaldır</button></> : <button className="main" onClick={() => update(x => ({ ...x, learned: [...x.learned.filter(y => y !== l.id), l.id] }))}>Anladım, tamamlandı say</button>}</div>{l.sources && <p><small><b>Kaynaklar:</b> {l.sources.map(([n, u], i) => <span key={u}>{i > 0 && ', '}<a href={u} target="_blank" rel="noopener noreferrer">{n}</a></span>)}. Konferansının kendi kılavuzu farklıysa o geçerlidir.</small></p>}</div>} />
    <div className="row turn">{prev && <a href={href(prev)}>Önceki: {prev.title}</a>}{next ? <a href={href(next)}>Sonraki: {next.title}</a> : <a href={l.special ? '#alistirma/ozel' : '#alistirma'}>{l.special ? 'Sonraki: özel komite alıştırması' : 'Sonraki: oturum alıştırması'}</a>}</div></article>
}

export function Learn() {
  const l = lessons.find(x => x.id === location.hash.split('/')[1])
  return l ? <LessonPage l={l} /> : <Overview />
}

import { useEffect, useState } from 'react'
import { badgeGroups, badges, earned, newBadges, type Badge, type Group } from '../data/badges'
import { trackOf } from '../data/lessons'
import { dailyTask, dayKey, weekOf } from '../lib/daily'
import { locale, tLines } from '../i18n'
import { useStore } from '../lib/store'
import { Copy } from '../ui'

const icons: Record<Group, string> = {
  ogren: 'M4 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-2H4zM24 5h-7a3 3 0 0 0-3 3v12a3 3 0 0 1 3-2h7z',
  yaz: 'M5 23l2-7L19 4l5 5L12 21zM16 7l5 5',
  pratik: 'M14 3a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM14 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  oyun: 'M7 25V4M7 5h14l-4 5 4 5H7',
  gun: 'M14 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM14 2v3M14 23v3M2 14h3M23 14h3M5.5 5.5l2 2M20.5 20.5l2 2M5.5 22.5l2-2M20.5 7.5l2-2',
}
export const BadgeIcon = ({ g }: { g: Group }) => <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icons[g]} /></svg>
const dayName = (key: string) => new Date(key + 'T12:00').toLocaleDateString(locale(), { weekday: 'short' })
export const useDays = () => { const { data } = useStore(); return Array.isArray(data.days) ? data.days : [] }

/** Hak edilen rozeti kaydeder ve haber verir. Kazanılan rozet geri alınmaz. */
export function BadgeWatch() {
  const { data, update, say } = useStore()
  useEffect(() => {
    const got = newBadges(data)
    if (!got.length) return
    update(d => ({ ...d, badges: [...new Set([...(Array.isArray(d.badges) ? d.badges : []), ...got.map(b => b.id)])] }))
    say(got.length === 1 ? `Yeni rozet: ${got[0].title}` : `${got.length} yeni rozet kazandın: ${got.map(b => b.title).join(', ')}`)
  }, [data])
  return null
}

function Task({ day, onDone }: { day: string; onDone: () => void }) {
  const { data, conf, update } = useStore()
  const [task] = useState(() => dailyTask(day, trackOf(data.track, conf?.ruleset)))
  const [at, setAt] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [right, setRight] = useState(0)
  const q = task.questions[at]
  const choose = (i: number) => {
    if (pick !== null) return
    setPick(i)
    if (i === q.answer) setRight(right + 1)
    if (q.drill) update(d => ({ ...d, drills: { ...d.drills, [q.id]: i === q.answer } }))
  }
  if (!q) return <div className="quiz"><h2>Günün cümlesi</h2><p>{task.phrase.when}:</p><p className="say" lang="en">{task.phrase.en}</p><p>Yüksek sesle iki kez söyle. Köşeli parantez varsa kendi ülkeni ve konunu koy.</p><p>Üç sorudan {right} tanesini bildin.</p><div className="row"><button className="main" onClick={onDone}>Söyledim, görevi bitir</button></div></div>
  return <div className="quiz" key={at}><p>{at + 1} / 4</p><h2 lang={q.id === 'kelime' ? 'en' : undefined}>{q.now}</h2><h3>{q.ask}</h3>
    {q.options.map((o, i) => <button key={o} disabled={pick !== null && i !== pick && i !== q.answer} aria-pressed={pick === i} className={pick === null ? '' : i === q.answer ? 'right' : i === pick ? 'wrong' : ''} onClick={() => choose(i)}>{o}</button>)}
    {pick === null && <button className="plain" onClick={() => choose(-1)}>Bilmiyorum, açıkla</button>}
    <div role="status">{pick !== null && <><p>{pick === q.answer ? 'Doğru.' : <><b>Doğrusu:</b> {q.options[q.answer]}{/[.!?;,]$/.test(q.options[q.answer]) ? '' : '.'}</>} {q.why}</p>{q.others && <p><b>Diğerleri neden olmaz?</b> {q.others}</p>}</>}</div>
    {pick !== null && <div className="row"><button className="main" onClick={() => { setAt(at + 1); setPick(null) }}>{at < task.questions.length - 1 ? 'Sonraki soru' : 'Günün cümlesine geç'}</button></div>}</div>
}

export function Week() {
  const days = useDays(), now = dayKey()
  return <ol className="week">{weekOf(now).map(k => <li key={k} className={(days.includes(k) ? 'on' : '') + (k === now ? ' now' : '')}><span>{dayName(k)}</span><b>{days.includes(k) ? '✓' : k === now ? 'Bugün' : ''}</b><span className="sr">{days.includes(k) ? 'yapıldı' : ''}</span></li>)}</ol>
}

function BadgeCard({ b }: { b: Badge }) {
  const { data } = useStore()
  const on = earned(data).includes(b), have = Math.min(b.need, b.have(data))
  return <li className={on ? 'on' : ''}><BadgeIcon g={b.group} /><div><h3>{b.title}</h3><p>{b.how}</p>{on ? <small className="ok">✓ Kazandın</small> : <>{b.need > 1 && <><progress max={b.need} value={have} aria-label={`${b.title} ilerlemesi`} /><small>{have} / {b.need}</small></>}<a href={b.href}>{b.href === '#gorev' ? 'Bugünün görevine git' : 'Bu rozete git'}</a></>}</div></li>
}

export function Daily() {
  const { data, update } = useStore()
  const [day, setDay] = useState(dayKey)
  const [again, setAgain] = useState(false)
  const days = useDays(), done = days.includes(day) && !again, got = earned(data)
  // Sayfa gece açık kalırsa yeni günün görevine geç.
  useEffect(() => { const f = () => { if (!document.hidden && dayKey() !== day) { setDay(dayKey()); setAgain(false) } }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f) }, [day])
  const finish = () => { update(d => ({ ...d, days: [...new Set([...(Array.isArray(d.days) ? d.days : []), day])] })); setAgain(false); scrollTo(0, 0) }
  const near = badges.filter(b => !got.includes(b) && b.have(data) > 0).sort((a, b) => b.have(data) / b.need - a.have(data) / a.need)[0]
  return <><h1>Günün görevi</h1><p className="lead">Her gün üç kısa soru ve bir cümle. İki üç dakika sürer. Gün kaçırırsan hiçbir şey kaybetmezsin.</p>
    <Week />
    {done ? <section className="today"><h2>Bugünkü görev tamam</h2><p>Toplam {days.length} gün görev yaptın. Yarın yeni sorular gelecek.</p>{near ? <p>En yakın rozetin: <b>{near.title}</b>. {near.how}</p> : null}<a href={near && near.href !== '#gorev' ? near.href : '#alistirma'}>{near && near.href !== '#gorev' ? 'Rozete doğru ilerle' : 'Biraz daha pratik yap'}</a></section> : <Task key={day + again} day={day} onDone={finish} />}
    {done && <div className="row"><button onClick={() => setAgain(true)}>Bugünün sorularına yeniden bak</button></div>}
    <section className="home" id="rozetler"><h2>Rozetlerin: {got.length} / {badges.length}</h2><p>Yanlış cevap rozet kaybettirmez, denemek yeter. Yalnızca “Usta diplomat” ve “Soğukkanlı” rozetleri oyunda iyi bir sonuç ister.</p>
      {badgeGroups.map(([g, t]) => <div key={g}><h3 className="bg">{t}</h3><ul className="badges">{badges.filter(b => b.group === g).map(b => <BadgeCard key={b.id} b={b} />)}</ul></div>)}
      {got.length > 0 && <div className="row"><Copy text={tLines(`MUN çantası’nda ${badges.length} rozetten ${got.length} tanesini kazandım: ${got.map(b => b.title).join(', ')}.`)}>Rozetlerimi paylaş</Copy></div>}</section></>
}

/** Panel’deki kısa özet */
export function DailyCard() {
  const { data } = useStore()
  const days = useDays(), done = days.includes(dayKey()), got = earned(data)
  return <section className="home"><h2>Günün görevi</h2><p>{done ? 'Bugünkü görevi bitirdin. Yarın yeni sorular gelecek.' : 'Üç soru ve bir cümle. İki üç dakika yeter.'} {got.length > 0 && `${got.length} rozetin var.`}</p><Week /><p><a href="#gorev">{done ? 'Rozetlerine bak' : 'Bugünün görevini yap'}</a></p></section>
}

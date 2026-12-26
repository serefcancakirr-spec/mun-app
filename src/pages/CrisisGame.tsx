import { useEffect, useRef, useState } from 'react'
import { crises, crisisEndings, crisisWords, meters, type Crisis, type Directive, type Effect } from '../data/crisis'
import { crisisEnding, decide, directiveText, drift, eventFor, finished, order, startPlay, type Play } from '../lib/crisis'
import { clock, shuffle } from '../lib/logic'
import { tLines } from '../i18n'
import { useStore } from '../lib/store'
import { Copy, Tabs } from '../ui'

type Pace = 'normal' | 'rahat' | 'suresiz'
const paces: [Pace, string][] = [['normal', '45 saniye'], ['rahat', '90 saniye'], ['suresiz', 'Süresiz']]
const limit: Record<Pace, number> = { normal: 45, rahat: 90, suresiz: 0 }
const effectText = (e: Effect) => meters.map(([, name], i) => `${name} ${e[i] > 0 ? '+' : ''}${e[i]}`).filter((_, i) => e[i] !== 0).join(', ')

/** Karar süresi. Sekme arkadayken durur. */
function Countdown({ seconds, onTick, onEnd }: { seconds: number; onTick: () => void; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds || 0)
  const end = useRef(onEnd), tick = useRef(onTick)
  end.current = onEnd; tick.current = onTick
  useEffect(() => { const t = setInterval(() => { if (document.hidden) return; tick.current(); if (seconds) setLeft(l => l - 1) }, 1000); return () => clearInterval(t) }, [seconds])
  useEffect(() => { if (seconds && left <= 0) end.current() }, [left, seconds])
  if (!seconds) return null
  return <div className={'count' + (left <= 10 ? ' low' : '')}><b role="timer">{clock(Math.max(0, left))}</b><progress max={seconds} value={Math.max(0, left)} aria-label="Kalan süre" /><span role="status">{left === 10 ? 'Son 10 saniye' : ''}</span></div>
}

function Levels({ p }: { p: Play }) {
  return <div className="levels">{meters.map(([m, name]) => <div key={m} className={p.levels[m] < 25 ? 'bad' : ''}><span>{name}</span><meter min={0} max={100} low={25} high={45} optimum={100} value={p.levels[m]} aria-label={name} /><b>{p.levels[m]}</b></div>)}</div>
}

function Compose({ d, onSend }: { d: Directive; onSend: (picks: number[]) => void }) {
  const [picks, setPicks] = useState<(number | null)[]>([null, null, null])
  const [orders] = useState(() => d.parts.map(x => shuffle(x.options.map((_, i) => i))))
  const full = picks.every(x => x !== null)
  return <>{d.parts.map((x, i) => <fieldset key={x.title}><legend>{x.title}</legend>{orders[i].map(n => <label className="check" key={n}><input type="radio" name={x.title} checked={picks[i] === n} onChange={() => setPicks(picks.map((y, j) => (j === i ? n : y)))} />{x.options[n].text}</label>)}</fieldset>)}
    {full && <><h3>Directive</h3><p lang="en"><b>{directiveText(d, picks as number[])}</b></p></>}
    <div className="row"><button className="main" disabled={!full} onClick={() => onSend(picks as number[])}>Directive’i gönder</button></div></>
}

function Step({ c, p, pace, onDone }: { c: Crisis; p: Play; pace: Pace; onDone: (p: Play) => void }) {
  const s = c.steps[p.at], spent = useRef(0), sent = useRef(false)
  const isOrder = 'directive' in s, e = isOrder ? null : eventFor(s.events, p.flags)
  const [mix] = useState(() => shuffle([0, 1, 2]))
  const done = (x: Play) => { if (sent.current) return; sent.current = true; onDone(x) }
  return <><Countdown seconds={limit[pace] * (isOrder ? 2 : 1)} onTick={() => { spent.current++ }} onEnd={() => done(isOrder ? order(p, s.directive, null, spent.current) : decide(p, e!, null, spent.current))} />
    <div className="drill"><h2>{isOrder ? 'Directive zamanı' : e!.from}</h2><p>{isOrder ? s.directive.news : e!.news}</p></div>
    <div className="quiz">{isOrder ? <Compose d={s.directive} onSend={x => done(order(p, s.directive, x, spent.current))} />
      : <><h3>{e!.ask}</h3>{mix.map(i => <button key={i} lang={e!.options[i].en ? 'en' : undefined} onClick={() => done(decide(p, e!, e!.options[i], spent.current))}>{e!.options[i].text}</button>)}</>}</div></>
}

function Report({ c, p, pace, again, exit }: { c: Crisis; p: Play; pace: Pace; again: () => void; exit: () => void }) {
  const e = crisisEndings[crisisEnding(p)], avg = Math.round(p.log.reduce((n, l) => n + l.seconds, 0) / p.log.length)
  const sum = (x: Effect) => x[0] + x[1] + x[2], ranked = [...p.log].sort((a, b) => sum(b.eff) - sum(a.eff)), low = meters.reduce((a, b) => (p.levels[b[0]] < p.levels[a[0]] ? b : a))
  return <><section className="today"><p>{c.title}</p><h1 className="end">{e.title}</h1><p>{e.text}</p></section>
    <section className="home"><h2>Son durum</h2><Levels p={p} />{pace !== 'suresiz' && <p>Kararlarını ortalama {avg} saniyede verdin.</p>}</section>
    <section className="home cols"><div><h3>En güçlü kararın</h3><p><b lang={ranked[0].en ? 'en' : undefined}>{ranked[0].choice}</b></p><p>{ranked[0].after}</p></div>
      <div><h3>Yeniden düşünebileceğin karar</h3><p><b lang={ranked.at(-1)!.en ? 'en' : undefined}>{ranked.at(-1)!.choice}</b></p><p>{ranked.at(-1)!.after}</p></div></section>
    <p>En çok yıpranan alan: <b>{low[1]}</b>. Bir sonraki denemede bu alanı koruyan seçenekleri ara.</p>
    <section className="home"><h2>Krizin günlüğü</h2><ol className="how">{p.log.map((l, i) => <li key={i}><b>{l.from}:</b> <span lang={l.en ? 'en' : undefined}>{l.choice}</span><small>{l.after} {effectText(l.eff)}.</small></li>)}</ol></section>
    <section className="home"><h2>Sınıfta konuşun</h2><ul>{c.talk.map(x => <li key={x}>{x}</li>)}</ul></section>
    <div className="row"><button className="main" onClick={again}>Aynı krizi yeniden dene</button><button onClick={exit}>Başka kriz seç</button><Copy text={tLines(`Kriz anı: “${c.title}” krizini “${e.title}” sonuyla bitirdim. ${meters.map(([m, n]) => `${n} ${p.levels[m]}`).join(', ')}. Sen ne yapardın?`)}>Sonucu arkadaşına gönder</Copy></div></>
}

function Run({ c, pace, again, exit }: { c: Crisis; pace: Pace; again: () => void; exit: () => void }) {
  const { update } = useStore()
  const [p, setP] = useState(startPlay)
  const [step, setStep] = useState<'giris' | 'olay' | 'sonuc' | 'rapor'>('giris')
  const last = p.log.at(-1), show = (s: typeof step) => { setStep(s); scrollTo(0, 0) }
  const onDone = (x: Play) => { setP(x); show('sonuc') }
  const report = () => { const end = crisisEnding(p); update(d => ({ ...d, crises: { ...d.crises, [c.id]: [...new Set([...(Array.isArray(d.crises?.[c.id]) ? d.crises[c.id] : []), end])] } })); show('rapor') }
  if (step === 'rapor') return <Report c={c} p={p} pace={pace} again={again} exit={exit} />
  return <><h1>{c.title}</h1><p className="lead">{c.place}{step !== 'giris' && `, gelişme ${Math.min(step === 'sonuc' ? p.at : p.at + 1, c.steps.length)} / ${c.steps.length}`}</p><Levels p={p} />
    {step === 'giris' ? <><div className="drill"><p>{c.intro}</p></div><p>Üç alanı ayakta tut. Biri sıfıra inerse kurul dağılır. Kriz sürdüğü için halkın güvenliği ve ülkeler arası güven her gelişmede kendiliğinden {-drift[0]} puan düşer.{pace !== 'suresiz' && ' Süre, haber ekrana gelince başlar. Sonuçları okurken durur.'}</p><div className="row"><button className="main" onClick={() => show('olay')}>Oturumu başlat</button></div></>
      : step === 'olay' ? <Step key={p.at} c={c} p={p} pace={pace} onDone={onDone} />
        : <><div className="drill"><p>{last!.after}</p></div><p><b>Etkisi:</b> {effectText(last!.eff)}.</p><div className="row"><button className="main" onClick={() => finished(c, p) ? report() : show('olay')}>{finished(c, p) ? 'Raporu gör' : 'Sıradaki gelişme'}</button></div></>}
    <div className="row"><button onClick={exit}>Krizi bırak</button></div></>
}

export function CrisisGame() {
  const { data } = useStore()
  const [pace, setPace] = useState<Pace>('rahat')
  const [play, setPlay] = useState<{ c: Crisis; n: number } | null>(null)
  const open = (c: Crisis | null) => { setPlay(c && { c, n: (play?.n ?? 0) + 1 }); scrollTo(0, 0) }
  if (play) return <Run key={play.n} c={play.c} pace={pace} again={() => open(play.c)} exit={() => open(null)} />
  const seen = (id: string) => { const x = data.crises?.[id]; return Array.isArray(x) ? x.filter(e => e in crisisEndings) : [] }
  return <><p><a href="#oyun">Komite oyunu</a></p><h1>Kriz anı</h1><p className="lead">Haberler geliyor, saat işliyor. Kurulu yönet ve krizi bitir. Her kriz sekiz gelişmeden oluşur.</p>
    <section className="home"><h2>Karar süren</h2><p>İlk denemende 90 saniye rahat olur. Directive yazarken süre iki katına çıkar.</p><Tabs<Pace> value={pace} onChange={setPace} options={paces} /></section>
    <section className="home"><h2>Krizini seç</h2><div className="roles">{crises.map(c => <div className="panel" key={c.id}><h3>{c.title}</h3><p>{c.intro}</p>{seen(c.id).length > 0 && <p className="ok">✓ {seen(c.id).map(e => crisisEndings[e].title).join(', ')}</p>}<div className="row"><button className="main" onClick={() => open(c)}>{c.title}: başla</button></div></div>)}</div></section>
    <section className="home cols"><div><h2>Nasıl düşünmeli?</h2><ol className="how"><li>Önce insan hayatını koruyan seçeneğe bak.</li><li>Kanıt yoksa kimseyi suçlama.</li><li>Kaynağın sınırlı. Her karara en pahalı çözümü seçersen sona para kalmaz.</li><li>Kararını yaz: kim, ne, nasıl ve ne zamana kadar?</li></ol></div>
      <div><h2>Kriz komitesinin kelimeleri</h2><dl className="list">{crisisWords.map(([a, b]) => <div key={a}><dt lang="en">{a}</dt><dd>{b}</dd></div>)}</dl></div></section>
    <p><small>Yerler, ülkeler ve olaylar hayalîdir. Kriz komitelerinin kuralları konferansa göre değişir. Puanlar oyun içindir, gerçek bir krizin tek doğru cevabı yoktur.</small></p></>
}

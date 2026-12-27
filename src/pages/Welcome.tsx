import { useEffect, useRef, useState, type ReactNode } from 'react'
import { findCountry } from '../data/countries'
import { defaultRuleset, rulesetOptions, type RulesetId } from '../data/rules'
import { dayKey } from '../lib/daily'
import { daysUntil, formatDate } from '../lib/logic'
import { inviteIn, readInvite } from '../lib/invite'
import { planDate, planEnd } from '../lib/plan'
import { useStore } from '../lib/store'
import type { Data, Intro } from '../lib/types'
import { Bag, plateOf, Says } from '../art'
import { isNative } from '../lib/native'
import { Select, Text } from '../ui'
import { Everyday } from './Everyday'
import { blankConference, WhoFields, withConference } from './Home'
import { LiveAsk } from './Planner'

/** Uygulamayı daha önce hiç kullanmamış mı? */
export const isNew = (d: Data) => !d.intro && !d.conferences.length && !d.learned.length && !d.team.length && !d.chair.seats.length && !d.days?.length && !d.read?.length && !d.drills && !d.answers && !d.game && !d.crises

/** Bağlantı tarayıcıda açılıyorsa ya da mesaj kopyalandıysa davet buradan da kullanılır. */
function InviteBox() {
  const [text, setText] = useState(''), hash = inviteIn(text)
  return <details><summary>Danışmanın bağlantı mı gönderdi?</summary><Text label="Bağlantıyı ya da mesajı yapıştır" value={text} onChange={setText} />
    {text.trim() && !hash && <p className="warn">Burada davet bağlantısı bulamadım. Mesajın tamamını kopyalayıp yeniden dene.</p>}
    <div className="row"><button className="main" disabled={!hash} onClick={() => { location.hash = hash! }}>Konferansa katıl</button></div>
    {isNative() && <p>Daha önce siteyi kullandıysan oradan yedek alıp <a href="#daha">burada yükleyebilirsin</a>.</p>}</details>
}

/** Üç kısa soru. Cevaplar ilk sayfadaki planı kurar. Davet bağlantısıyla gelene tarih sorulmaz, konferans başladıysa yalnızca ülkesi sorulur. */
export function Welcome() {
  const { data, conf: active, update } = useStore()
  const [inv] = useState(() => readInvite(location.hash))
  // Davet, öğrencinin başka konferansına dokunmaz. Aynı bağlantıyı yeniden açarsa eski kaydını görür.
  const conf = inv ? data.conferences.find(k => k.start === inv.start && k.end === inv.end) : active
  const steps = !inv ? [0, 1, 2] : data.intro || (daysUntil(inv.start) ?? 0) <= 0 ? [2] : [0, 2]
  const [step, setStep] = useState(steps[0]), at = steps.indexOf(step), next = () => setStep(steps[at + 1]), [level, setLevel] = useState<Intro['level']>(data.intro?.level ?? 'new')
  const [date, setDate] = useState(inv?.start ?? planDate(data, conf)), [end, setEnd] = useState(inv?.end ?? planEnd(data, conf)), [live, setLive] = useState(false)
  const [c, setC] = useState(() => conf ?? { ...blankConference(), ...(inv && { name: inv.name, ruleset: inv.ruleset }) })
  const head = useRef<HTMLHeadingElement>(null), left = daysUntil(date), began = left !== null && left <= 0
  useEffect(() => { if (at > 0) head.current?.focus() }, [at])
  const finish = (d: string, e: string, l = level, country = false) => {
    update(x => {
      const next = { ...x, intro: { level: l, date: d, end: e, ...(inv && { name: inv.name, ruleset: inv.ruleset }) } }
      const dates = { start: d, end: e }
      if (conf) return { ...next, active: conf.id, conferences: x.conferences.map(k => (k.id !== conf.id ? k : { ...k, ...dates, ...(country && { country: findCountry(c.country).tr, topic: c.topic, keywords: c.keywords, committee: c.committee, role: c.role, ruleset: c.ruleset }) })) }
      return country ? withConference(next, { ...c, start: d, end: e }) : next
    })
    location.hash = '#panel'; scrollTo(0, 0)
  }
  const Step = ({ title, children }: { title: string; children: ReactNode }) => <>{inv && <p className="stepno">{[inv.name, inv.start === inv.end ? formatDate(inv.start) : `${formatDate(inv.start)} – ${formatDate(inv.end)}`].filter(Boolean).join(', ')}</p>}{steps.length > 1 && <p className="stepno">{`Soru ${at + 1} / ${steps.length}`}</p>}<h1 ref={head} tabIndex={-1}>{title}</h1>{children}</>
  return <section className="welcome">
    {step === 0 && <>{Step({ title: 'Daha önce MUN’a katıldın mı?', children: <>
      <Says><p>Hoş geldin. Birkaç kısa sorudan sonra sana günlere bölünmüş bir hazırlık planı çıkar.</p></Says>
      <div className="picks">
        <button onClick={() => { setLevel('new'); next() }}><b>Hayır, ilk kez katılacağım</b><small>En baştan başlarız. Hiçbir şey bilmen gerekmiyor.</small></button>
        <button onClick={() => { setLevel('some'); next() }}><b>Evet, katıldım</b><small>Temel dersleri atlar, doğrudan konuna geçeriz.</small></button>
      </div>{!inv && <InviteBox />}</> })}</>}
    {step === 1 && live && <>{Step({ title: 'Konferans sürüyor mu?', children: <><p className="lead">Tamam, kaldığınız yerden başlarız. Uzun hazırlık planı yerine bugün işine yarayacak sayfalar açılır.</p>
      <LiveAsk start={date} end={end} label="Devam et" onSave={(s, x) => { setDate(s); setEnd(x); next() }} /></> })}</>}
    {step === 1 && !live && <form onSubmit={e => { e.preventDefault(); if (date !== planDate(data, conf)) setEnd(''); next() }}>{Step({ title: 'Konferansın ne zaman?', children: <>
      <div className="picks"><button type="button" onClick={() => setLive(true)}><b>Konferans başladı, şu an oradayım</b><small>Kaçıncı günde olursan ol, oradan başlarız.</small></button></div>
      <p><a href="#munlar">Konferansını yaklaşan MUN’lar listesinden seç</a></p>
      <p className="lead">Planı kalan güne göre kurarız. Az gün varsa yalnızca en gerekli adımlar kalır.</p>
      <Text label="Konferansın ilk günü" type="date" min={dayKey()} value={date} onChange={setDate} />
      <div className="row"><button className="main" disabled={left === null || left < 0}>Devam et</button><button type="button" onClick={() => { setDate(''); setEnd(''); next() }}>Henüz belli değil</button></div></> })}</form>}
    {step === 2 && <form onSubmit={e => { e.preventDefault(); finish(date, end, level, true) }}>{Step({ title: 'Kimi temsil ediyorsun?', children: <>
      <div className="plate"><Bag look={3} sign={c.country.trim() ? plateOf(c.country) : '?'} /><p>Çoğu komitede bir ülkeyi, kriz komitesinde ise bir kişiyi canlandırırsın. Sana hangisi verildi?</p></div>
      <div className="grid2"><WhoFields c={c} set={p => setC({ ...c, ...p })} />
        <Select label="Kurallar (bilmiyorsan böyle bırak)" value={c.ruleset ?? defaultRuleset} onChange={v => setC({ ...c, ruleset: v as RulesetId })} options={rulesetOptions} /></div>
      <div className="row"><button className="main">{began ? 'Başla' : 'Planımı göster'}</button>{!(inv && data.conferences.length) && <button type="button" onClick={() => finish(date, end)}>{began ? 'Şimdilik geç' : 'Daha belli değil, planı göster'}</button>}</div></> })}</form>}
    <div className="row">{(at > 0 || live) && <button className="plain" onClick={() => { if (step === 1 && live) setLive(false); else setStep(steps[at - 1]) }}>Geri</button>}
      {!inv && <button className="plain" onClick={() => finish(planDate(data, conf), planEnd(data, conf), data.intro?.level ?? 'new')}>Soruları geç</button>}</div>
    <Everyday stay />
  </section>
}

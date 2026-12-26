import { useEffect, useRef, useState, type ReactNode } from 'react'
import { committees } from '../data/committees'
import { findCountry } from '../data/countries'
import { defaultRuleset, rulesetOptions, type RulesetId } from '../data/rules'
import { topics } from '../data/topics'
import { dayKey } from '../lib/daily'
import { daysUntil } from '../lib/logic'
import { planDate } from '../lib/plan'
import { useStore } from '../lib/store'
import type { Data, Intro } from '../lib/types'
import { Select, Text } from '../ui'
import { blankConference, CountryField, withConference } from './Home'

/** Uygulamayı daha önce hiç kullanmamış mı? */
export const isNew = (d: Data) => !d.intro && !d.conferences.length && !d.learned.length && !d.team.length && !d.chair.seats.length && !d.days?.length && !d.read?.length && !d.drills && !d.answers && !d.game && !d.crises

/** Üç kısa soru. Cevaplar ilk sayfadaki planı kurar. */
export function Welcome() {
  const { data, conf, update } = useStore()
  const [step, setStep] = useState(0), [level, setLevel] = useState<Intro['level']>(data.intro?.level ?? 'new')
  const [date, setDate] = useState(planDate(data, conf)), [c, setC] = useState(() => conf ?? blankConference())
  const head = useRef<HTMLHeadingElement>(null), topic = topics.findIndex(t => t.tr === c.topic), left = daysUntil(date)
  useEffect(() => { if (step) head.current?.focus() }, [step])
  const finish = (d: string, l = level, country = false) => {
    update(x => {
      const next = { ...x, intro: { level: l, date: d } }
      const dates = d === conf?.start ? {} : { start: d, end: '' }
      if (conf) return { ...next, conferences: x.conferences.map(k => (k.id !== conf.id ? k : { ...k, ...dates, ...(country && { country: findCountry(c.country).tr, topic: c.topic, keywords: c.keywords, committee: c.committee, ruleset: c.ruleset }) })) }
      return country ? withConference(next, { ...c, start: d }) : next
    })
    location.hash = '#panel'; scrollTo(0, 0)
  }
  const Step = ({ title, children }: { title: string; children: ReactNode }) => <><p className="stepno">{`Soru ${step + 1} / 3`}</p><h1 ref={head} tabIndex={-1}>{title}</h1>{children}</>
  return <section className="welcome">
    {step === 0 && <>{Step({ title: 'Daha önce MUN’a katıldın mı?', children: <>
      <p className="lead">Hoş geldin. Üç kısa sorudan sonra sana günlere bölünmüş bir hazırlık planı çıkar.</p>
      <div className="picks">
        <button onClick={() => { setLevel('new'); setStep(1) }}><b>Hayır, ilk kez katılacağım</b><small>En baştan başlarız. Hiçbir şey bilmen gerekmiyor.</small></button>
        <button onClick={() => { setLevel('some'); setStep(1) }}><b>Evet, katıldım</b><small>Temel dersleri atlar, doğrudan konuna geçeriz.</small></button>
      </div></> })}</>}
    {step === 1 && <form onSubmit={e => { e.preventDefault(); setStep(2) }}>{Step({ title: 'Konferansın ne zaman?', children: <>
      <p className="lead">Planı kalan güne göre kurarız. Az gün varsa yalnızca en gerekli adımlar kalır.</p>
      <Text label="Konferansın ilk günü" type="date" min={dayKey()} value={date} onChange={setDate} />
      <div className="row"><button className="main" disabled={left === null || left < 0}>Devam et</button><button type="button" onClick={() => { setDate(''); setStep(2) }}>Henüz belli değil</button></div></> })}</form>}
    {step === 2 && <form onSubmit={e => { e.preventDefault(); finish(date, level, true) }}>{Step({ title: 'Ülken belli mi?', children: <>
      <p className="lead">Ülkeni ve konunu yazarsan aramalar ve yazma sayfaları sana göre hazırlanır.</p>
      <div className="grid2"><CountryField value={c.country} onChange={country => setC({ ...c, country })} />
        <Select label="Konu" value={String(topic)} onChange={v => { const t = topics[+v]; setC({ ...c, topic: t?.tr ?? '', keywords: t?.keywords[0] ?? '' }) }} options={[...topics.map((t, i) => [String(i), t.tr] as [string, string]), ['-1', 'Başka bir konu']]} />
        {topic < 0 && <><Text label="Konunun adı" value={c.topic} onChange={t => setC({ ...c, topic: t })} /><Text label="İngilizce arama kelimeleri" value={c.keywords} onChange={keywords => setC({ ...c, keywords })} /></>}
        <Select label="Komite" value={c.committee} onChange={committee => setC({ ...c, committee })} options={committees.map(x => [x.id, x.name])} />
        <Select label="Kurallar (bilmiyorsan böyle bırak)" value={c.ruleset ?? defaultRuleset} onChange={v => setC({ ...c, ruleset: v as RulesetId })} options={rulesetOptions} /></div>
      <div className="row"><button className="main">Planımı göster</button><button type="button" onClick={() => finish(date)}>Daha belli değil, planı göster</button></div></> })}</form>}
    <div className="row">{step > 0 && <button className="plain" onClick={() => setStep(step - 1)}>Geri</button>}
      <button className="plain" onClick={() => finish(planDate(data, conf), data.intro?.level ?? 'new')}>Soruları geç</button></div>
  </section>
}

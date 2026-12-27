import { useEffect, useState, type ReactNode } from 'react'
import { Bag, Hall, Icon, Road } from '../art'
import { Bites, Rings } from '../play'
import { catchUp, lateLines } from '../data/catchup'
import { specialCatch, specialOf, speak } from '../data/special'
import { findCountry } from '../data/countries'
import { topicHref } from '../data/depth'
import { trackOf } from '../data/lessons'
import { locale } from '../i18n'
import { dayKey } from '../lib/daily'
import { daysUntil, formatDate } from '../lib/logic'
import { planDate, planEnd, type Group, type Plan, type Task } from '../lib/plan'
import { useStore } from '../lib/store'
import { learningPath } from '../lib/path'
import { Select, Text } from '../ui'
import { Everyday } from './Everyday'
import { Finder } from './Search'

const after = (n: number) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n) }
function groupName(g: Group) {
  if (g.from === g.to) return g.from === 1 ? 'Yarın' : after(g.from).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })
  return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long' }).formatRange(after(g.from), after(g.to))
}

/** Tarihi yazılan yere kaydeder: çalışma varsa ona, yoksa karşılama cevabına. */
function useDate() {
  const { data, conf, setConf, update } = useStore()
  return [planDate(data, conf), (start: string, end = '') => (conf ? setConf({ start, end }) : update(d => ({ ...d, intro: { ...d.intro, level: d.intro?.level ?? 'new', date: start, end } })))] as const
}
/** Konferans başladıktan sonra gelenler için. Tarih yerine kolay cevaplanan iki soru sorar. */
export function LiveAsk({ start, end, label, onSave }: { start: string; end: string; label: string; onSave: (start: string, end: string) => void }) {
  const left = daysUntil(start), rest = daysUntil(end), was = left !== null && left <= 0 && left > -7
  const [day, setDay] = useState(String(was ? 1 - left : 2)), [last, setLast] = useState(String(was && rest !== null && rest >= 0 && rest < 7 ? rest : 1))
  return <form className="panel ask" onSubmit={e => { e.preventDefault(); onSave(dayKey(after(1 - +day)), dayKey(after(+last))) }}>
    <div className="grid2"><Select label="Bugün konferansın kaçıncı günü?" value={day} onChange={setDay} options={[1, 2, 3, 4, 5, 6, 7].map(n => [String(n), `${n}. gün`])} />
      <Select label="Son gün ne zaman?" value={last} onChange={setLast} options={[...(+day > 1 ? [['-1', 'Dün bitti'] as [string, string]] : []), ['0', 'Bugün'], ['1', 'Yarın'], ...[2, 3, 4, 5, 6].map((n): [string, string] => [String(n), `${n} gün sonra`])]} /></div>
    <button className="main">{label}</button></form>
}
export function DateAsk({ label = 'Tarihi kaydet' }: { label?: string }) {
  const [saved, save] = useDate(), [date, setDate] = useState(saved)
  return <><form className="panel ask" onSubmit={e => { e.preventDefault(); if (date) save(date) }}><Text label="Konferansın ne zaman?" hint="Yazarsan yapılacakları kalan günlere böleriz." type="date" min={dayKey()} value={date} onChange={setDate} /><button className="main" disabled={!date || date < dayKey()}>{label}</button></form>
    <details><summary>Konferans başladı, şu an oradayım</summary><LiveAsk start={saved} end="" label="Bugünün sayfasını aç" onSave={save} /></details></>
}

/** İlk sayfanın üstü: yol ve sıradaki adım. Bir durağa dokununca o durağın adımları açılır. */
export function Journey({ title, children }: { title: string; children: ReactNode }) {
  const { data, conf } = useStore(), [open, setOpen] = useState('')
  const path = learningPath(data, conf), at = path.findIndex(s => s.items.some(i => !i.done)), s = path.find(x => x.id === open), days = data.days?.length ?? 0
  return <section className="today journey"><div className="sky"><div className="when">{conf?.name && <p translate="no">{conf.name}</p>}<h1>{title}</h1></div>{days > 0 && <a className="pill" href="#gorev"><Icon n="gorev" /><span>{`${days} gün`}</span></a>}
      <Road stops={path.map(x => ({ id: x.id, title: x.title, done: x.items.every(i => i.done) }))} at={at < 0 ? path.length : at} open={open} onOpen={id => setOpen(open === id ? '' : id)} /></div>
    <div className="sheet" role="status">{s ? <><h2>{s.title}</h2><p>{s.learn}</p><p><b>Neden gerekli?</b> {s.why}</p><ul className="todo">{s.items.map(x => <li key={x.key} className={x.done ? 'done' : ''}><i aria-hidden="true">{x.done ? '✓' : ''}</i><div><a className="plainlink" href={x.href}>{x.title}</a>{x.done && <small className="ok">Yapıldı</small>}</div></li>)}</ul><button onClick={() => setOpen('')}>Bugünün adımına dön</button></> : children}</div></section>
}

/** Konferans sürerken ilk sayfa. İkinci günden sonra, geç katılanın yetişmesine yardım eder. */
function During({ p }: { p: Plan }) {
  const { data, conf } = useStore(), [start, save] = useDate()
  const day = 1 - p.left, last = p.end === 0 && day > 1, track = trackOf(data.track, conf?.ruleset ?? data.intro?.ruleset), en = conf ? findCountry(conf.country).en : 'Kenya', sp = specialOf(conf?.committee)
  const days = <LiveAsk key={start + p.end} start={start} end={planEnd(data, conf)} label="Kaydet" onSave={save} />
  return <><section className="today live"><Hall /><div className="sheet"><h1>{last ? 'Konferansın son günü' : day > 1 ? `Konferansın ${day}. günü` : 'Konferans günü'}</h1><h2>{day > 1 ? 'Geç kalmadın' : 'Bugün sıra sende'}</h2><p>Salonda oturum modunu aç. Ne istediğine dokun, söyleyeceğin cümle çıksın.</p><a href="#salon">Oturum modunu aç</a></div></section><Rings /><Finder home /><Everyday />
    {p.end === null && day > 1 && <section className="home"><h2>Konferans ne zaman bitiyor?</h2><p>Son günü bilirsek sana o güne uygun adımları gösteririz.</p>{days}</section>}
    {day > 1 && <><section className="home"><h2>{last ? 'Son gün için' : 'Buradan yetiş'}</h2><p>{last ? 'Çoğu komite son gün taslakları bitirir ve oylar. Senin komiten farklıysa başkanı dinle.' : 'Yeni başladıysan sırayla git. Her adım birkaç dakika sürer.'}</p>
      <ul className="hub">{(sp ? specialCatch[sp] : catchUp[last ? 'son' : 'orta'].filter(x => !x.track || x.track === track)).map(x => <li key={x.t}><a href={x.href === 'konu' ? topicHref(conf?.topic) : x.href}><b>{x.t}</b><span>{x.d}</span></a></li>)}</ul></section>
      <section className="home"><h2>Komiteye yeni girdiysen söyle</h2><ul className="cards">{lateLines.slice(sp ? 1 : 0).map(([a, b]) => <li key={a}><p lang="en">{sp ? speak(a, en, true).replace('with a clause', 'you') : a.replace('Kenya', en)}</p><small>{b}</small></li>)}</ul></section></>}
    <ul className="hub">{day === 1 && <li><a href="#rehber/ilkgun"><b>Günün akışı</b><span>Şimdi ne olacak, ne yapmalıyım?</span></a></li>}<li><a href="#yaz"><b>Konuşmam ve yazılarım</b><span>Kürsüye çıkmadan bir kez daha oku</span></a></li><li><a href="#arastir"><b>Notlarım</b><span>Kaynakların ve bulduğun bilgiler</span></a></li><li><a href="#ceviri"><b>Hazır cümleler</b><span>Tanışma, müzakere ve oylama için</span></a></li></ul>
    {(p.end !== null || day === 1) && <details><summary>Konferansın günlerini düzelt</summary>{days}</details>}</>
}

export function Planner({ plan: p, onNew }: { plan: Plan; onNew: () => void }) {
  const { data, conf, setConf, update, keep } = useStore()
  const day = dayKey(), keys = p.today.map(t => t.key).join()
  // İlk açılışta bugünün listesi sabitlenir ki bir adım bitince yerine yenisi eklenmesin.
  useEffect(() => { if (p.phase === 'once' && !(data.plan?.day === day && data.plan.sig === p.sig)) keep(d => ({ ...d, plan: { day, sig: p.sig, keys: keys.split(',').filter(Boolean) } })) }, [p.phase, p.sig, day, keys, data.plan, keep])
  const tick = (t: Task) => { const flip = (l: string[]) => (l.includes(t.tick!) ? l.filter(x => x !== t.tick) : [...l, t.tick!]); if (conf) setConf({ done: flip(conf.done) }); else update(d => ({ ...d, ticks: flip(d.ticks ?? []) })) }

  if (p.phase === 'gun') return <During p={p} />
  if (p.phase === 'sonra') return <><section className="today cheer"><Bag look={3} sign="MUN" /><h1>Konferansın bitti</h1><h2>Eline sağlık</h2><p>Nerede zorlandığını bir yere yaz. Bir sonraki hazırlığın oradan başlasın.</p><a href="#alistirma">Alıştırma yap</a></section>
    {conf ? <div className="row"><button className="main" onClick={onNew}>Yeni konferans ekle</button></div> : <DateAsk />}</>

  const item = (t: Task) => <li key={t.key} className={t.done ? 'done' : ''}>
    {t.tick ? <input type="checkbox" aria-label={t.title} checked={t.done} onChange={() => tick(t)} /> : <i aria-hidden="true">{t.done ? '✓' : ''}</i>}
    <div><a href={t.href}>{t.title}</a>{t.done ? <small className="ok">Yapıldı</small> : <small>{t.why}</small>}</div></li>
  const now = p.today.find(t => !t.done), next = p.later[0]?.items[0], done = p.today.filter(t => t.done).length
  return <>
    <Journey title={p.left === 1 ? 'Konferans yarın' : `Konferansa ${p.left} gün kaldı`}>
      {now ? <><h2>{now.title}</h2><p>{now.why}</p><a href={now.href}>Başla</a></>
        : next ? <><h2>Bugünlük bu kadar</h2><p>Bugünün adımlarını bitirdin. İstersen sıradakine şimdiden başla.</p><a href={next.href}>{next.title}</a></>
          : <><h2>Hazırsın</h2><p>Plandaki bütün adımları bitirdin. Kalan zamanda pratik yap.</p><a href="#alistirma">Pratik yap</a></>}</Journey><Rings /><Finder home />
    {!!p.today.length && <section className="home"><h2>Bugünün adımları</h2><p>{`${done} / ${p.today.length} yapıldı.`}</p><ul className="todo">{p.today.map(item)}</ul></section>}
    <Bites />
    <Everyday />
    <section className="home"><h2>Sonraki günler</h2>
      <p>{p.short ? 'Az gün kaldığı için yalnızca en gerekli adımları seçtik.' : 'Bir gün çalışamazsan sorun değil. Kalan adımlar ertesi gün yeniden bölünür.'}</p>
      {p.later.map((g, i) => <details className="day" key={g.from} open={i === 0}><summary>{groupName(g)}<small>{`${g.items.length} adım`}</small></summary><ul className="todo">{g.items.map(item)}</ul></details>)}
      <details className="day"><summary>Tarihi değiştir<small>{formatDate(planDate(data, conf))}</small></summary><DateAsk key={planDate(data, conf)} label="Yeni tarihi kaydet" />
        {conf && <Text label="Position paper son günü" hint="Yazarsan yazma adımları bu güne kadar biter." type="date" value={conf.deadline} onChange={deadline => setConf({ deadline })} />}</details></section></>
}

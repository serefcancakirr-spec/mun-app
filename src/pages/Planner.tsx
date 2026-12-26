import { useEffect, useState } from 'react'
import { locale } from '../i18n'
import { dayKey } from '../lib/daily'
import { formatDate } from '../lib/logic'
import { planDate, type Group, type Plan, type Task } from '../lib/plan'
import { useStore } from '../lib/store'
import { Text } from '../ui'

const after = (n: number) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n) }
function groupName(g: Group) {
  if (g.from === g.to) return g.from === 1 ? 'Yarın' : after(g.from).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })
  return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long' }).formatRange(after(g.from), after(g.to))
}

/** Tarihi yazılan yere kaydeder: çalışma varsa ona, yoksa karşılama cevabına. */
function useDate() {
  const { data, conf, setConf, update } = useStore()
  return [planDate(data, conf), (start: string) => (conf ? setConf({ start, end: '' }) : update(d => ({ ...d, intro: { level: d.intro?.level ?? 'new', date: start } })))] as const
}
export function DateAsk({ label = 'Tarihi kaydet' }: { label?: string }) {
  const [saved, save] = useDate(), [date, setDate] = useState(saved)
  return <form className="panel ask" onSubmit={e => { e.preventDefault(); if (date) save(date) }}><Text label="Konferansın ne zaman?" hint="Yazarsan yapılacakları kalan günlere böleriz." type="date" min={dayKey()} value={date} onChange={setDate} /><button className="main" disabled={!date || date < dayKey()}>{label}</button></form>
}

export function Planner({ plan: p, onNew }: { plan: Plan; onNew: () => void }) {
  const { data, conf, setConf, update, keep } = useStore()
  const day = dayKey(), keys = p.today.map(t => t.key).join()
  // İlk açılışta bugünün listesi sabitlenir ki bir adım bitince yerine yenisi eklenmesin.
  useEffect(() => { if (p.phase === 'once' && !(data.plan?.day === day && data.plan.sig === p.sig)) keep(d => ({ ...d, plan: { day, sig: p.sig, keys: keys.split(',').filter(Boolean) } })) }, [p.phase, p.sig, day, keys, data.plan, keep])
  const tick = (t: Task) => { const flip = (l: string[]) => (l.includes(t.tick!) ? l.filter(x => x !== t.tick) : [...l, t.tick!]); if (conf) setConf({ done: flip(conf.done) }); else update(d => ({ ...d, ticks: flip(d.ticks ?? []) })) }

  if (p.phase === 'gun') return <><section className="today"><h1>Konferans günü</h1><h2>Bugün sıra sende</h2><p>Ne diyeceğini unutursan Kurallar sayfasında yapmak istediğini bul, cümleyi oku.</p><a href="#kurallar">Ne diyeceğimi göster</a></section>
    <ul className="hub"><li><a href="#rehber/ilkgun"><b>Günün akışı</b><span>Şimdi ne olacak, ne yapmalıyım?</span></a></li><li><a href="#yaz"><b>Konuşmam ve yazılarım</b><span>Kürsüye çıkmadan bir kez daha oku</span></a></li><li><a href="#arastir"><b>Notlarım</b><span>Kaynakların ve bulduğun bilgiler</span></a></li><li><a href="#ceviri"><b>Hazır cümleler</b><span>Tanışma, müzakere ve oylama için</span></a></li></ul></>
  if (p.phase === 'sonra') return <><section className="today"><h1>Konferansın bitti</h1><h2>Eline sağlık</h2><p>Nerede zorlandığını bir yere yaz. Bir sonraki hazırlığın oradan başlasın.</p><a href="#alistirma">Alıştırma yap</a></section>
    {conf ? <div className="row"><button className="main" onClick={onNew}>Yeni konferans ekle</button></div> : <DateAsk />}</>

  const item = (t: Task) => <li key={t.key} className={t.done ? 'done' : ''}>
    {t.tick ? <input type="checkbox" aria-label={t.title} checked={t.done} onChange={() => tick(t)} /> : <i aria-hidden="true">{t.done ? '✓' : ''}</i>}
    <div><a href={t.href}>{t.title}</a>{t.done ? <small className="ok">Yapıldı</small> : <small>{t.why}</small>}</div></li>
  const now = p.today.find(t => !t.done), next = p.later[0]?.items[0], done = p.today.filter(t => t.done).length
  return <>
    <section className="today"><h1>{p.left === 1 ? 'Konferans yarın' : `Konferansa ${p.left} gün kaldı`}</h1>
      {now ? <><h2>{now.title}</h2><p>{now.why}</p><a href={now.href}>Başla</a></>
        : next ? <><h2>Bugünlük bu kadar</h2><p>Bugünün adımlarını bitirdin. İstersen sıradakine şimdiden başla.</p><a href={next.href}>{next.title}</a></>
          : <><h2>Hazırsın</h2><p>Plandaki bütün adımları bitirdin. Kalan zamanda pratik yap.</p><a href="#alistirma">Pratik yap</a></>}</section>
    {!!p.today.length && <section className="home"><h2>Bugünün adımları</h2><p>{`${done} / ${p.today.length} yapıldı.`}</p><ul className="todo">{p.today.map(item)}</ul></section>}
    <section className="home"><h2>Sonraki günler</h2>
      <p>{p.short ? 'Az gün kaldığı için yalnızca en gerekli adımları seçtik.' : 'Bir gün çalışamazsan sorun değil. Kalan adımlar ertesi gün yeniden bölünür.'}</p>
      {p.later.map((g, i) => <details className="day" key={g.from} open={i === 0}><summary>{groupName(g)}<small>{`${g.items.length} adım`}</small></summary><ul className="todo">{g.items.map(item)}</ul></details>)}
      <details className="day"><summary>Tarihi değiştir<small>{formatDate(planDate(data, conf))}</small></summary><DateAsk key={planDate(data, conf)} label="Yeni tarihi kaydet" />
        {conf && <Text label="Position paper son günü" hint="Yazarsan yazma adımları bu güne kadar biter." type="date" value={conf.deadline} onChange={deadline => setConf({ deadline })} />}</details></section></>
}

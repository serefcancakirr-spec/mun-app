import { useState } from 'react'
import { cardBoxes, cardFilled, jobOf, jobs, powerCards, type Job } from '../data/characters'
import { committees } from '../data/committees'
import { specialOf } from '../data/special'
import { t as tr } from '../i18n'
import { useStore } from '../lib/store'
import type { Conference, Role } from '../lib/types'
import { Bag, plateOf, Says } from '../art'
import { Area, Copy, Select, Text } from '../ui'
import { blankConference, NewConference, WhoFields, withConference } from './Home'

/** Dört karttan hangisi kendi yetkin? Not verilmez, yanlış cevap da nedenini gösterir. */
function PowerPlay({ job }: { job: Job }) {
  const list = powerCards(job), [at, setAt] = useState(0), [said, setSaid] = useState<boolean | null>(null), x = list[at % list.length]
  return <section className="play sun"><h2>Dene: bunu tek başına yapabilir misin?</h2><p>{`Görevin: ${job.name}. Kart ${(at % list.length) + 1} / ${list.length}`}</p>
    <p className="bigline">{x.text}</p>
    <div className="row">{([[true, 'Evet, kendi emrimle'], [false, 'Hayır, tek başıma olmaz']] as [boolean, string][]).map(([v, t]) => <button key={t} aria-pressed={said === v} onClick={() => setSaid(v)}>{t}</button>)}</div>
    <div role="status">{said !== null && <><p><b>{said === x.own ? 'Aynen öyle.' : 'Çoğu komitede tersi.'}</b> {x.why}</p><div className="row"><button onClick={() => { setAt(at + 1); setSaid(null) }}>Sıradaki kart</button></div></>}</div></section>
}

/** Ülke seçmiş öğrencinin karaktere geçişi */
function Change({ c }: { c: Conference }) {
  const { setConf, update, say } = useStore()
  const [d, setD] = useState(() => ({ ...blankConference(), committee: 'CRISIS', country: '', topic: '', keywords: '' })), sp = specialOf(d.committee)
  const pick = { committee: d.committee, country: d.country.trim(), topic: d.topic, keywords: d.keywords, role: d.role }
  return <form className="panel" onSubmit={e => { e.preventDefault(); setConf(pick); say('Artık bir karaktersin.') }}><h2>Bir karakterim var</h2>
    <div className="grid2"><WhoFields c={d} set={p => setD(x => ({ ...x, ...p }))} /></div>
    {sp ? <><p>{`${c.country} yerine bu karakter geçer. Notların ve yazıların silinmez.`}</p><div className="row"><button className="main">Karakterime geç</button><button type="button" disabled={!d.country.trim()} onClick={() => update(x => withConference(x, { ...blankConference(), ...pick, name: c.name, start: c.start, end: c.end, ruleset: c.ruleset }))}>Ülkem de kalsın, ayrı ekle</button></div></>
      : <p>Ülkeni değiştirmek için <a href="#panel">Bugün</a> sayfasındaki “Bilgilerimi ya da tarihleri değiştir” düğmesine dokun.</p>}</form>
}

function Card({ c }: { c: Conference }) {
  const { setConf } = useStore(), sp = specialOf(c.committee)!, r = c.role ?? {}, job = sp === 'kriz' ? jobOf(r) : undefined, boxes = cardBoxes[sp], n = cardFilled(r), com = committees.find(x => x.id === c.committee)!, [edit, setEdit] = useState(false)
  const set = (p: Partial<Role>) => setConf({ role: { ...r, ...p } }), title = r.title && r.title !== c.country ? r.title : ''
  const line = title ? `I am ${c.country}, ${title}.` : `I am ${c.country}.`
  const text = [[c.country, title].filter(Boolean).join(', '), com.organ, '', ...boxes.filter(b => r[b[0]]?.trim()).map(b => `${b[1]} ${r[b[0]]!.trim()}`)].join('\n')
  return <><div className="placard mecard"><Bag look={3} sign={plateOf(c.country)} /><div><p>{com.name}</p><h2>{c.country}</h2>{title && <p lang="en">{title}</p>}<p>{c.topic}</p></div></div>
    <div className="row"><button onClick={() => setEdit(!edit)}>{edit ? 'Düzenlemeyi kapat' : 'Karakterimi ya da komitemi değiştir'}</button></div>
    {edit && <div className="panel"><div className="grid2"><WhoFields c={c} set={setConf} /></div></div>}
    {sp === 'kriz' && <section className="home"><h2>Görevin ne?</h2><Select label="Görevini seç" value={r.job ?? ''} onChange={id => { const j = jobs.find(x => x.id === id); set({ job: id, title: j?.en ?? '' }) }} options={[['', 'Listede yok ya da bilmiyorum'], ...jobs.map(j => [j.id, j.name] as [string, string])]} />
      <Text label="İngilizce unvanın" hint="Study guide’da nasıl yazıyorsa öyle yaz." value={r.title ?? ''} onChange={title => set({ title })} />
      {job ? <><div className="cols"><div><h3>Genelde tek başına yapabildiklerin</h3><ul>{job.can.map(x => <li key={x}>{x}</li>)}</ul></div><div><h3>Kurula sorman gereken</h3><p>{job.ask}</p><h3>Haber gelince ilk sorun</h3><p>{job.first}</p></div></div>
        <p>Bunlar genel örnektir. Study guide’ında “portfolio powers” listesi varsa o geçerlidir.</p>
        {!r.powers?.trim() && <button onClick={() => set({ powers: job.can.map(x => tr(x)).join('; ') })}>Bu yetkileri kartıma ekle</button>}
        <PowerPlay key={job.id} job={job} /></> : <p>Görevin listede yoksa study guide’da “portfolio powers” başlığını ara. Orada neye yetkin olduğu yazar.</p>}</section>}
    <section className="home"><h2>Karakter kartın</h2><p>{`${n} / ${boxes.length} dolu.`} Kısa yaz, bir cümle yeter. Bilmediğin kutuyu <a href="#arastir">araştırdıktan sonra</a> doldur.</p>
      <div className="grid2">{boxes.map(([k, label, hint]) => <Area key={k} label={label} hint={hint} rows={2} value={r[k] ?? ''} onChange={v => set({ [k]: v })} />)}</div>
      <div className="row"><Copy main text={text}>Kartımı kopyala</Copy></div>{sp !== 'mahkeme' && <p><small>Planını başka delegelere gösterme.</small></p>}</section>
    <section className="home"><h2>Kendini tanıt</h2><ul className="cards"><li><p lang="en">{line}</p><small>İlk konuşmana ya da masadakilerle tanışmaya böyle başla.</small></li>{job && <li><p lang="en">{job.say[0]}</p><small>{job.say[1]}</small></li>}</ul></section>
    <section className="home"><h2>Sırada ne var?</h2><ul className="hub"><li><a href="#arastir"><b>Karakterini araştır</b><span>Hazır aramalar adınla ve konunla açılır</span></a></li><li><a href="#yaz"><b>{sp === 'kriz' ? 'İlk emrini yaz' : 'Metnini yaz'}</b><span>{job ? 'Görevine uygun örnekle başlayabilirsin' : 'Soruları cevapla, metin kendiliğinden kurulsun'}</span></a></li><li><a href="#salon"><b>Salonda ne diyeceğini gör</b><span>Cümleler karakterinin adıyla gelir</span></a></li></ul></section></>
}

/** Kriz, senato, meclis ve mahkemede ülke yerine canlandırılan kişi */
export function Character() {
  const { conf: c } = useStore(), sp = specialOf(c?.committee)
  return <><h1>Karakterim</h1><p className="lead">{c && sp ? 'Kim olduğunu, ne istediğini ve neye gücün yettiğini tek kartta topla.' : 'Kriz komitesinde, senatoda, mecliste ve mahkemede bir ülkeyi değil, bir kişiyi canlandırırsın.'}</p>
    {c && sp ? <Card key={c.id} c={c} /> : <><Says><p>{c ? `Şu an ${c.country} için hazırlanıyorsun. Sana bir bakan, general, senatör ya da avukat verildiyse aşağıdan seç.` : 'Sana bir bakan, general, senatör ya da avukat mı verildi? Aşağıdan seç, yolun ona göre değişsin.'}</p></Says>
      {c ? <Change key={c.id} c={c} /> : <NewConference person />}</>}</>
}

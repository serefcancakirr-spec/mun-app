import { useId, useRef, useState } from 'react'
import { committeeFacts } from '../data/committeeFacts'
import { committeeOptions, committees } from '../data/committees'
import { countries, findCountry } from '../data/countries'
import { topicHref } from '../data/depth'
import { guides } from '../data/guides'
import { help } from '../data/help'
import { defaultRuleset, rulesetOptions, type RulesetId } from '../data/rules'
import { topics } from '../data/topics'
import { daysUntil, emptyData, encodeProgress, formatDate, parseData, uid } from '../lib/logic'
import { earned } from '../data/badges'
import { DailyCard } from './Daily'
import { today } from '../lib/path'
import { makeStudy } from '../lib/study'
import { getLang, t as tr } from '../i18n'
import { giveFile, isNative } from '../lib/native'
import { dayKey } from '../lib/daily'
import { useStore } from '../lib/store'
import type { Conference, Data } from '../lib/types'
import { Icon } from '../art'
import { Bites, Rings } from '../play'
import { Everyday } from './Everyday'
import { Finder } from './Search'
import { UpcomingCard } from './Upcoming'
import { DateAsk, Journey, Planner } from './Planner'
import { isNew, Welcome } from './Welcome'
import { jobOf, jobs } from '../data/characters'
import { roleHints, specialOf } from '../data/special'
import { makePlan } from '../lib/plan'
import { Area, Copy, Field, Select, Text } from '../ui'

const checklist: [string, string][] = [
  ['guide', 'Study guide’ı okudum'], ['rules', 'Kural kitabını okudum'], ['allies', 'Müttefiklerimi ve rakiplerimi listeledim'],
  ['paper', 'Position paper’ı gönderdim'], ['speech', 'Açılış konuşmamı süre tutarak prova ettim'], ['solutions', 'İki somut çözüm önerim hazır'],
  ['print', 'Notlarımı kâğıda bastım'], ['dress', 'Kıyafetim ve çantam hazır'],
]

const helpList = (list: typeof help) => <ul className="links help">{list.map(([id, t, d]) => <li key={id}><a href={'#' + id}>{t}</a><small>{d}</small></li>)}</ul>
const Help = () => <>{helpList(help.slice(0, 8))}<details className="more"><summary>Diğer cümleleri göster</summary>{helpList(help.slice(8))}</details></>

export const CountryField = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => <Field label="Ülke">{id => <><input id={id} list="countries" required value={value} autoComplete="off" onChange={e => onChange(e.target.value)} /><datalist id="countries">{countries.map(x => <option key={x.code} value={getLang() === 'en' ? x.en : x.tr}>{getLang() === 'en' ? x.tr : x.en}</option>)}</datalist></>}</Field>

/** Komite, temsil edilen ülke ya da kişi ve konu. Senato ve kriz komitelerinde ülke yerine karakter sorulur. */
export function WhoFields({ c, set }: { c: Draft; set: (p: Partial<Draft>) => void }) {
  const topic = topics.findIndex(t => t.tr === c.topic), sp = specialOf(c.committee)
  // Yanlış düğmeye dokunan, geri dönünce yazdıklarını kaybetmesin.
  const whoId = useId(), other = useRef<Partial<Draft> | null>(null)
  const pick = (committee: string) => { const next = specialOf(committee); set({ committee, ...(next !== sp && { country: '', role: undefined, topic: next ? '' : topics[0].tr, keywords: next ? '' : topics[0].keywords[0] }) }) }
  const swap = () => { const back = other.current; other.current = { committee: c.committee, country: c.country, role: c.role, topic: c.topic, keywords: c.keywords }; if (back) set(back); else pick(sp ? 'GA1' : 'CRISIS') }
  const job = (id: string) => { const old = jobOf(c.role), j = jobs.find(x => x.id === id); set({ role: { ...c.role, job: id, title: j?.en ?? '' }, ...((!c.country.trim() || c.country === old?.en) && { country: j?.en ?? '' }) }) }
  return <><div className="who" role="group" aria-labelledby={whoId}><p id={whoId}>Komitede kim olacaksın?</p>{([[false, 'konular', 'Bir ülke', 'BM komiteleri, NATO, G20 ve benzerleri'], [true, 'takim', 'Bir karakter', 'Kriz, senato, meclis ve mahkeme']] as [boolean, string, string, string][]).map(([k, icon, t, d]) => <button type="button" key={t} aria-pressed={!!sp === k} onClick={() => { if (!!sp !== k) swap() }}><Icon n={icon} /><b>{t}</b><small>{d}</small></button>)}</div>
    <Select label="Komite" value={c.committee} onChange={pick} options={sp ? [...committeeOptions('id', x => x.special === 'kriz'), ...committeeOptions('id', x => !!x.special && x.special !== 'kriz')] : committeeOptions('id', x => !x.special)} /><p className="hint">{committeeFacts[c.committee]?.who} <a href={'#komiteler/' + c.committee.toLowerCase()}>Bu komite nedir?</a></p>
    {sp ? <>{sp === 'kriz' && <Select label="Görevin" value={c.role?.job ?? ''} onChange={job} options={[['', 'Listede yok ya da bilmiyorum'], ...jobs.map(j => [j.id, j.name] as [string, string])]} />}<Text label={sp === 'mahkeme' ? 'Rolün' : 'Karakterinin adı'} hint={roleHints[sp]} required value={c.country} onChange={country => set({ country })} /><Text label="Konu ya da olay" value={c.topic} onChange={t => set({ topic: t })} /></>
      : <><CountryField value={c.country} onChange={country => set({ country })} />
        <Select label="Konu" value={String(topic)} onChange={v => { const t = topics[+v]; set(t ? { topic: t.tr, keywords: t.keywords[0] } : { topic: '', keywords: '' }) }} options={[...topics.map((t, i) => [String(i), t.tr] as [string, string]), ['-1', 'Başka bir konu']]} />
        {topic < 0 && <Text label="Konunun adı" value={c.topic} onChange={t => set({ topic: t })} />}</>}
    {(sp || topic < 0) && <Text label="İngilizce arama kelimeleri" value={c.keywords} onChange={keywords => set({ keywords })} />}</>
}

type Draft = Omit<Conference, 'id'>
export const blankConference = (): Draft => ({
  name: '', start: '', end: '', deadline: '', ruleset: defaultRuleset, country: '', committee: 'GA1', topic: topics[0].tr, keywords: topics[0].keywords[0],
  notes: [], paper: ['', '', '', ''], speech: '', resolution: { title: '', sponsors: '', signatories: '', clauses: [] }, done: [],
})
/** Çalışmayı ekler. İlk çalışma, ülke seçilmeden önce işaretlenen adımları da alır. */
export const withConference = (d: Data, c: Draft): Data => {
  const id = uid(), country = findCountry(c.country).tr
  return { ...d, active: id, conferences: [...d.conferences, { ...c, id, country, name: c.name.trim() || `${country} çalışması`, done: d.conferences.length ? c.done : [...new Set([...c.done, ...(d.ticks ?? [])])] }] }
}

function Details({ c, set }: { c: Omit<Conference, 'id'>; set: (p: Partial<Conference>) => void }) {
  return <><div className="grid2">
    <WhoFields c={c} set={set} />
    <Select label="Kurallar" value={c.ruleset} onChange={v => set({ ruleset: v as RulesetId })} options={rulesetOptions} />
  </div>
  <details><summary>Konferansın adını ve tarihlerini ekle (isteğe bağlı)</summary><div className="grid2">
    <Text label="Konferansın adı" value={c.name} onChange={name => set({ name })} />
    <Text label="Başlangıç" type="date" value={c.start} onChange={start => set({ start })} />
    <Text label="Bitiş" type="date" value={c.end} onChange={end => set({ end })} />
    <Text label="Position paper son günü" type="date" value={c.deadline} onChange={deadline => set({ deadline })} />
  </div></details></>
}

export function NewConference({ onDone, person }: { onDone?: () => void; /** Karakter seçili başlar */ person?: boolean }) {
  const { data, update } = useStore()
  const [c, setC] = useState<Draft>(() => ({ ...blankConference(), ...(person && { committee: 'CRISIS', topic: '', keywords: '' }), ...(!data.conferences.length && data.intro && { start: data.intro.date, end: data.intro.end ?? '', name: data.intro.name ?? '', ruleset: data.intro.ruleset ?? defaultRuleset }) }))
  const set = (p: Partial<Conference>) => setC(x => ({ ...x, ...p }))
  return <form className="panel" onSubmit={e => { e.preventDefault(); update(d => withConference(d, c)); onDone?.() }}>
    <h2>Kimi temsil ediyorsun?</h2>
    <Details c={c} set={set} />
    <div className="row"><button className="main">Çalışmaya başla</button>{onDone && <button type="button" onClick={onDone}>Vazgeç</button>}</div>
  </form>
}

export function Backup() {
  const { data, update, remove, say } = useStore()
  const [text, setText] = useState('')
  const load = (raw: string) => {
    const d = parseData(raw.trim())
    if (!d) return say('Bu geçerli bir yedek değil. Doğru dosyayı seçtiğinden ya da metnin tamamını kopyaladığından emin ol.')
    setText('')
    if (data === emptyData) update(() => d); else remove('Yedek yüklendi, önceki veriler değişti.', () => d)
  }
  return <details><summary>Yedekle ya da başka cihaza taşı</summary>
    <p>Her şey yalnızca bu cihazda durur. Telefon değiştirmeden ya da uygulamayı silmeden önce yedek al. İçinde notların ve takım listen de bulunur.</p>
    <div className="row"><button className="main" onClick={() => { giveFile(`mun-yedek-${dayKey()}.json`, new Blob([JSON.stringify(data)], { type: 'application/json' })).catch(() => say('Dosya kaydedilemedi.')) }}>{isNative() ? 'Yedeği kaydet ya da paylaş' : 'Yedeği indir'}</button><Copy text={JSON.stringify(data)}>Yedeği kopyala</Copy></div>
    <Field label="Yedek dosyasını seç">{id => <input id={id} type="file" accept=".json,application/json,text/plain" onChange={e => { const f = e.target.files?.[0]; if (f) f.text().then(load, () => say('Dosya okunamadı.')); e.target.value = '' }} />}</Field>
    <Area label="Ya da yedeği buraya yapıştır" rows={3} value={text} onChange={setText} />
    <div className="row"><button disabled={!text.trim()} onClick={() => load(text)}>Yedeği yükle</button></div>
  </details>
}

export function Home() {
  const { data, conf: c, setConf, remove } = useStore()
  const [adding, setAdding] = useState(false)
  const [edit, setEdit] = useState(false)
  const [me, setMe] = useState('')
  if (isNew(data)) return <Welcome />
  if (adding) return <><h1>Yeni çalışma</h1><NewConference onDone={() => setAdding(false)} /></>
  const now = today(data, c)
  const g = c && guides[c.topic], com = committees.find(x => x.id === c?.committee)?.short ?? ''
  const left = c ? daysUntil(c.start) : null, paper = c ? daysUntil(c.deadline) : null, done = c ? checklist.filter(l => c.done.includes(l[0])).map(l => l[0]) : []
  const plan = makePlan(data, c)
  return <>
    {plan ? <Planner plan={plan} onNew={() => setAdding(true)} /> : <><Journey title="Bugün ne yapayım?">
      {now ? <><h2>{now.title}</h2><p>{now.why}</p><a href={now.href}>Başla</a></> : <><h2>Yolun sonuna geldin</h2><p>Bütün adımları tamamladın. Oturumdan önce pratik yaparak bilgini taze tut.</p><a href="#alistirma">Pratik yap</a></>}</Journey><Rings /><Finder home /><DateAsk /><Bites /><Everyday /></>}

    <UpcomingCard />

    <DailyCard />

    <section className="home"><h2>Takıldığım yer</h2><p>Sana uyan cümleye dokun, doğru sayfa açılsın. Siteyi yeni açtıysan <a href="#nasil">nasıl kullanıldığına bak</a>.</p><Help /></section>

    <section className="home"><h2>{!c ? 'Kim olacağım?' : specialOf(c.committee) ? 'Karakterim ve konum' : 'Ülkem ve konum'}</h2>
      {!c ? <><p>Ülkeni ya da karakterini seçersen aramalar ve yazma sayfaları sana göre hazırlanır. Bilmiyorsan boş bırak, dersler ve rehberler yine çalışır.</p><NewConference /></> : <>
        <div className="mine"><div className="placard"><p>{c.name}</p><h3>{c.country}</h3><p>{[c.role?.title !== c.country && c.role?.title, com, c.topic].filter(Boolean).map(x => tr(x as string)).join(', ')}</p>{specialOf(c.committee) && <a href="#karakter">Karakter kartını aç</a>}</div>
          <div>{g ? <><h3>Konu kısaca</h3><p>{g.summary}</p><a href={topicHref(c.topic)}>Rehberin tamamını oku</a></> : <><h3>Konu kısaca</h3><p>Bu konu için hazır rehber yok. Araştır sayfasındaki ilk soruyla başla.</p><a href="#arastir">Araştırmaya başla</a></>}</div></div>
        <div className="cols">{g && <div><h3>Temel kelimeler</h3><dl className="list">{g.concepts.map(([a, b]) => <div key={a}><dt lang="en">{a}</dt><dd>{b}</dd></div>)}</dl></div>}
          <div><h3>Notlarım</h3>{c.notes.length ? <>{c.notes.slice(-3).reverse().map(n => <div className="note" key={n.id}><b>{n.title}</b><p>{n.claim}</p></div>)}<a href="#arastir">{c.notes.length > 3 ? `${c.notes.length} notun hepsini gör` : 'Not eklemeye devam et'}</a></> : <p>Henüz not yok. <a href="#arastir">İlk notunu al</a>, burada görünsün.</p>}</div></div>
        <div className="row"><button onClick={() => setEdit(!edit)}>{edit ? 'Düzenlemeyi kapat' : 'Bilgilerimi ya da tarihleri değiştir'}</button><button onClick={() => setAdding(true)}>Başka ülke, karakter ya da konu ekle</button></div>
        {edit && <div className="panel"><Details c={c} set={setConf} /><div className="row"><button onClick={() => remove(`${c.name} silindi.`, d => ({ ...d, conferences: d.conferences.filter(x => x.id !== c.id), room: d.room?.filter(n => n.conf !== c.id) }))}>Bu çalışmayı sil</button></div></div>}</>}</section>

    {c && <details><summary>Konferans tarihleri ve hazırlık listesi</summary>
      <p>{left === null ? 'Konferans tarihi eklenmedi.' : left > 0 ? `Konferansa ${left} gün kaldı (${formatDate(c.start)}).` : plan?.phase === 'gun' ? 'Konferans sürüyor.' : 'Konferans bitti.'} {paper !== null && (c.done.includes('paper') ? 'Position paper gönderildi.' : paper >= 0 ? `Position paper’ın son gününe ${paper} gün kaldı (${formatDate(c.deadline)}).` : 'Position paper günü geçti.')}</p>
      {checklist.map(([id, t]) => <label className="check" key={id}><input type="checkbox" id={'c-' + id} checked={c.done.includes(id)} onChange={e => setConf({ done: e.target.checked ? [...c.done, id] : c.done.filter(x => x !== id) })} />{t}</label>)}</details>}
    {c && <details><summary>Danışmanından destek iste</summary><p>İstersen danışmanına bir kod gönder, nerede zorlandığını görüp sana yardım etsin. Kod adını, ülkeni ya da karakterini, komiteni, hazırlık sayılarını, bitirdiğin dersleri, alıştırmadaki doğru ve yanlışlarını ve rozetlerini taşır. Notların ve yazıların gitmez.</p>
      <Text label="Adın" value={me} onChange={setMe} />
      <div className="row">{me.trim() ? <Copy main text={encodeProgress(me.trim(), { ...c, done }, com, checklist.length, makeStudy(data, c.ruleset), earned(data).map(b => b.id))}>İlerleme kodunu kopyala</Copy> : <button disabled>İlerleme kodunu kopyala</button>}</div></details>}
  </>
}

import { useState } from 'react'
import { committees } from '../data/committees'
import { countries, findCountry } from '../data/countries'
import { lessonsFor, trackOf } from '../data/lessons'
import { questions } from '../data/questions'
import { defaultRuleset, rulesetOptions, type RulesetId } from '../data/rules'
import { topics } from '../data/topics'
import { daysUntil, emptyData, encodeProgress, formatDate, parseData, uid, words } from '../lib/logic'
import { makeStudy } from '../lib/study'
import { useStore } from '../lib/store'
import type { Conference } from '../lib/types'
import { Area, Copy, Field, Select, Text } from '../ui'

const checklist: [string, string][] = [
  ['guide', 'Background guide’ı okudum'], ['rules', 'Kural kitabını okudum'], ['allies', 'Müttefik ve rakip ülkeleri listeledim'],
  ['paper', 'Position paper’ı gönderdim'], ['speech', 'Açılış konuşmamı süre tutarak prova ettim'], ['solutions', 'İki somut çözüm önerim hazır'],
  ['print', 'Notlarımı kâğıda bastım'], ['dress', 'Kıyafetim hazır'],
]

/** Öğrencinin takıldığı yer ve ona yardım eden sayfa */
const help: [string, string, string][] = [
  ['ogren', 'MUN’u hiç bilmiyorum', 'Sıfırdan başlayan kısa dersler'],
  ['konular', 'Konumu anlamadım', '17 konu için Türkçe özet, kavramlar ve tartışmalar'],
  ['arastir', 'Kaynak bulamıyorum', 'Ülkene ve konuna göre hazır aramalar'],
  ['anla', 'İngilizce metni anlamıyorum', 'Diplomatik kalıpların Türkçesi'],
  ['yaz', 'Nasıl yazacağımı bilmiyorum', 'Position paper, konuşma ve karar için adım adım yazma'],
  ['kurallar', 'Oturumda ne diyeceğimi bilmiyorum', 'Yapmak istediğin şeyin İngilizcesi'],
  ['alistirma', 'Oturumdan önce pratik yapmak istiyorum', 'Kısa durumlar ve açıklamaları'],
]
const Help = () => <ul className="links help">{help.map(([id, t, d]) => <li key={id}><a href={'#' + id}>{t}</a><small>{d}</small></li>)}</ul>

function Details({ c, set }: { c: Omit<Conference, 'id'>; set: (p: Partial<Conference>) => void }) {
  const topic = topics.findIndex(t => t.tr === c.topic)
  return <><div className="grid2">
    <Field label="Ülke">{id => <><input id={id} list="countries" required value={c.country} autoComplete="off" onChange={e => set({ country: e.target.value })} /><datalist id="countries">{countries.map(x => <option key={x.code} value={x.tr}>{x.en}</option>)}</datalist></>}</Field>
    <Select label="Konu" value={String(topic)} onChange={v => { const t = topics[+v]; set(t ? { topic: t.tr, keywords: t.keywords[0] } : { topic: '', keywords: '' }) }} options={[...topics.map((t, i) => [String(i), t.tr] as [string, string]), ['-1', 'Başka bir konu']]} />
    {topic < 0 && <><Text label="Konunun adı" value={c.topic} onChange={t => set({ topic: t })} /><Text label="İngilizce arama kelimeleri" value={c.keywords} onChange={keywords => set({ keywords })} /></>}
    <Select label="Komite" value={c.committee} onChange={committee => set({ committee })} options={committees.map(x => [x.id, x.name])} />
    <Select label="Kurallar" value={c.ruleset} onChange={v => set({ ruleset: v as RulesetId })} options={rulesetOptions} />
  </div>
  <details><summary>Konferansın adını ve tarihlerini ekle (isteğe bağlı)</summary><div className="grid2">
    <Text label="Konferansın adı" value={c.name} onChange={name => set({ name })} />
    <Text label="Başlangıç" type="date" value={c.start} onChange={start => set({ start })} />
    <Text label="Bitiş" type="date" value={c.end} onChange={end => set({ end })} />
    <Text label="Position paper son günü" type="date" value={c.deadline} onChange={deadline => set({ deadline })} />
  </div></details></>
}

export function NewConference({ onDone }: { onDone?: () => void }) {
  const { update } = useStore()
  const [c, setC] = useState<Omit<Conference, 'id'>>({
    name: '', start: '', end: '', deadline: '', ruleset: defaultRuleset, country: '', committee: 'GA1', topic: topics[0].tr, keywords: topics[0].keywords[0],
    notes: [], paper: ['', '', '', ''], speech: '', resolution: { title: '', sponsors: '', signatories: '', clauses: [] }, done: [],
  })
  const set = (p: Partial<Conference>) => setC(x => ({ ...x, ...p }))
  return <form className="panel" onSubmit={e => { e.preventDefault(); const id = uid(); update(d => ({ ...d, active: id, conferences: [...d.conferences, { ...c, id, name: c.name.trim() || `${findCountry(c.country).tr} çalışması`, country: findCountry(c.country).tr }] })); onDone?.() }}>
    <h2>Ülkeni ve konunu seç</h2>
    <Details c={c} set={set} />
    <div className="row"><button className="main">Çalışmaya başla</button>{onDone && <button type="button" onClick={onDone}>Vazgeç</button>}</div>
  </form>
}

function Backup() {
  const { data, update, remove, say } = useStore()
  const [text, setText] = useState('')
  return <details><summary>Yedekle ya da başka cihaza taşı</summary>
    <p>Her şey yalnızca bu cihazda durur. Yedeği kopyalayıp güvenli bir yere yapıştır. İçinde notların ve takım listen de bulunur.</p>
    <div className="row"><Copy text={JSON.stringify(data)}>Yedeği kopyala</Copy></div>
    <Area label="Yedeği buraya yapıştır" rows={3} value={text} onChange={setText} />
    <div className="row"><button disabled={!text.trim()} onClick={() => {
      const d = parseData(text)
      if (!d) return say('Bu metin geçerli bir yedek değil. Tamamını kopyaladığından emin ol.')
      setText('')
      if (data === emptyData) update(() => d); else remove('Yedek yüklendi, önceki veriler değişti.', () => d)
    }}>Yedeği yükle</button></div>
  </details>
}

export function Home() {
  const { data, conf: c, setConf, remove } = useStore()
  const [adding, setAdding] = useState(false)
  const [edit, setEdit] = useState(false)
  const [me, setMe] = useState('')
  const all = lessonsFor(trackOf(data.track, c?.ruleset)), learned = all.filter(l => data.learned.includes(l.id)).length
  const lesson = all.find(l => !data.learned.includes(l.id))
  if (adding) return <><h1>Yeni çalışma</h1><NewConference onDone={() => setAdding(false)} /></>
  if (!c) return <><h1>Nerede takıldın?</h1><p className="lead">Sana uyan cümleyi seç. Sıra yok, not yok, istediğin zaman dönebilirsin.</p>
    {lesson && <a className="next" href="#ogren"><small>{learned || Object.keys(data.answers ?? {}).length ? 'Kaldığın yerden devam et' : 'Nereden başlayacağını bilmiyorsan'}</small>{lesson.title}</a>}
    <Help />
    <details><summary>Ülkem ve konum belli, sayfaları bana göre hazırla</summary><NewConference /></details>
    <Backup /></>

  const list = checklist, left = daysUntil(c.start), paper = daysUntil(c.deadline)
  const covered = new Set(c.notes.map(n => n.q)).size, pw = words(c.paper.slice(0, 3).join(' '))
  const com = committees.find(x => x.id === c.committee)?.short ?? ''
  const done = c.done.filter(d => list.some(l => l[0] === d)).length
  const next = learned < 3 && !c.notes.length ? ['ogren', 'Önce ilk dersleri bitir'] : covered < questions.length ? ['arastir', `${questions[questions.findIndex((_, i) => !c.notes.some(n => n.q === i))].title}`] : pw < 150 ? ['yaz', 'Position paper’ını yaz'] : !c.speech.trim() ? ['yaz', 'Açılış konuşmanı yaz'] : ['alistirma', 'Oturum alıştırması çöz']
  return <>
    <section className="placard"><p>{c.name}</p><h1>{c.country}</h1><p>{com}{c.topic && `, ${c.topic}`}</p></section>
    <div className="facts">
      {left !== null && <div><b>{Math.max(0, left)}</b>{left <= 0 ? 'Konferans başladı ya da bitti' : 'gün kaldı'}<small>{formatDate(c.start)}</small></div>}
      {paper !== null && <div className={paper >= 0 && paper <= 7 && !c.done.includes('paper') ? 'hot' : ''}><b>{Math.max(0, paper)}</b>{c.done.includes('paper') ? 'Position paper gönderildi' : paper < 0 ? 'Position paper günü geçti' : 'gün, position paper’a'}<small>{formatDate(c.deadline)}</small></div>}
      <div><b>{covered}/{questions.length}</b>araştırma sorusu<small>{c.notes.length} not</small></div>
      <div><b>{learned}/{all.length}</b>ders bitti<small>{pw} kelime position paper</small></div>
    </div>
    <a className="next" href={'#' + next[0]}><small>İstersen sıradaki adım</small>{next[1]}</a>
    <div className="cols">
      <section><h2>Nerede takıldın?</h2><Help /></section>
      <section><h2>Hazırlık listesi</h2><p>{done} / {list.length} tamam</p>{list.map(([id, t]) => <label className="check" key={id}><input type="checkbox" id={'c-' + id} checked={c.done.includes(id)} onChange={e => setConf({ done: e.target.checked ? [...c.done, id] : c.done.filter(x => x !== id) })} />{t}</label>)}</section>
    </div>
    <details><summary>Danışmanından destek iste</summary><p>İstersen danışmanına bir kod gönder, nerede zorlandığını görüp sana yardım etsin. Kod adını, ülkeni, komiteni, hazırlık sayılarını, bitirdiğin dersleri ve alıştırmadaki doğru ve yanlışlarını taşır. Notların ve yazıların gitmez.</p>
        <Text label="Adın" value={me} onChange={setMe} />
        <div className="row">{me.trim() ? <Copy main text={encodeProgress(me.trim(), { ...c, done: c.done.filter(d => list.some(l => l[0] === d)) }, com, list.length, makeStudy(data, c.ruleset))}>İlerleme kodunu kopyala</Copy> : <button disabled>İlerleme kodunu kopyala</button>}</div></details>
    <div className="row"><button onClick={() => setEdit(!edit)}>{edit ? 'Düzenlemeyi kapat' : 'Ülkeyi, konuyu ya da tarihleri değiştir'}</button><button onClick={() => setAdding(true)}>Başka ülke ya da konu ekle</button></div>
    {edit && <div className="panel"><Details c={c} set={setConf} /><div className="row"><button onClick={() => remove(`${c.name} silindi.`, d => ({ ...d, conferences: d.conferences.filter(x => x.id !== c.id) }))}>Bu çalışmayı sil</button></div></div>}
    <Backup />
  </>
}

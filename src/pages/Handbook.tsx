import { useEffect, useState } from 'react'
import { findCountry } from '../data/countries'
import { handbooks, type Block, type Handbook as Book } from '../data/handbook'
import { trackOf, tracks } from '../data/lessons'
import { paperSamples, speechSamples } from '../data/samples'
import { hashPart, words } from '../lib/logic'
import { motion, motionKinds, type MotionKind } from '../lib/motion'
import { useStore } from '../lib/store'
import { Analyser, ChairCases, GuidePage, QtbaNotes, QtbaSample } from './GuideTools'
import { Bag, DayFlow, Hours } from './FirstDay'
import { Dossier, SearchTool, SymbolTool } from './ResearchTools'
import { ClauseBuilder, Resolutions } from './ResolutionTools'
import { Copy, Select, Tabs, Text, Timer } from '../ui'

const Made = () => <p className="made"><b>Bu örnekler yapay zekâ yardımıyla hazırlandı.</b> Yapıyı ve fikri incele, cümleleri yazına alma. Yapay zekâ kabul etmeyen konferanslarda kopyalanan cümle sana sorun çıkarır.</p>

function Papers() {
  const [id, setId] = useState(paperSamples[0].id)
  const s = paperSamples.find(x => x.id === id)!
  return <><Made /><Tabs value={id} onChange={setId} options={paperSamples.map(x => [x.id, x.country])} />
    <h3>{s.tag}</h3><p>{s.topic}, {s.committee}. Yaklaşık {Math.round(words(s.parts.map(x => x.en).join(' ')) / 10) * 10} kelime.</p>
    <div className="sample">{s.parts.map(x => <div key={x.label}><h4>{x.label}</h4><p lang="en">{x.en}</p><aside><b>Neden iyi?</b> {x.note}</aside></div>)}</div>
    <h3>Kaynakları</h3><ul>{s.refs.map(([t, u]) => <li key={t}>{u ? <a href={u} target="_blank" rel="noopener noreferrer">{t}</a> : t}</li>)}</ul>
    <p><b>Hangisi gerçek, hangisi örnek?</b> {s.real}</p></>
}
function Speeches() {
  const [id, setId] = useState(speechSamples[0].id)
  const s = speechSamples.find(x => x.id === id)!
  return <><Made /><Tabs value={id} onChange={setId} options={speechSamples.map((x, i) => [x.id, `Örnek ${i + 1}`])} />
    <h3>{s.title}</h3><p>{s.about} {words(s.lines.map(l => l[1]).join(' '))} kelime.</p>
    <div className="speech"><dl className="list">{s.lines.map(([a, b]) => <div key={a}><dt>{a}</dt><dd lang="en">{b}</dd></div>)}</dl><Timer key={id} seconds={60}><p>Yüksek sesle oku</p></Timer></div></>
}
function MotionTool() {
  const { conf } = useStore()
  const [kind, setKind] = useState<MotionKind>('mod')
  const [topic, setTopic] = useState('')
  const [total, setTotal] = useState('10')
  const [each, setEach] = useState('60')
  const m = motion(kind, { country: conf ? findCountry(conf.country).en : 'Kenya', topic, total: +total, each: +each })
  return <div className="panel"><Select label="Ne yapmak istiyorsun?" value={kind} onChange={v => setKind(v as MotionKind)} options={motionKinds} />
    {kind === 'mod' && <Text label="Caucus konusu (İngilizce)" hint="Örnek: financing recycling in developing countries" value={topic} onChange={setTopic} />}
    <div className="grid2">{['mod', 'unmod', 'extend'].includes(kind) && <Select label={kind === 'extend' ? 'İlk caucus ne kadardı?' : 'Toplam süre'} value={total} onChange={setTotal} options={[5, 6, 8, 9, 10, 12, 15, 20].map(n => [String(n), `${n} dakika`])} />}
      {['mod', 'time'].includes(kind) && <Select label="Konuşma süresi" value={each} onChange={setEach} options={[[30, '30 saniye'], [45, '45 saniye'], [60, '1 dakika'], [90, '90 saniye'], [120, '2 dakika']].map(([n, t]) => [String(n), String(t)])} />}</div>
    <div role="status"><p className="say" lang="en">{m.say}</p><ul>{m.tips.map(t => <li key={t}>{t}</li>)}</ul></div>
    <div className="row"><Copy text={m.say}>Cümleyi kopyala</Copy></div></div>
}
const tools = { papers: Papers, speeches: Speeches, motion: MotionTool, resolutions: Resolutions, clause: ClauseBuilder, dossier: Dossier, symbols: SymbolTool, search: SearchTool, guide: GuidePage, qtbaSample: QtbaSample, analyser: Analyser, qtba: QtbaNotes, chairCases: ChairCases, day: DayFlow, hours: Hours, bag: Bag }

function View({ b }: { b: Block }) {
  switch (b.k) {
    case 'p': return <>{b.items.map(x => <p key={x}>{x}</p>)}</>
    case 'list': return <ul className="how">{b.items.map(x => <li key={x}>{x}</li>)}</ul>
    case 'steps': return <ol className="how">{b.items.map(x => <li key={x}>{x}</li>)}</ol>
    case 'check': return <div>{b.items.map(x => <label className="check" key={x}><input type="checkbox" />{x}</label>)}</div>
    case 'dl': return <dl className="list">{b.items.map(([a, c]) => <div key={a}><dt lang={b.en === 'dt' ? 'en' : undefined}>{a}</dt><dd lang={b.en === 'dd' ? 'en' : undefined}>{c}</dd></div>)}</dl>
    case 'compare': return <div className="compare">{b.items.map(x => <div key={x.bad}><p><b>Zayıf</b><span lang={x.en ? 'en' : undefined}>{x.bad}</span></p><p><b>Güçlü</b><span lang={x.en ? 'en' : undefined}>{x.good}</span></p><small>{x.why}</small></div>)}</div>
    case 'versus': return <div className="versus">{b.rows.map(([a, h, t]) => <div key={a}><h3>{a}</h3><p><b>Harvard</b>{h}</p><p><b>THIMUN</b>{t}</p></div>)}</div>
    case 'faq': return <div className="faq">{b.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    case 'tool': { const T = tools[b.id]; return <T /> }
  }
}

function BookPage({ b }: { b: Book }) {
  const { data, conf, update } = useStore()
  const track = trackOf(data.track, conf?.ruleset), split = b.sections.some(s => s.track), list = b.sections.filter(s => !s.track || s.track === track), at = hashPart(2)
  useEffect(() => { if (at) document.getElementById('r' + list.indexOf(b.sections[+at]))?.scrollIntoView() }, [at])
  const i = handbooks.indexOf(b), after = handbooks[i + 1]
  return <div className="learn"><div className="toc"><a href="#rehber">Bütün rehberler</a><h3>Bu rehberde</h3><ul>{list.map((s, n) => <li key={s.h}><button onClick={() => document.getElementById('r' + n)?.scrollIntoView()}>{s.h}</button></li>)}</ul></div>
    <article><h1>{b.title}</h1><p className="lead">{b.lead}</p>
      {split && <Tabs value={track} onChange={t => update(d => ({ ...d, track: t }))} options={tracks} />}
      {list.map((s, n) => <section id={'r' + n} key={s.h + track}><h2>{s.h}</h2>{s.blocks.map((x, k) => <View key={k} b={x} />)}</section>)}
      <div className="panel"><h2>Şimdi uygula</h2><ul className="links">{b.next.map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}</ul></div>
      <section><h2>Dayandığı kaynaklar</h2><ul>{b.sources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t}</a></li>)}</ul><p>Kurallar bu metinlerden Türkçe özetlendi. Yöntem ve öneriler bu site için yazıldı. Konferansının kendi belgesi farklı diyorsa o geçerlidir.</p></section>
      {after && <div className="row turn"><span /><a href={`#rehber/${after.id}`}>Sonraki: {after.title}</a></div>}</article></div>
}
const groups: [string, string[]][] = [['Konferans günü', ['ilkgun', 'gunluk', 'davranis']], ['Study guide', ['guide', 'qtba']], ['Araştırma ve yazma', ['arastirma', 'paper', 'kendin', 'karar']], ['Kürsüde ve oturumda', ['usul', 'acilis', 'motion', 'gsl', 'baskanlik']]]

export function Handbook() {
  const b = handbooks.find(x => x.id === location.hash.split('/')[1])
  if (b) return <BookPage b={b} />
  return <><h1>Yazma ve usul rehberleri</h1><p className="lead">Örnekler, kontrol listeleri ve kürsüde kullanacağın cümleler.</p>
    {groups.map(([t, ids]) => <section className="stage" key={t}><div><h2>{t}</h2></div><ul className="lessons">{ids.map(id => { const x = handbooks.find(y => y.id === id)!; return <li key={id}><a href={`#rehber/${id}`}>{x.title}</a><p>{x.about}</p></li> })}</ul></section>)}</>
}

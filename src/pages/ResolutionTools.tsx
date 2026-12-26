import { useState } from 'react'
import { resolutionSamples } from '../data/resolutions'
import { uid } from '../lib/logic'
import { buildClause, clauseVerbs, reviewResolution, type ClauseParts } from '../lib/review'
import { useStore } from '../lib/store'
import type { Conference } from '../lib/types'
import { Copy, Select, Tabs, Text } from '../ui'

export function Resolutions() {
  const [id, setId] = useState(resolutionSamples[0].id)
  const s = resolutionSamples.find(x => x.id === id)!, th = s.style === 'thimun'
  const row = (key: string, body: React.ReactNode, note: string) => <div key={key}><div lang="en">{body}</div><aside>{note}</aside></div>
  return <><p className="made"><b>Bu örnekler yapay zekâ yardımıyla hazırlandı.</b> Yapıyı ve fikri incele, maddeleri kararına alma. Harvard usulünde konferanstan önce yazılmış metin de kabul edilmez.</p>
    <Tabs value={id} onChange={setId} options={resolutionSamples.map(x => [x.id, x.tab])} /><p>{s.about}</p>
    <div className="sample res">{row('head', <>{!th && <p className="center"><b>DRAFT RESOLUTION</b></p>}{s.head.map(([a, b]) => <p key={a}><b>{a}:</b> {b}</p>)}<p>{s.organ}</p></>, th ? 'Konu “Question of” diye yazılır. Co-submitter’lar alfabetik sıradadır. Komite adı büyük harflidir.' : 'Başlık ortada, komite ve konu solda. Metin organın adıyla başlar, sonrası tek bir uzun cümledir.')}
      {s.pre.map(x => row(x.text, <p><i>{x.phrase}</i> {x.text},</p>, x.note))}
      {s.op.map((x, i) => { const last = i === s.op.length - 1; return row(x.text, <><p>{i + 1}. <u>{x.phrase}</u> {x.text}</p>{x.subs && <ul>{x.subs.map((y, k) => <li key={y}>{String.fromCharCode(97 + k)}) {y}{k === x.subs!.length - 1 ? (last ? '.' : ';') : th ? '' : ';'}</li>)}</ul>}</>, x.note) })}</div>
    <p><b>Hangisi gerçek, hangisi örnek?</b> {s.real}</p></>
}

const empty: ClauseParts = { verb: 'Requests', who: '', what: '', how: '', money: '', when: '' }
const demo: ClauseParts = { verb: 'Requests', who: 'UNICEF', what: 'train 500 teachers in host towns', how: 'summer courses', money: 'voluntary contributions', when: 'two years' }
export function ClauseBuilder() {
  const { conf, setConf, say } = useStore()
  const [p, setP] = useState(empty)
  const set = (x: Partial<ClauseParts>) => setP({ ...p, ...x }), c = buildClause(p), ready = p.who.trim() && p.what.trim(), full = `${c.phrase} ${c.text};`
  return <div className="panel"><p>Soruları İngilizce ve kısa cevapla. Cümle aşağıda kurulur.</p>
    <div className="grid2"><Text label="Kim yapacak?" hint="Örnek: UNICEF, Member States" value={p.who} onChange={who => set({ who })} />
      <Select label="Ne kadar güçlü bir çağrı?" value={p.verb} onChange={verb => set({ verb })} options={clauseVerbs.map(([v, t]) => [v, `${v}: ${t}`])} />
      <Text label="Ne yapacak?" hint="Fiille başla. Örnek: train 500 teachers" value={p.what} onChange={what => set({ what })} />
      <Text label="Nasıl yapacak?" hint="Örnek: summer courses" value={p.how} onChange={how => set({ how })} />
      <Text label="Parası nereden gelecek?" hint="Örnek: voluntary contributions" value={p.money} onChange={money => set({ money })} />
      <Text label="Ne zamana kadar?" hint="Örnek: two years, 2030" value={p.when} onChange={when => set({ when })} /></div>
    <div role="status"><p className="say" lang="en">{full}</p>{c.missing.length ? <p><b>Henüz cevaplanmadı:</b> {c.missing.join(' ')} Hepsini tek maddeye koymak zorunda değilsin, ama kararın bir yerinde cevabı olsun.</p> : <p className="ok">✓ Beş sorunun da cevabı var.</p>}</div>
    <div className="row"><button onClick={() => setP(demo)}>Örnekle doldur</button><button onClick={() => setP(empty)}>Temizle</button>{ready && <Copy text={full}>Maddeyi kopyala</Copy>}
      {ready && conf && <button className="main" onClick={() => { setConf({ resolution: { ...conf.resolution, clauses: [...conf.resolution.clauses, { id: uid(), kind: 'op', phrase: c.phrase, text: c.text }] } }); setP(empty); say('Madde kararına eklendi. Yaz sayfasında görebilirsin.') }}>Kararıma ekle</button>}</div></div>
}

export function Review({ c }: { c: Conference }) {
  const list = reviewResolution(c)
  if (!c.resolution.clauses.length) return null
  return <section className="panel"><h2>Kararını gözden geçir</h2><div role="status">{list.length ? <ul className="how">{list.map((x, i) => <li key={i}>{x.at && <b>{x.at}: </b>}{x.text}</li>)}</ul> : <p className="ok">✓ Biçimde göze çarpan bir eksik yok.</p>}</div>
    <p><small>Bu liste biçime ve sık unutulan sorulara bakar. İngilizceni ve fikrini değerlendirmez, onun için bir arkadaşına okut.</small></p></section>
}

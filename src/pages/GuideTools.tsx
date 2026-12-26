import { useState } from 'react'
import { chairCases } from '../data/chairing'
import { guideSample, qtbaSample } from '../data/guideSample'
import { trackOf } from '../data/lessons'
import { uid } from '../lib/logic'
import { analyse, missing, qtbaParts, qtbaText, splitQuestions } from '../lib/qtba'
import { tLines } from '../i18n'
import { useStore } from '../lib/store'
import type { Qtba } from '../lib/types'
import { Area, Copy, Text } from '../ui'

export function GuidePage() {
  return <><p className="made"><b>Bu sayfa yapay zekâ yardımıyla, örnek olsun diye yazıldı.</b> Gerçek bir konferansın study guide’ı değildir. Sağdaki notlar okurken neyi fark etmen gerektiğini gösterir.</p>
    <div className="sample">{guideSample.map(x => <div key={x.h}><h4 lang="en">{x.h}</h4><p lang="en">{x.en}</p><aside><b>{x.mark}</b> {x.note}</aside></div>)}</div></>
}
export function QtbaSample() {
  return <><p className="made"><b>Bu örnek yapay zekâ yardımıyla hazırlandı.</b> Yöntemi incele, cümleleri kendi yazına alma. 2017 yasağı ve UNEP’in merkezi gerçektir, fon önerisi örnektir.</p>
    <p>Ülke Kenya, konu denizlerde plastik.</p><p className="say" lang="en">{qtbaSample.q}</p>
    <dl className="list">{qtbaSample.steps.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    <h3>Aynı cevap dört yerde</h3><dl className="list">{qtbaSample.uses.map(([a, b]) => <div key={a}><dt>{a}</dt><dd lang="en">{b}</dd></div>)}</dl></>
}

export function Analyser() {
  const [q, setQ] = useState('How can states reduce plastic waste without harming small businesses?'), r = analyse(q)
  return <div className="panel"><Text label="Sorunun İngilizcesi" value={q} onChange={setQ} /><div role="status">{!r ? <p>Study guide’ındaki bir soruyu yapıştır.</p> : <><p className="say">{r.type.name}</p><dl className="list"><div><dt>Ne istiyor?</dt><dd>{r.type.asks}</dd></div><div><dt>Cevaba başlangıç</dt><dd lang="en">{r.type.start}</dd></div><div><dt>Tuzak</dt><dd>{r.type.trap}</dd></div></dl>
    {r.many && <p>İçinde birden fazla soru var. Ayır ve her birine ayrı cevap yaz.</p>}{r.hints.length > 0 && <ul>{r.hints.map(h => <li key={h}>{h}</li>)}</ul>}</>}</div><p><small>Tür, sorudaki kalıplara bakılarak bulunur. Emin olmadığında soruyu kendin oku.</small></p></div>
}

export function QtbaNotes() {
  const { conf, setConf, remove, data } = useStore()
  const [local, setLocal] = useState<Qtba[]>([]), [text, setText] = useState('')
  const list = conf ? conf.qtba ?? [] : local, set = (l: Qtba[]) => (conf ? setConf({ qtba: l }) : setLocal(l))
  const found = splitQuestions(text).filter(q => !list.some(x => x.q === q)), full = list.filter(x => !missing(x).length).length
  const drop = (x: Qtba) => (conf ? remove('Soru silindi.', d => ({ ...d, conferences: d.conferences.map(c => (c.id === conf.id ? { ...c, qtba: list.filter(y => y.id !== x.id) } : c)) })) : set(list.filter(y => y.id !== x.id)))
  return <><p>{conf ? `Cevapların bu cihazda, ${conf.country || 'ülken'} çalışmanda saklanır.` : data.conferences.length === 0 && <>Henüz ülke seçmedin, yazdıkların sayfadan çıkınca silinir. Saklamak için önce <a href="#panel">ülke ve konu seç</a>.</>}</p>
    <div className="panel"><Area label="Soruları yapıştır" hint="Her soru ayrı satırda ya da numaralı olsun." rows={4} value={text} onChange={setText} />
      <div className="row"><button className="main" disabled={!found.length} onClick={() => { set([...list, ...found.map(q => ({ id: uid(), q, stance: '', why: '', who: '', how: '', proof: '' }))]); setText('') }}>{found.length > 1 ? `${found.length} soruyu ekle` : 'Soruyu ekle'}</button></div></div>
    {list.length > 0 && <><p role="status"><b>{list.length} sorudan {full} tanesi tamam.</b></p><div className="faq">{list.map((x, i) => { const r = analyse(x.q), gaps = missing(x); return <details key={x.id}><summary>{i + 1}. {x.q} {gaps.length ? `(${5 - gaps.length}/5)` : '✓'}</summary>
      {r && <p><b>{r.type.name}.</b> {r.type.asks}</p>}{qtbaParts.map(([k, t, h]) => <Area key={k} label={t} hint={h} rows={2} value={x[k]} onChange={v => set(list.map(y => (y.id === x.id ? { ...y, [k]: v } : y)))} />)}
      <p role="status">{gaps.length ? `Eksik: ${gaps.join(', ')}` : 'Beş parça da var. Şimdi yüksek sesle 30 saniyede anlatmayı dene.'}</p><div className="row"><button onClick={() => drop(x)}>Soruyu sil</button></div></details> })}</div>
      <div className="row"><Copy main text={tLines(qtbaText(list))}>Cevaplarımı kopyala</Copy></div></>}</>
}

export function ChairCases() {
  const { data, conf } = useStore(), list = chairCases[trackOf(data.track, conf?.ruleset)]
  const [i, setI] = useState(0), [pick, setPick] = useState<number | null>(null)
  const c = list[i % list.length]
  return <div className="panel"><p>Durum {(i % list.length) + 1} / {list.length}</p><h3>{c.s}</h3><p>Sen kürsüdesin. Ne yaparsın?</p>
    <div className="opts">{c.options.map(([o], k) => <button key={o} aria-pressed={pick === k} onClick={() => setPick(k)}>{o}</button>)}</div>
    {pick !== null && <div role="status"><p><b>{pick === c.best ? 'Bu durumda en uygunu bu.' : 'Daha iyi bir yol var.'}</b> {c.options[pick][1]}</p>{pick !== c.best && <p><b>Şunu dene:</b> {c.options[c.best][0]} {c.options[c.best][1]}</p>}<div className="row"><button className="main" onClick={() => { setPick(null); setI(i + 1) }}>Sonraki durum</button></div></div>}</div>
}

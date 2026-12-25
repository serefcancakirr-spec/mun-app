import { useState } from 'react'
import { committees } from '../data/committees'
import { findCountry } from '../data/countries'
import { op, pre, securityCouncilOnly } from '../data/phrases'
import { questions } from '../data/questions'
import { rulesets } from '../data/rules'
import { resolutionParts, resolutionText, speechSeconds, uid, words } from '../lib/logic'
import { useStore } from '../lib/store'
import type { Clause, Conference } from '../lib/types'
import { Area, Copy, Tabs, Text, Timer } from '../ui'

function Resolution({ c }: { c: Conference }) {
  const { setConf, remove } = useStore()
  const r = c.resolution, com = committees.find(x => x.id === c.committee) ?? committees[0]
  const set = (p: Partial<typeof r>) => setConf({ resolution: { ...r, ...p } })
  const change = (id: string, p: Partial<Clause>) => set({ clauses: r.clauses.map(x => (x.id === id ? { ...x, ...p } : x)) })
  const move = (id: string, by: number) => {
    const kind = r.clauses.find(x => x.id === id)!.kind, same = r.clauses.filter(x => x.kind === kind), i = same.findIndex(x => x.id === id)
    if (!same[i + by]) return
    ;[same[i], same[i + by]] = [same[i + by], same[i]]
    set({ clauses: [...r.clauses.filter(x => x.kind !== kind), ...same] })
  }
  const group = (kind: Clause['kind'], title: string, list: string[]) => <><h3>{title}</h3>{r.clauses.filter(x => x.kind === kind).map(x => <div className="clause" key={x.id}>
    <select aria-label="Kalıp" value={x.phrase} onChange={e => change(x.id, { phrase: e.target.value })}>{[...new Set([x.phrase, ...list])].map(p => <option key={p}>{p}</option>)}</select>
    <textarea aria-label="Madde metni" rows={3} value={x.text} onChange={e => change(x.id, { text: e.target.value })} />
    <div className="row"><button onClick={() => move(x.id, -1)}>Yukarı</button><button onClick={() => move(x.id, 1)}>Aşağı</button><button onClick={() => remove('Madde silindi.', d => ({ ...d, conferences: d.conferences.map(y => (y.id === c.id ? { ...y, resolution: { ...y.resolution, clauses: y.resolution.clauses.filter(z => z.id !== x.id) } } : y)) }))}>Sil</button></div></div>)}
    <button onClick={() => set({ clauses: [...r.clauses, { id: uid(), kind, phrase: list[0], text: '' }] })}>Madde ekle</button></>
  const p = resolutionParts(r.clauses)
  return <div className="cols"><section>
    {rulesets[c.ruleset].noPrewriting && <p className="warn">Bu bölüm biçim alıştırması içindir. {rulesets[c.ruleset].name} önceden yazılmış belge kabul etmez.</p>}
    <Text label="Kararın konusu (İngilizce)" value={r.title} onChange={title => set({ title })} />
    <Text label="Sponsorlar" hint="Kararı yazan ülkeler" value={r.sponsors} onChange={sponsors => set({ sponsors })} />
    <Text label="İmzacılar" hint="Tartışılmasını isteyen ülkeler. Desteklemek zorunda değiller." value={r.signatories} onChange={signatories => set({ signatories })} />
    {group('pre', 'Giriş maddeleri: neden?', pre)}
    {group('op', 'Karar maddeleri: ne yapılacak?', op.filter(x => c.committee === 'SC' || !securityCouncilOnly.includes(x)))}</section>
    <section><h2>Önizleme</h2><div className="paper" lang="en"><p className="center"><b>DRAFT RESOLUTION</b></p>
      <p><b>Committee:</b> {com.short}<br /><b>Topic:</b> {r.title}<br /><b>Sponsors:</b> {r.sponsors}<br /><b>Signatories:</b> {r.signatories}</p><p>The {com.organ},</p>
      {p.pre.map((x, i) => <p key={i}><i>{x.phrase}</i> {x.text}{x.end}</p>)}<ol>{p.op.map((x, i) => <li key={i}><u>{x.phrase}</u> {x.text}{x.end}</li>)}</ol></div>
      {!r.clauses.length && <p>Soldan madde ekledikçe noktalama ve numaralar kendiliğinden düzenlenir.</p>}
      <div className="row"><Copy text={resolutionText(c, com.short, com.organ)}>Metni kopyala</Copy></div></section></div>
}

export function Write() {
  const { conf, setConf } = useStore()
  const c = conf as Conference
  const [tab, setTab] = useState<'paper' | 'speech' | 'res'>('paper')
  const rs = rulesets[c.ruleset], com = committees.find(x => x.id === c.committee), en = findCountry(c.country).en
  const setPaper = (i: number, v: string) => setConf({ paper: c.paper.map((x, n) => (n === i ? v : x)) })
  const count = words(c.paper.slice(0, 3).join(' '))
  return <><h1>Yaz</h1>
    {rs.aiBanned && <p className="warn"><b>{rs.name} yapay zekâyı yasaklıyor.</b> Hazırlık dahil bütün metinleri kendin yaz. Cezası diskalifiye olabilir.</p>}
    <Tabs value={tab} onChange={setTab} options={[['paper', 'Position paper'], ['speech', 'Konuşma'], ['res', 'Karar']]} />
    {tab === 'paper' && <div className="cols"><section>{rs.paper.map((p, i) => <Area key={p.title} label={p.title} hint={p.hint} value={c.paper[i] ?? ''} onChange={v => setPaper(i, v)} />)}<Area label="Kaynaklar" rows={4} value={c.paper[3] ?? ''} onChange={v => setPaper(3, v)} />
      <p>{count} kelime. Tek satır aralıklı bir sayfa yaklaşık 500 kelimedir.</p><div className="row"><Copy main text={`Committee: ${com?.short}\nTopic: ${c.keywords}\nCountry: ${en}\n\n${c.paper.slice(0, 3).join('\n\n')}\n\nReferences\n${c.paper[3]}`}>Position paper’ı kopyala</Copy></div></section>
      <section><h2>Notların</h2>{c.notes.length ? [...c.notes].sort((a, b) => a.q - b.q).map(n => <div className="note" key={n.id}><small>{questions[n.q]?.short}</small><h3>{n.title}</h3><p>{n.claim}</p></div>) : <p>Henüz not yok. <a href="#arastir">Araştırmaya</a> başlarsan notların burada, yazdığın yerin yanında durur.</p>}</section></div>}
    {tab === 'speech' && <div className="cols"><section><Area label="Konuşman (İngilizce)" rows={13} value={c.speech} onChange={speech => setConf({ speech })} />
      <p>{words(c.speech)} kelime, yaklaşık {speechSeconds(c.speech)} saniye. Süren {rs.speechSeconds} saniye.{speechSeconds(c.speech) > rs.speechSeconds && <b> Biraz kısalt.</b>}</p>
      <h3>Sıra</h3><ol><li>Dikkat çek: bir sayı, olay ya da soru.</li><li>Ülkenin tutumunu söyle.</li><li>En çok iki somut çözüm öner.</li><li>Kimlerle çalışmak istediğini söyle.</li></ol></section>
      <section><Timer seconds={rs.speechSeconds}><p>Prova süresi</p></Timer><h3>Kürsü kalıpları</h3><ul lang="en"><li>Honorable Chair, distinguished delegates,</li><li>The delegation of {en} firmly believes that…</li><li>{en} would like to draw the committee’s attention to…</li><li>{en} yields the remainder of its time to the Chair.</li></ul></section></div>}
    {tab === 'res' && <Resolution c={c} />}</>
}

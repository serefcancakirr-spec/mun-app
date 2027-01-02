import { useState } from 'react'
import { committees, paperName } from '../data/committees'
import { findCountry } from '../data/countries'
import { op, pre } from '../data/phrases'
import { questionsFor } from '../data/roles'
import { rulesets } from '../data/rules'
import { resolutionParts, resolutionText, submitterNames, speechSeconds, uid, words, hashPart } from '../lib/logic'
import { addSub, councilOnly } from '../lib/review'
import { useStore } from '../lib/store'
import type { Clause, Conference } from '../lib/types'
import { specialOf } from '../data/special'
import { BillWrite, BriefWrite, Orders } from './SpecialWrite'
import { Review } from './ResolutionTools'
import { Area, Copy, Tabs, Text, Timer } from '../ui'

const speechLines = {
  kriz: ['Colleagues, we do not have much time.', 'I can offer [people / money / information] today.', 'If we wait, we will lose [place].', 'I ask this cabinet to act before [time].'],
  senato: ['Madam President, I rise to speak on behalf of the people of [state].', 'This bill does one simple thing: [purpose].', 'It will help families in every state.', 'I urge my colleagues on both sides to vote yea, and I yield the floor.'],
  roma: ['Conscript fathers, I speak for the safety of the Republic.', 'You all know what is happening in [place].', 'I propose that the Senate decree [action].', 'Those who agree, come to this side.'],
  temsil: ['Madam Speaker, I rise on behalf of the families in [district].', 'This bill does one simple thing: [purpose].', 'It costs [amount], and it will help [group].', 'I urge my colleagues to vote yes, and I yield back.'],
  mahkeme: ['May it please the Court.', 'This case is about one question: [issue].', '[Article] gives the answer, and the facts are clear.', 'We respectfully ask the Court to [request].'],
}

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
  const group = (kind: Clause['kind'], title: string, list: string[]) => <><h3 className="bg">{title}</h3>{r.clauses.filter(x => x.kind === kind).map(x => <div className="clause" key={x.id}>
    <select aria-label="Kalıp" value={x.phrase} onChange={e => change(x.id, { phrase: e.target.value })}>{[...new Set([x.phrase, ...list])].map(p => <option key={p}>{p}</option>)}</select>
    <textarea aria-label="Madde metni" rows={Math.max(3, x.text.split('\n').length + 2)} value={x.text} onChange={e => change(x.id, { text: e.target.value })} />
    <div className="row">{kind === 'op' && <button onClick={() => change(x.id, { text: addSub(x.text) })}>Alt madde ekle</button>}<button onClick={() => move(x.id, -1)}>Yukarı</button><button onClick={() => move(x.id, 1)}>Aşağı</button><button onClick={() => remove('Madde silindi.', d => ({ ...d, conferences: d.conferences.map(y => (y.id === c.id ? { ...y, resolution: { ...y.resolution, clauses: y.resolution.clauses.filter(z => z.id !== x.id) } } : y)) }))}>Sil</button></div></div>)}
    <button onClick={() => set({ clauses: [...r.clauses, { id: uid(), kind, phrase: list[0], text: '' }] })}>Madde ekle</button></>
  const p = resolutionParts(r.clauses, c.ruleset), thimun = c.ruleset === 'thimun', [first, second] = submitterNames(c.ruleset)
  return <div className="cols"><section>
    <Text label="Kararın konusu (İngilizce)" value={r.title} onChange={title => set({ title })} />
    <Text label={thimun ? 'Main submitter' : 'Sponsorlar'} hint={thimun ? 'Kararı sunan ve ilk konuşan delegasyon' : 'Kararı yazan ülkeler'} value={r.sponsors} onChange={sponsors => set({ sponsors })} />
    <Text label={thimun ? 'Co-submitters' : 'İmzacılar'} hint={thimun ? 'Kararı birlikte sunan delegasyonlar. Lahey 2026’da en az 20.' : 'Tartışılmasını isteyen ülkeler. Desteklemek zorunda değiller.'} value={r.signatories} onChange={signatories => set({ signatories })} />
    {group('pre', 'Giriş maddeleri: neden?', pre)}
    {group('op', 'Karar maddeleri: ne yapılacak?', op.filter(x => c.committee === 'SC' || !councilOnly(c.ruleset).includes(x)))}</section>
    <section><h2>Önizleme</h2><div className="paper" lang="en"><p className="center"><b>DRAFT RESOLUTION</b></p>
      <p><b>Committee:</b> {paperName(com)}<br /><b>Topic:</b> {r.title}<br /><b>{first}:</b> {r.sponsors}<br /><b>{second}:</b> {r.signatories}</p><p>The {com.organ},</p>
      {p.pre.map((x, i) => <p key={i}><i>{x.phrase}</i> {x.text}{x.end}</p>)}<ol>{p.op.map((x, i) => <li key={i}><u>{x.phrase}</u> {x.text}{x.end}</li>)}</ol></div>
      {!r.clauses.length && <p>Soldan madde ekledikçe noktalama ve numaralar kendiliğinden düzenlenir.</p>}
      <div className="row"><Copy text={resolutionText(c, paperName(com), com.organ)}>Metni kopyala</Copy></div><Review c={c} /></section></div>
}

export function Write() {
  const { conf, setConf } = useStore()
  const c = conf as Conference
  const sp = specialOf(c.committee), questions = questionsFor(c.committee)
  const asked = ({ paper: 'paper', konusma: 'speech', karar: 'res' } as const)[hashPart()]
  const [tab, setTab] = useState<'paper' | 'speech' | 'res' | 'order' | 'bill' | 'brief'>(asked && !(sp === 'mahkeme' && asked !== 'speech') && !(asked === 'res' && sp && sp !== 'senato' && sp !== 'temsil') ? asked : sp === 'kriz' ? 'order' : sp === 'mahkeme' ? 'brief' : sp ? 'bill' : 'paper')
  const rs = rulesets[c.ruleset], com = committees.find(x => x.id === c.committee), en = findCountry(c.country).en
  const setPaper = (i: number, v: string) => setConf({ paper: c.paper.map((x, n) => (n === i ? v : x)) })
  const count = words(c.paper.slice(0, 3).join(' '))
  return <><h1>Yaz</h1>
    <Tabs value={tab} onChange={setTab} options={sp === 'mahkeme' ? [['brief', 'Memorial ya da görüş'], ['speech', 'Konuşma']] : sp === 'kriz' ? [['order', 'Directive ve notlar'], ...(c.committee === 'PCC' ? [['bill', 'Yasa tasarısı'] as ['bill', string]] : []), ['speech', 'Konuşma'], ['paper', 'Position paper']] : sp === 'senato' || sp === 'temsil' ? [['bill', 'Yasa tasarısı'], ['speech', 'Konuşma'], ['paper', 'Position paper'], ['res', 'Karar']] : sp ? [['bill', 'Senato kararı'], ['order', 'Gizli notlar'], ['speech', 'Konuşma'], ['paper', 'Position paper']] : [['paper', 'Position paper'], ['speech', 'Konuşma'], ['res', 'Karar']]} />
    <p>{tab === 'order' ? <><a href="#ogren/directive">Directive nasıl yazılır, oku</a>.</> : tab === 'brief' ? <><a href="#ogren/dilekce">Memorial ve görüş nasıl yazılır, oku</a>.</> : tab === 'bill' ? <><a href={sp === 'roma' ? '#ogren/roma' : '#ogren/tasari'}>{sp === 'roma' ? 'Roma Senatosu dersini aç' : 'Tasarının bölümlerini öğren'}</a>.</> : tab === 'paper' ? <><a href="#rehber/paper">Örnek yazılara bak</a> ya da <a href="#rehber/kendin">kendi cümlelerinle yazmayı öğren</a>.</> : tab === 'speech' ? <><a href="#rehber/acilis">Üç örnek konuşmayı incele</a>.</> : <><a href="#rehber/karar">Örnek kararlara ve madde kurma aracına bak</a>.</>}</p>
    {tab === 'paper' && <div className="cols"><section>{rs.paper.map((p, i) => <Area key={p.title} label={p.title} hint={p.hint} value={c.paper[i] ?? ''} onChange={v => setPaper(i, v)} />)}<Area label="Kaynaklar" rows={4} value={c.paper[3] ?? ''} onChange={v => setPaper(3, v)} />
      <p>{count} kelime. Tek satır aralıklı bir sayfa yaklaşık 500 kelimedir.</p><div className="row"><Copy main text={`Committee: ${paperName(com)}\nTopic: ${c.agenda?.trim() || c.keywords}\n${sp ? 'Role' : 'Country'}: ${en}\n\n${c.paper.slice(0, 3).join('\n\n')}\n\nReferences\n${c.paper[3]}`}>Position paper’ı kopyala</Copy></div></section>
      <section><h2>Notların</h2>{c.notes.length ? [...c.notes].sort((a, b) => a.q - b.q).map(n => <div className="note" key={n.id}><small>{questions[n.q]?.short}</small><h3>{n.title}</h3><p>{n.claim}</p></div>) : <p>Henüz not yok. <a href="#arastir">Araştırmaya</a> başlarsan notların burada, yazdığın yerin yanında durur.</p>}</section></div>}
    {tab === 'speech' && <div className="cols"><section><Area label="Konuşman (İngilizce)" rows={13} value={c.speech} onChange={speech => setConf({ speech })} />
      <p>{words(c.speech)} kelime, yaklaşık {speechSeconds(c.speech)} saniye. Süren {rs.speechSeconds} saniye.{speechSeconds(c.speech) > rs.speechSeconds && <b> Biraz kısalt.</b>}</p>
      <h3>Sıra</h3><ol><li>Dikkat çek: bir sayı, olay ya da soru.</li><li>{sp ? 'Kim olduğunu ve ne istediğini söyle.' : 'Ülkenin tutumunu söyle.'}</li><li>En çok iki somut çözüm öner.</li><li>Kimlerle çalışmak istediğini söyle.</li></ol></section>
      <section><Timer seconds={rs.speechSeconds}><p>Prova süresi</p></Timer><p><a href="#prova">Sesini kaydederek prova yap</a></p><h3>Kürsü kalıpları</h3>{sp ? <ul lang="en">{speechLines[sp].map(x => <li key={x}>{x}</li>)}</ul> : <ul lang="en"><li>Honorable Chair, distinguished delegates,</li><li>The delegation of {en} firmly believes that…</li><li>{en} would like to draw the committee’s attention to…</li><li>{c.ruleset === 'thimun' ? `${en} yields the floor to the Chair.` : `${en} yields the remainder of its time to the Chair.`}</li></ul>}</section></div>}
    {tab === 'order' && <Orders c={c} />}{tab === 'bill' && <BillWrite c={c} />}{tab === 'brief' && <BriefWrite c={c} />}
    {tab === 'res' && <Resolution c={c} />}</>
}

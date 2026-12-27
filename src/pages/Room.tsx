import { useEffect, useState } from 'react'
import { committees } from '../data/committees'
import { countries, findCountry } from '../data/countries'
import { needsFor, type Need } from '../data/room'
import { specialNeeds, specialOf, speak, type Special } from '../data/special'
import { shareResult, type SenateVote } from '../lib/special'
import { ruleDetails } from '../data/ruleDetails'
import { defaultRuleset, rulesets, type RulesetId } from '../data/rules'
import { getLang, locale, t as tr, tLines } from '../i18n'
import { hashPart, uid, voteResult } from '../lib/logic'
import { motion } from '../lib/motion'
import { keepAwake } from '../lib/native'
import { canAbstain, majority, stances, type Roll, type RoomNote, type Stance, type VoteKind } from '../lib/room'
import { sentences } from '../lib/speech'
import { useStore } from '../lib/store'
import { Copy, Field, Select, Tabs, Timer } from '../ui'

type Pane = 'soyle' | 'sure' | 'not' | 'oy'
const panes: [Pane, string, string][] = [['soyle', 'Söyle', 'M4 5h16v11h-9l-5 4v-4H4z'], ['sure', 'Süre', 'M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 4v4l3 2M9 2h6'], ['not', 'Not', 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'], ['oy', 'Oy', 'M4 12h16v8H4zM8 12V4h8v8M10 8l2 2 3-4']]

function Say({ rules, toVote }: { rules: RulesetId; toVote: () => void }) {
  const { conf } = useStore(), en = conf ? findCountry(conf.country).en : 'Kenya'
  const [id, setId] = useState(() => hashPart()), [mins, setMins] = useState('10'), [each, setEach] = useState('45'), [topic, setTopic] = useState('')
  const sp = specialOf(conf?.committee), list = sp ? specialNeeds[sp] : needsFor(rules), n = list.find(x => x.id === id)
  const open = (x: Need) => { if (x.tool === 'vote') return toVote(); setId(x.id); scrollTo(0, 0) }
  if (!n) return <><h2>Ne istiyorsun?</h2><ul className="needs">{list.map(x => <li key={x.id}><button onClick={() => open(x)}>{x.t}</button></li>)}</ul></>
  const d = n.rule ? ruleDetails[rules][n.rule] : undefined, mod = n.id === 'konu'
  const built = n.tool === 'motion' ? motion(mod ? 'mod' : 'unmod', { country: en, topic, total: +mins, each: +each }) : null
  const lines: [string, string][] = built ? [[built.say, 'Bir kerede ve yüksek sesle söyle.']] : n.lines
  return <><h2>{n.t}</h2>
    {built && <div className="grid2">{mod && <Field label="Caucus konusu (İngilizce)">{i => <input id={i} value={topic} onChange={e => setTopic(e.target.value)} />}</Field>}
      <Select label="Toplam süre" value={mins} onChange={setMins} options={[5, 10, 15, 20].map(x => [String(x), `${x} dakika`])} />
      {mod && <Select label="Konuşma süresi" value={each} onChange={setEach} options={[['30', '30 saniye'], ['45', '45 saniye'], ['60', '1 dakika']]} />}</div>}
    <ul className="cards">{lines.map(([a, b]) => <li key={b}><p lang="en">{built ? a : speak(a, en, !!sp)}</p><small>{b}</small></li>)}</ul>
    {n.tip && <p>{n.tip}</p>}
    {d && <dl className="list"><div><dt>Ne zaman?</dt><dd>{d.when}</dd></div><div><dt>Başkan ne diyebilir?</dt><dd lang="en">{d.chair}</dd></div></dl>}
    <button className="main back" onClick={() => { setId(''); scrollTo(0, 0) }}>Geri dön</button></>
}

function Time({ rules }: { rules: RulesetId }) {
  const { conf } = useStore(), [sec, setSec] = useState(String(rulesets[rules].speechSeconds)), [show, setShow] = useState(false)
  const speech = conf?.speech.trim() ?? ''
  useEffect(keepAwake, [])
  return <><h2>Konuşma sayacı</h2><Tabs value={sec} onChange={setSec} options={['30', '45', '60', '90', '120'].map(x => [x, `${x} sn`])} />
    <Timer seconds={+sec} buzz />
    <p>Son on saniyede renk değişir. Destekleyen telefonlar titrer.</p>
    {speech ? <><div className="row"><button onClick={() => setShow(!show)}>{show ? 'Konuşmamı gizle' : 'Konuşmamı göster'}</button></div>{show && <div className="lines" lang="en">{sentences(speech).map((x, i) => <p key={i}>{x}</p>)}</div>}</>
      : <p><a href="#yaz">Konuşmanı yazarsan</a> burada, sayacın altında açılır.</p>}</>
}

const stanceNames: [Stance, string][] = [['', 'Yalnızca not'], ['evet', 'Destekliyor'], ['belirsiz', 'Kararsız'], ['hayir', 'Karşı']]
const useNotes = () => { const { data, conf } = useStore(), id = conf?.id ?? ''; return { id, notes: (data.room ?? []).filter(n => n.conf === id) } }

function Notes() {
  const { update, remove } = useStore(), { id, notes } = useNotes(), en = getLang() === 'en'
  const [country, setCountry] = useState(''), [stance, setStance] = useState<Stance>(''), [text, setText] = useState('')
  const who = !!specialOf(useStore().conf?.committee), name = (c: string) => (en ? findCountry(c).en : c), recent = [...new Set([...notes].reverse().map(n => n.country).filter(Boolean))].slice(0, 6)
  const can = !!text.trim() || (!!country.trim() && !!stance)
  const save = () => {
    const n: RoomNote = { id: uid(), conf: id, at: new Date().toISOString(), country: country.trim() && findCountry(country).tr, stance: country.trim() ? stance : '', text: text.trim() }
    update(d => ({ ...d, room: [...(d.room ?? []), n] })); setText(''); setStance(''); setCountry('')
  }
  const s = [...stances(notes)], time = (x: string) => new Date(x).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })
  const all = [...notes].map(n => [time(n.at), n.country, n.stance && stanceNames.find(x => x[0] === n.stance)![1], n.text].filter(Boolean).join(' | ')).join('\n')
  return <><h2>Hızlı not</h2><form onSubmit={e => { e.preventDefault(); if (can) save() }}>
    <Field label={who ? 'Kişi (boş kalabilir)' : 'Ülke (boş kalabilir)'}>{i => <><input id={i} list="room-countries" autoComplete="off" value={country} onChange={e => setCountry(e.target.value)} /><datalist id="room-countries">{!who && countries.map(x => <option key={x.code} value={en ? x.en : x.tr} />)}</datalist></>}</Field>
    {recent.length > 0 && <div className="tabs recent">{recent.map(c => <button type="button" key={c} aria-pressed={name(c) === country} onClick={() => setCountry(name(c) === country ? '' : name(c))}>{name(c)}</button>)}</div>}
    {country.trim() && <div className="tabs">{stanceNames.map(([v, l]) => <button type="button" key={v} aria-pressed={v === stance} onClick={() => setStance(v)}>{l}</button>)}</div>}
    <Field label="Not">{i => <textarea id={i} rows={2} value={text} onChange={e => setText(e.target.value)} />}</Field>
    <button className="main back" disabled={!can}>Notu kaydet</button></form>
    {s.length > 0 && <><h3>Kim nerede duruyor?</h3><dl className="list sides3">{stanceNames.slice(1).map(([v, l]) => { const c = s.filter(x => x[1] === v).map(x => name(x[0])); return <div key={v}><dt>{l} ({c.length})</dt><dd>{c.join(', ') || '–'}</dd></div> })}</dl></>}
    {notes.length > 0 && <><h3>Notlarım</h3>{[...notes].reverse().map(n => <div className="note" key={n.id}><small>{[time(n.at), name(n.country)].filter(Boolean).join(' ')}</small>{n.stance && <b>{stanceNames.find(x => x[0] === n.stance)![1]}</b>}{n.text && <p>{n.text}</p>}<button onClick={() => remove('Not silindi.', d => ({ ...d, room: d.room?.filter(x => x.id !== n.id) }))}>Sil</button></div>)}
      <div className="row"><Copy text={tLines(all)}>Bütün notları kopyala</Copy></div></>}</>
}

const kinds: [VoteKind, string][] = [['usul', 'Bir öneri'], ['degisiklik', 'Bir değişiklik'], ['karar', 'Bir karar']]
const senateKinds: [SenateVote, string][] = [['cloture', 'Tartışmayı bitirme'], ['yasa', 'Yasa ya da değişiklik'], ['veto', 'Anlaşma ya da veto aşma']]
const houseKinds: [SenateVote, string][] = [['yasa', 'Yasa ya da değişiklik'], ['veto', 'Kuralları askıya alma ya da veto aşma']]
const voteCopy: Record<Special, { h: string; b: string; p: string; note?: string }> = {
  kriz: { h: 'Directive oylaması', b: 'Kişisel ve ortak directive oylanmaz', p: 'Yalnızca komite directive’i oylanır. Bazı konferanslar çoğunluğu yeterli bulur, bazıları herkesin kabul etmesini bekler. Başkana sor.' },
  senato: { h: 'Neye oy veriliyor?', b: 'Yea ya da nay', p: 'Yea evet, nay hayır demektir.', note: 'Oranlar gerçek Senato’nun çoğunluklarından alındı: 60/100, yarıdan fazla ve üçte iki. Konferansın başka bir oran kullanıyorsa onu esas al.' },
  roma: { h: 'Senato oylaması', b: 'Desteklediğin tarafa geç', p: 'Komiten plaka kaldırarak oyluyorsa başkanı izle. Tribün veto edebilir.' },
  temsil: { h: 'Neye oy veriliyor?', b: 'Yea ya da nay, aye ya da no', p: 'ABD’de yea ve nay, İngiltere’de aye ve no denir. Komiten hangisini kullanıyorsa onu söyle.', note: 'Üçte iki oranı ABD Temsilciler Meclisi’ne aittir. Başka bir mecliste kılavuzundaki oranı esas al.' },
  mahkeme: { h: 'Yargıçların oylaması', b: 'Yalnızca yargıçlar oy verir', p: 'Her soru ayrı oylanır. Avukatlar bu sırada salonda bulunmaz ya da dinler.', note: 'Eşitlikte ICJ’de başkanın oyu belirler. ABD Yüksek Mahkemesi’nde alt mahkemenin kararı geçerli kalır.' },
}
/** Ülke yerine kişilerin oy verdiği komiteler */
function SpecialVote({ sp }: { sp: Special }) {
  const { notes } = useNotes(), side = [...stances(notes).values()], [kind, setKind] = useState<SenateVote>('yasa'), v = voteCopy[sp], kinds = sp === 'senato' ? senateKinds : sp === 'temsil' ? houseKinds : null
  const [yes, setYes] = useState(side.filter(x => x === 'evet').length), [no, setNo] = useState(side.filter(x => x === 'hayir').length), r = shareResult(yes, no, kinds ? kind : 'yasa')
  const step = (label: string, v: number, set: (n: number) => void) => <div className="stepper"><span>{label}</span><button aria-label={`${tr(label)} −1`} disabled={!v} onClick={() => set(v - 1)}>−</button><output>{v}</output><button aria-label={`${tr(label)} +1`} onClick={() => set(v + 1)}>+</button></div>
  return <><h2>{v.h}</h2>{kinds && <Tabs value={kind} onChange={setKind} options={kinds} />}
    <div className="verdict"><b>{v.b}</b><p>{v.p}</p></div>
    <h3>{sp === 'mahkeme' ? 'Çoğunluk ne diyor?' : 'Geçer mi?'}</h3>{step('Evet', yes, setYes)}{step('Hayır', no, setNo)}
    <div role="status"><p className="say">{r.pass ? 'Yeterli oy var' : 'Şu an geçmez'}</p><p>{yes + no === 0 ? 'Oyları gir, gereken sayıyı hesaplayalım.' : `Verilen ${yes + no} oydan en az ${r.need} evet gerekir.`} {sp === 'senato' && kind === 'yasa' && yes === no && yes > 0 && 'Eşitlikte başkan yardımcısı belirler. Komitende bu rol kimde, sor.'}</p></div>
    {v.note && <p><small>{v.note}</small></p>}
    {sp === 'kriz' && no > 0 && <p>Hayır diyenlere neyin değişmesi gerektiğini sor. Küçük bir düzeltme oybirliği getirebilir.</p>}</>
}

function Vote({ rules }: { rules: RulesetId }) {
  const { data, conf, update } = useStore(), { notes } = useNotes()
  const [kind, setKind] = useState<VoteKind>('karar'), roll: Roll = data.roll ?? ''
  const side = [...stances(notes).values()], start = { yes: side.filter(x => x === 'evet').length, no: side.filter(x => x === 'hayir').length }
  const [yes, setYes] = useState(start.yes), [no, setNo] = useState(start.no)
  const abstain = canAbstain(kind, rules, roll), rule = majority(kind, rules), r = voteResult(yes, no, rule), second = rules === 'thimun' && kind === 'usul', council = committees.find(x => x.id === conf?.committee)?.short === 'UNSC' && kind !== 'usul'
  const step = (label: string, v: number, set: (n: number) => void) => <div className="stepper"><span>{label}</span><button aria-label={`${tr(label)} −1`} disabled={!v} onClick={() => set(v - 1)}>−</button><output>{v}</output><button aria-label={`${tr(label)} +1`} onClick={() => set(v + 1)}>+</button></div>
  return <><h2>Neye oy veriliyor?</h2><Tabs value={kind} onChange={setKind} options={kinds} />
    {rules !== 'thimun' && kind !== 'usul' && <><h3>Yoklamada ne dedin?</h3><Tabs value={roll} onChange={v => update(d => ({ ...d, roll: v }))} options={[['present', 'Present'], ['voting', 'Present and voting'], ['', 'Hatırlamıyorum']]} /></>}
    {second ? <div className="verdict"><b>Plaka kaldırma, söyle</b><p>THIMUN’da öneriler çoğunlukla oylanmaz. Destekliyorsan “Second!”, karşıysan “Objection!” dersin.</p></div>
      : <div className="verdict" role="status"><b>{abstain === null ? 'Evet, hayır ya da belki çekimser' : abstain ? 'Evet, hayır ya da çekimser' : 'Evet ya da hayır'}</b>
        <p>{abstain === null ? '“Present and voting” dediysen çekimser kalamazsın. Emin değilsen evet ya da hayır de.' : abstain ? 'Çekimser oylar sonuca katılmaz.' : kind === 'usul' ? 'Öneri oylamasında çekimser kalınmaz.' : '“Present and voting” dediğin için çekimser kalamazsın.'}</p></div>}
    {!second && <><ol className="talk"><li><b lang="en">All those in favor?</b><div><p>Evet diyorsan plakanı kaldır.</p></div></li><li><b lang="en">All those opposed?</b><div><p>Hayır diyorsan plakanı kaldır.</p></div></li>{abstain !== false && <li><b lang="en">Any abstentions?</b><div><p>Çekimsersen plakanı kaldır.</p></div></li>}</ol>
      <h3>Geçer mi?</h3>{start.yes + start.no > 0 && <p>Sayılar Not bölümünde işaretlediğin ülkelerle başladı.</p>}{step('Evet', yes, setYes)}{step('Hayır', no, setNo)}
      {council ? <div role="status"><p className="say">{yes < 9 ? 'Şu an geçmez' : 'Daimî üyeler karşı değilse geçer'}</p><p>Güvenlik Konseyi’nde en az dokuz evet gerekir. Çin, Fransa, Rusya, Birleşik Krallık ya da ABD hayır derse karar düşer. Komitenin bu kuralı uygulayıp uygulamadığını başkana sor.</p></div>
        : <div role="status"><p className="say">{r.pass ? 'Kabul edilir' : 'Şu an geçmez'}</p><p>{rule === 'twoThirds' ? 'Bütün sponsorların kabul etmediği değişiklik için evet, hayırın en az iki katı olmalı.' : 'Evet sayısı hayırdan fazla olmalı.'} {!r.pass && `${-r.gap} evet daha gerekiyor.`}</p></div>}
      {rules === 'una' && <p><small>UNA-USA tarzında kurallar konferansa göre değişir. Emin değilsen başkana sor.</small></p>}</>}</>
}

export function Room() {
  const { data, conf } = useStore(), [pane, setPane] = useState<Pane>('soyle')
  const rules = conf?.ruleset ?? (data.track === 'thimun' ? 'thimun' : defaultRuleset)
  const sp = specialOf(conf?.committee)
  const go = (p: Pane) => { setPane(p); scrollTo(0, 0) }
  return <div className="room"><div className="roomtop"><h1>Oturum modu</h1><p>{[conf?.country, sp ? committees.find(x => x.id === conf?.committee)!.short : rulesets[rules].name].filter(Boolean).map(x => tr(x!)).join(', ')}</p></div>
    {/* Sayaç, başka bölüme geçilince de işlesin diye hepsi açık kalır. */}
    <div hidden={pane !== 'soyle'}><Say rules={rules} toVote={() => go('oy')} /></div><div hidden={pane !== 'sure'}><Time rules={rules} /></div>
    <div hidden={pane !== 'not'}><Notes /></div>{pane === 'oy' && (sp ? <SpecialVote sp={sp} /> : <Vote rules={rules} />)}
    <p className="noprint"><small>Komitende telefon açılmıyorsa aynı cümleleri <a href="#kurallar">cep kartından</a> okuyabilirsin.</small></p>
    <nav className="roombar" aria-label="Oturum modu bölümleri">{panes.map(([p, n, icon]) => <button key={p} aria-pressed={p === pane} onClick={() => go(p)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>{n}</button>)}<a href="#oturum"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>Çık</a></nav></div>
}

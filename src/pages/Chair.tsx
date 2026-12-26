import { useRef, useState, type ReactNode } from 'react'
import { findCountry } from '../data/countries'
import { scripts, type Desk } from '../data/chairing'
import { defaultRuleset, rulesetOptions, rulesets, type RulesetId } from '../data/rules'
import { activity, isPermanent, maxExtension, motionIssues, outcome, slots, tallyText, type Vote, type VoteKind } from '../lib/chair'
import { canAbstain, emptyChair, motionOrder, parseSeats, rollCount, sortMotions, uid } from '../lib/logic'
import { getLang, locale, tLines } from '../i18n'
import { useStore } from '../lib/store'
import type { Chair, Doc, DocStatus, Motion, Presence, Seat } from '../lib/types'
import { Area, Copy, Select, Tabs, Text, Timer } from '../ui'

const g20 = 'Almanya, Amerika Birleşik Devletleri, Arjantin, Avustralya, Birleşik Krallık, Brezilya, Çin, Endonezya, Fransa, Güney Afrika, Güney Kore, Hindistan, İtalya, Japonya, Kanada, Meksika, Rusya, Suudi Arabistan, Türkiye'
const states: [Presence, string][] = [['absent', 'Yok'], ['present', 'Present'], ['voting', 'Present and voting']]
const thimunStates: [Presence, string][] = [['absent', 'Yok'], ['present', 'Burada']]
const docStates: DocStatus[] = ['Geldi', 'Düzeltilecek', 'Onaylandı', 'Tanıtıldı', 'Geçti', 'Düştü']
const speeches: [string, string][] = [['30', '30 saniye'], ['45', '45 saniye'], ['60', '1 dakika'], ['90', '1 dakika 30 saniye'], ['120', '2 dakika']]
const eachName = (s: number) => speeches.find(x => +x[0] === s)?.[1] ?? `${s} saniye`
const now = () => new Date().toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })
const digits = (v: string) => v.replace(/\D/g, '').slice(0, 3)
type Tab = 'roll' | 'list' | 'motion' | 'docs' | 'vote' | 'log'

/** Salona yansıtmak için tam ekran olabilen bölüm */
function Stage({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  return <div className="onstage" ref={box}>{children}{document.fullscreenEnabled && <button className="noprint" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen())?.catch(() => {})}>Tam ekran aç ya da kapat</button>}</div>
}
function Script({ desk, track }: { desk: Desk; track: 'hmun' | 'thimun' }) {
  return <details className="script"><summary>Kürsüden ne dersin?</summary><dl className="list">{scripts[track][desk].map(([en, tr]) => <div key={en}><dt lang="en">{en}</dt><dd>{tr}</dd></div>)}</dl></details>
}

function Votes({ here, thimun, canVote, docs, total, onSave }: { here: Seat[]; thimun: boolean; canVote: boolean; docs: Doc[]; total: number; onSave: (text: string, pass: boolean, doc?: string) => void }) {
  const [kind, setKind] = useState<VoteKind>('simple'), [mode, setMode] = useState<'each' | 'count' | 'roll'>('each')
  const [votes, setVotes] = useState<Record<string, Vote>>({}), [passed, setPassed] = useState<string[]>([])
  const [sum, setSum] = useState({ yes: '', no: '', abstain: '' }), [veto, setVeto] = useState(false), [doc, setDoc] = useState(''), [title, setTitle] = useState('')
  const clear = () => { setVotes({}); setPassed([]); setSum({ yes: '', no: '', abstain: '' }); setVeto(false) }
  const count = (v: Vote) => (mode === 'count' ? (v === 'pass' ? 0 : +sum[v]) : here.filter(s => votes[s.name] === v).length)
  const yes = count('yes'), no = count('no'), abs = count('abstain'), cast = yes + no + abs, waiting = here.length - cast
  const second = mode === 'roll' && here.length > 0 && here.every(s => votes[s.name]), started = mode === 'count' ? !!(sum.yes || sum.no) : waiting === 0
  const vetoes = mode === 'count' ? (veto ? ['sayımda işaretlendi'] : []) : here.filter(s => votes[s.name] === 'no' && isPermanent(s.name)).map(s => s.name)
  const r = outcome(yes, no, kind, vetoes)
  const bad = mode === 'count' && cast > here.length ? `Oy sayısı salondaki ${here.length} ülkeyi aşıyor. Yeniden say.` : mode === 'count' && kind === 'proc' && abs > 0 ? 'Usul oylamasında çekimser olmaz.' : ''
  const done = here.length > 0 && started && !bad && canVote
  const text = !here.length ? 'Önce yoklama al.' : bad || (!canVote ? 'Yeter sayı yok, oylama geçersiz.' : !started ? (second ? `İkinci tur: ${count('pass')} ülke şimdi evet ya da hayır demeli.` : `${waiting} oy bekleniyor.`) : `${r.pass ? 'Kabul edildi.' : 'Reddedildi.'} ${r.why}${mode === 'count' && waiting > 0 ? ` ${waiting} ülke oy vermedi${kind === 'proc' ? ', oysa usul oylamasında herkes oy verir' : ''}.` : ''}`)
  const options = (s: Seat): [Vote, string][] => {
    const base: [Vote, string][] = [['yes', 'Evet'], ['no', 'Hayır']], again = second && passed.includes(s.name)
    return again ? base : [...base, ...(kind !== 'proc' && (thimun || canAbstain(s.status)) ? [['abstain', 'Çekimser']] as [Vote, string][] : []), ...(mode === 'roll' ? [['pass', 'Geç']] as [Vote, string][] : [])]
  }
  const cast1 = (s: Seat, v: Vote) => { setVotes({ ...votes, [s.name]: v }); if (v === 'pass') setPassed([...passed, s.name]); else if (!second) setPassed(passed.filter(x => x !== s.name)) }
  const open = docs.filter(d => d.kind !== 'Working paper' && ['Onaylandı', 'Tanıtıldı', 'Geldi'].includes(d.status)), chosen = open.find(d => d.id === doc)
  return <><div className="grid2"><Select label="Oylama türü" value={kind} onChange={v => { setKind(v as VoteKind); if (v === 'proc' && mode === 'roll') setMode('each'); clear() }} options={[['simple', 'Karar ya da değişiklik, salt çoğunluk'], ...(thimun ? [] : [['twoThirds', 'Üçte iki gerektiren oylama'], ['proc', 'Usul oylaması, çekimser yok']] as [string, string][]), ['council', 'Güvenlik Konseyi kararı, 9 evet ve veto']]} />
      <Select label="Nasıl sayıyorsun?" value={mode} onChange={v => { setMode(v as typeof mode); clear() }} options={[['each', 'Ülke ülke işaretle'], ['count', 'Plakaları say, sayıyı yaz'], ...(thimun || kind === 'proc' ? [] : [['roll', 'Roll call vote, iki tur']] as [string, string][])]} /></div>
    {mode === 'roll' && <p>İlk turda evet, hayır, çekimser ya da “pass” denir. “Pass” diyenler ikinci turda yalnızca evet ya da hayır diyebilir.</p>}
    {kind === 'council' && total !== 15 && <p>Güvenlik Konseyi 15 üyelidir. Senin komitende {total} üye var, hesap yine dokuz evete göre yapılır.</p>}
    <Stage><div className={'result' + (done ? (r.pass ? ' pass' : ' fail') : '')} role="status"><b>{yes} evet, {no} hayır, {abs} çekimser{count('pass') > 0 && `, ${count('pass')} geçti`}</b><span>{text}</span></div></Stage>
    {mode === 'count' ? <div className="grid2">{([['yes', 'Evet sayısı'], ['no', 'Hayır sayısı'], ['abstain', 'Çekimser sayısı']] as const).map(([k, t]) => <Text key={k} label={t} inputMode="numeric" value={sum[k]} onChange={v => setSum({ ...sum, [k]: digits(v) })} />)}{kind === 'council' && <label className="check"><input type="checkbox" checked={veto} onChange={e => setVeto(e.target.checked)} />Daimî üyelerden biri hayır dedi</label>}</div>
      : <ul className="seats">{here.map(s => <li key={s.name}><b>{s.name}{kind === 'council' && isPermanent(s.name) && ' (daimî üye)'}</b><div className="tabs">{options(s).map(([v, t]) => <button key={v} aria-pressed={votes[s.name] === v} onClick={() => cast1(s, v)}>{t}</button>)}</div></li>)}</ul>}
    <div className="row"><button onClick={clear}>Oyları sıfırla</button></div>
    <div className="panel"><h2>Sonucu kaydet</h2><div className="grid2"><Select label="Ne oylandı?" value={chosen ? doc : ''} onChange={setDoc} options={[['', 'Başka bir şey'], ...open.map(d => [d.id, `${d.kind} ${d.name}`] as [string, string])]} />{!chosen && <Text label="Adı" placeholder="Örneğin caucus önerisi" value={title} onChange={setTitle} />}</div>
      <div className="row"><button className="main" disabled={!done || (!chosen && !title.trim())} onClick={() => { onSave(`${chosen ? `${chosen.kind} ${chosen.name}` : title.trim()}: ${yes} evet, ${no} hayır, ${abs} çekimser. ${r.pass ? 'Kabul edildi.' : 'Reddedildi.'}`, r.pass, chosen?.id); clear(); setDoc(''); setTitle('') }}>Kayda ekle ve sıfırla</button></div></div></>
}

export function ChairPage() {
  const { data, update, remove, conf, say } = useStore()
  const ch = data.chair, docs = ch.docs ?? [], log = ch.log ?? [], cau = ch.caucus
  const set = (p: Partial<Chair>) => update(d => ({ ...d, chair: { ...d.chair, ...p } }))
  const line = (text: string) => [...log, { id: uid(), at: now(), text }]
  const [tab, setTab] = useState<Tab>('roll')
  const [names, setNames] = useState(() => ch.seats.map(s => s.name).join('\n'))
  const [secs, setSecs] = useState('60')
  const [turn, setTurn] = useState(0)
  const [m, setM] = useState({ type: 'Moderated caucus', by: '', detail: '', mins: '10', each: '60' })
  const [d, setD] = useState({ kind: 'Resolution' as Doc['kind'], name: '', by: '' })
  const [mins, setMins] = useState({ open: '20', pro: '5', con: '5' })
  const rules = [ch.ruleset, conf?.ruleset].find(r => r && rulesets[r]) ?? defaultRuleset, thimun = rules === 'thimun', rs = rulesets[rules], track = thimun ? 'thimun' : 'hmun'
  const n = rollCount(ch.seats, rs.quorum), here = ch.seats.filter(s => s.status !== 'absent'), quiet = [...here].sort((a, b) => a.spoken - b.spoken)
  const bump = (who: string, k: 'spoken' | 'asked' | 'moved', by = 1) => ch.seats.map(s => (s.name === who ? { ...s, [k]: Math.max(0, (s[k] ?? 0) + by) } : s))
  const next = () => { const [who, ...queue] = ch.queue; set({ queue, seats: bump(who, 'spoken') }); setTurn(turn + 1) }
  const kinds = thimun ? ['Resolution', 'Amendment', 'Directive', 'Bill'] : ['Working paper', 'Resolution', 'Amendment', 'Directive', 'Bill']
  const pick = <Select label="Kurallar" value={rules} onChange={v => { set({ ruleset: v as RulesetId }); if (v === 'thimun' && d.kind === 'Working paper') setD({ ...d, kind: 'Resolution' }) }} options={rulesetOptions} />
  const guide = <p><a href="#rehber/baskanlik">Başkanlık rehberi</a>: hazırlık, ilk oturum, zor anlar ve durum alıştırması.</p>
  if (!ch.seats.length) return <><h1>Başkan masası</h1><p className="lead">Komiteni gir. Yoklama, konuşmacılar, öneriler, belgeler ve oylama tek yerden yürüsün.</p>{guide}
    <form className="panel" onSubmit={e => { e.preventDefault(); set({ seats: parseSeats(names) }) }}>{pick}<Area label="Ülkeler" hint="Her satıra bir ülke yaz ya da virgülle ayır." rows={8} value={names} onChange={setNames} /><div className="row"><button className="main" disabled={!parseSeats(names).length}>Komiteyi kur</button><button type="button" onClick={() => setNames(g20.split(', ').map(x => (getLang() === 'en' ? findCountry(x).en : x)).join('\n'))}>Örnek olarak G20 ülkelerini doldur</button></div></form></>

  const caucusKind = ['Moderated caucus', 'Unmoderated caucus', 'Extension'].includes(m.type), needsEach = ['Moderated caucus', 'Speaking time'].includes(m.type)
  const draft: Omit<Motion, 'id'> = { type: m.type, by: m.by, detail: m.detail, ...(caucusKind && { mins: +m.mins }), ...(needsEach && { each: +m.each }) }
  const issues = motionIssues(draft, cau, docs)
  const label = (x: Omit<Motion, 'id'>) => [x.type, x.mins && `${x.mins} dakika`, x.each && `${eachName(x.each)} konuşma`, x.detail].filter(Boolean).join(', ')
  const pass = (x: Motion) => {
    const p: Partial<Chair> = { motions: [], log: line(`Geçti: ${label(x)}${x.by && ` (${x.by})`}`) }
    if (x.type === 'Moderated caucus' && x.mins && x.each) p.caucus = { kind: 'mod', topic: x.detail, total: x.mins, each: x.each, done: 0 }
    if (x.type === 'Unmoderated caucus' && x.mins) p.caucus = { kind: 'unmod', topic: x.detail, total: x.mins, each: 0, done: 0 }
    if (x.type === 'Extension' && cau && x.mins) p.caucus = { ...cau, ext: x.mins }
    if (x.type === 'Introduce resolutions') p.docs = docs.map(y => (y.kind === 'Resolution' && y.status === 'Onaylandı' ? { ...y, status: 'Tanıtıldı' as const } : y))
    set(p)
    if (x.type === 'Speaking time' && x.each) setSecs(String(x.each))
    if (x.type === 'Voting procedure') { setTab('vote'); say('Tartışma kapandı. Şimdi kararları sırayla oylat.') }
  }
  const left = cau ? slots(cau) - cau.done : 0
  const speak = (who: string) => cau && set({ caucus: { ...cau, speaker: who, done: cau.done + 1 }, seats: bump(who, 'spoken') })

  return <><h1>Başkan masası</h1><p className="lead">{n.here} / {n.total} üye salonda. {n.canVote ? 'Oylama yapılabilir.' : n.canOpen ? 'Tartışma açılabilir, oylama için çoğunluk gerekiyor.' : `Tartışma için üyelerin ${rs.quorum === 3 ? 'üçte' : 'dörtte'} biri gerekiyor.`}</p>
    {guide}<div className="grid2">{pick}</div>
    <Tabs value={tab} onChange={setTab} options={[['roll', 'Yoklama'], ['list', 'Konuşmacılar'], ['motion', thimun ? 'Tartışma' : 'Öneriler'], ['docs', 'Belgeler'], ['vote', 'Oylama'], ['log', 'Kayıt']]} />
    {tab === 'roll' && <><Script desk="roll" track={track} /><div className="row"><button onClick={() => set({ seats: ch.seats.map(s => ({ ...s, status: 'present' })) })}>{thimun ? 'Hepsi burada' : 'Hepsi present'}</button></div>
      <p>{ch.seats.length} üyede tartışma için {Math.ceil(ch.seats.length / rs.quorum)}, oylama için {Math.floor(ch.seats.length / 2) + 1} üye gerekir.</p>
      <ul className="seats">{ch.seats.map(s => <li key={s.name}><b>{s.name}</b><div className="tabs">{(thimun ? thimunStates : states).map(([v, t]) => <button key={v} aria-pressed={s.status === v || (thimun && v === 'present' && s.status === 'voting')} onClick={() => set({ seats: ch.seats.map(x => (x.name === s.name ? { ...x, status: v } : x)), queue: v === 'absent' ? ch.queue.filter(q => q !== s.name) : ch.queue })}>{t}</button>)}</div></li>)}</ul>
      <details><summary>Üyeleri değiştir</summary><Area label="Ülkeler" rows={8} value={names} onChange={setNames} /><div className="row"><button disabled={!parseSeats(names).length} onClick={() => { const seats = parseSeats(names, ch.seats); set({ seats, queue: ch.queue.filter(q => seats.some(s => s.name === q)) }) }}>Listeyi güncelle</button><button onClick={() => { remove('Komite silindi.', x => ({ ...x, chair: emptyChair })); setNames('') }}>Komiteyi sil</button></div></details></>}

    <div hidden={tab !== 'list'}><Script desk="list" track={track} /><div className="cols"><section><Stage><Timer key={turn} seconds={+secs}><p className="speaker">{ch.queue[0] ?? 'Liste boş'}</p></Timer></Stage>
      <div className="row"><button className="main" disabled={!ch.queue.length} onClick={next}>Konuşmasını bitir, sıradakine geç</button></div>
      <Select label="Konuşma süresi" value={secs} onChange={setSecs} options={speeches} />
      <ol className="queue">{ch.queue.map((q, i) => <li key={q}>{q}{i === 0 && ' (kürsüde)'}<button onClick={() => set({ queue: ch.queue.filter(x => x !== q) })}>Çıkar</button></li>)}</ol></section>
      <section><h2>Listeye ekle</h2>{here.length ? <><p>Az konuşanlar üstte.</p><div className="tabs">{quiet.filter(s => !ch.queue.includes(s.name)).map(s => <button key={s.name} onClick={() => set({ queue: [...ch.queue, s.name] })}>{s.name}, {s.spoken} konuşma</button>)}</div></> : <p>Önce yoklama al. Yalnızca salondaki üyeler eklenebilir.</p>}
        {ch.queue.length > 0 && <><h2>Soru soranı kaydet</h2><Select label="Soruyu soran" value="" onChange={who => { if (who) { set({ seats: bump(who, 'asked') }); say(`${who} için bir soru kaydedildi.`) } }} options={[['', 'Seç'], ...here.filter(s => s.name !== ch.queue[0]).map(s => [s.name, s.name] as [string, string])]} /></>}</section></div></div>

    {thimun && <div hidden={tab !== 'motion'}><Script desk="motion" track={track} /><p>Karar open debate ile tartışılır. Değişiklik gelirse karar süresini durdur, önce lehte sonra aleyhte süreyi başlat. Oylamadan sonra karar süresine dön.</p><div className="debate">{([['open', 'Karar, open debate'], ['pro', 'Değişiklik, lehte'], ['con', 'Değişiklik, aleyhte']] as const).map(([k, t]) => <section key={k}><Timer key={mins[k]} seconds={+mins[k] * 60}><p>{t}</p></Timer><Select label={`Süre: ${t}`} value={mins[k]} onChange={v => setMins({ ...mins, [k]: v })} options={['2', '3', '5', '10', '15', '20', '30', '40', '60', '75'].map(x => [x, `${x} dakika`] as [string, string])} /></section>)}</div>
      <h2>Bir kararın sırası</h2><ol className="how"><li>Main submitter salonda mı, kontrol et. Yalnızca ana maddeleri okur.</li><li>Süreyi duyur, open debate’i başlat. Lahey 2026’da ilk 20 dakika değişiklik alma.</li><li>Lehte ve aleyhte konuşmacıları karıştırarak çağır.</li><li>Değişiklik gelirse Belgeler sekmesine ekle, oku ve closed debate’i başlat.</li><li>Süre dolunca oylamaya geç, sonucu kayda ekle.</li></ol>
      <h2>Öneri gelirse</h2><ul><li><b>Previous question:</b> “Are there any seconds?” diye sor, sonra “Are there any objections?” diye sor. İtiraz varsa tartışma sürer.</li><li><b>Extend debate time:</b> Destek (second) ara. Kararı sen verirsin. Uzayan süre sonraki kararlardan kesilir.</li><li><b>Second degree amendment:</b> Yalnızca aleyhte sürede alınır. O süre boyunca aleyhte süreyi durdur.</li></ul></div>}

    {!thimun && <div hidden={tab !== 'motion'}><Script desk="motion" track={track} />
      {cau && <section><h2>{cau.kind === 'mod' ? 'Moderated caucus' : 'Unmoderated caucus'}{cau.topic && `: ${cau.topic}`}</h2>
        <div className="cols"><div><Stage><Timer key={cau.kind === 'mod' ? `m${cau.done}` : `u${cau.total}-${cau.ext ?? 0}`} seconds={cau.kind === 'mod' ? cau.each : (cau.ext ?? cau.total) * 60}><p className="speaker">{cau.kind === 'mod' ? cau.speaker ?? 'Konuşmacı seç' : cau.ext ? 'Uzatma' : 'Serbest çalışma'}</p></Timer></Stage>
          <p role="status">{cau.kind === 'mod' ? (left > 0 ? `${left} konuşma hakkı kaldı.` : 'Konuşma hakları bitti. Son konuşmayı dinle, sonra caucus’u bitir.') : `Süre ${cau.ext ?? cau.total} dakika.`} {!cau.ext && `En çok ${String(maxExtension(cau.total)).replace('.', ',')} dakika uzatılabilir.`}</p>
          <div className="row"><button className="main" onClick={() => set({ caucus: undefined, log: line(`Caucus bitti${cau.kind === 'mod' ? `, ${cau.done} konuşma` : ''}.`) })}>Caucus’u bitir</button></div></div>
          {cau.kind === 'mod' && <div><h3>Söz ver</h3><p>Az konuşanlar üstte. Dokununca sayaç o ülke için hazırlanır.</p><div className="tabs">{quiet.map(s => <button key={s.name} disabled={left <= 0} aria-pressed={cau.speaker === s.name} onClick={() => speak(s.name)}>{s.name}, {s.spoken}</button>)}</div></div>}</div></section>}
      <div className="cols"><form onSubmit={e => { e.preventDefault(); set({ motions: [...ch.motions, { ...draft, id: uid() }], seats: m.by ? bump(m.by, 'moved') : ch.seats }); setM({ ...m, by: '', detail: '' }) }}><h2>Öneri al</h2>
      <Select label="Tür" value={m.type} onChange={type => setM({ ...m, type })} options={motionOrder.map(x => [x, x])} />
      <Select label="Öneren" value={m.by} onChange={by => setM({ ...m, by })} options={[['', 'Seç'], ...here.map(s => [s.name, s.name] as [string, string])]} />
      <div className="grid2">{caucusKind && <Text label={m.type === 'Extension' ? 'Ek süre, dakika' : 'Toplam süre, dakika'} inputMode="numeric" value={m.mins} onChange={v => setM({ ...m, mins: digits(v) })} />}{needsEach && <Select label="Konuşmacı başına süre" value={m.each} onChange={each => setM({ ...m, each })} options={speeches} />}</div>
      {m.type !== 'Extension' && m.type !== 'Speaking time' && <Text label={m.type === 'Moderated caucus' ? 'Konu' : 'Not'} placeholder={m.type === 'Moderated caucus' ? 'Örneğin finansman' : ''} value={m.detail} onChange={detail => setM({ ...m, detail })} />}
      {issues.length > 0 && <ul role="status">{issues.map(x => <li key={x}>{x}</li>)}</ul>}
      <div className="row"><button className="main">Ekle</button></div></form>
      <section><h2>Oylama sırası</h2><p>Harvard usulündeki sıraya göre, en bozucu öneri üstte. {rules !== 'hmun' && 'Senin konferansında sıra farklı olabilir.'} Biri geçince ötekiler düşer.</p>{ch.motions.length ? <ol className="queue">{sortMotions(ch.motions).map(x => <li key={x.id}><div><b>{x.type}</b><small>{[x.by, label(x).slice(x.type.length + 2)].filter(Boolean).join(', ')}</small></div><button onClick={() => set({ motions: ch.motions.filter(y => y.id !== x.id), log: line(`Düştü: ${label(x)}${x.by && ` (${x.by})`}`) })}>Düştü</button><button onClick={() => pass(x)}>Geçti</button></li>)}</ol> : <p>Bekleyen öneri yok.</p>}</section></div></div>}

    {tab === 'docs' && <><Script desk="docs" track={track} /><div className="cols"><form onSubmit={e => { e.preventDefault(); set({ docs: [...docs, { ...d, name: d.name.trim(), id: uid(), status: 'Geldi' }] }); setD({ ...d, name: '', by: '' }) }}><h2>Belge ekle</h2>
      <Select label="Belge türü" value={d.kind} onChange={kind => setD({ ...d, kind: kind as Doc['kind'] })} options={kinds.map(x => [x, x])} /><Text label="Numarası ya da adı" placeholder="Örneğin 1.1" value={d.name} onChange={name => setD({ ...d, name })} /><Text label={d.kind === 'Amendment' ? 'Kim verdi?' : thimun ? 'Main submitter' : 'Sponsorlar'} value={d.by} onChange={by => setD({ ...d, by })} /><div className="row"><button className="main" disabled={!d.name.trim()}>Belgeyi ekle</button></div></form>
      <section><h2>Onaylamadan önce</h2><ul>{(thimun ? ['Konu gündemde ve komitenin yetkisi içinde.', 'Yeterli sayıda co-submitter var.', 'Uzunluk ve biçim konferansın kuralına uyuyor.', 'Başka bir metinden kopyalanmamış.', 'Değişiklikse tek bir maddeyle ilgili ve söz almadan önce gelmiş.'] : ['Sponsor ve signatory sayısı yeterli.', 'Metin konuyla ve komitenin yetkisiyle uyumlu.', 'Her karar maddesi kimin ne yapacağını söylüyor.', 'Metin oturumda yazılmış, hazır getirilmemiş.', 'Karar için authors’ panel isimleri teslim edilmiş.']).map(x => <li key={x}>{x}</li>)}</ul></section></div>
      <h2>Gelen belgeler</h2>{docs.length ? <ul className="seats">{docs.map(x => <li key={x.id}><div><b>{x.kind} {x.name}</b>{x.by && <><br /><small>{x.by}</small></>}</div><div className="row"><select aria-label={`${x.kind} ${x.name} durumu`} value={x.status} onChange={e => set({ docs: docs.map(y => (y.id === x.id ? { ...y, status: e.target.value as DocStatus } : y)) })}>{docStates.map(s => <option key={s} value={s}>{s}</option>)}</select><button onClick={() => remove('Belge silindi.', z => ({ ...z, chair: { ...z.chair, docs: docs.filter(y => y.id !== x.id) } }))}>Sil</button></div></li>)}</ul> : <p>Henüz belge yok.</p>}</>}

    <div hidden={tab !== 'vote'}><Script desk="vote" track={track} /><Votes key={rules} here={here} thimun={thimun} canVote={n.canVote} docs={docs} total={ch.seats.length} onSave={(text, ok, id) => { set({ log: line(text), docs: id ? docs.map(x => (x.id === id ? { ...x, status: ok ? 'Geçti' : 'Düştü' } : x)) : docs }); say('Sonuç kayda eklendi.') }} /></div>

    {tab === 'log' && <><h2>Kim ne kadar katıldı?</h2><p>Konuşmalar kendiliğinden sayılır. Yanlış sayıyı artı ve eksiyle düzelt. Hiç konuşmayanlara söz vermeyi unutma.</p>
      <ul className="seats tally">{[...here].sort((a, b) => activity(a) - activity(b)).map(s => <li key={s.name}><b>{s.name}</b><div>{([['spoken', 'konuşma'], ['asked', 'soru'], ['moved', thimun ? 'değişiklik ya da öneri' : 'öneri']] as const).map(([k, t]) => <span key={k}><button aria-label={`${s.name}, ${t} azalt`} disabled={!s[k]} onClick={() => set({ seats: bump(s.name, k, -1) })}>−</button>{s[k] ?? 0} {t}<button aria-label={`${s.name}, ${t} artır`} onClick={() => set({ seats: bump(s.name, k) })}>+</button></span>)}</div></li>)}</ul>{!here.length && <p>Önce yoklama al.</p>}
      <h2>Oturum kaydı</h2>{log.length ? <ol className="queue">{log.map(l => <li key={l.id}><b>{l.at}</b> {l.text}</li>)}</ol> : <p>Öneriler ve oylama sonuçları burada birikir.</p>}
      <div className="row"><Copy main text={tLines(tallyText(ch, thimun))}>Kaydı kopyala</Copy><button onClick={() => { remove('Yeni oturum açıldı.', x => ({ ...x, chair: { ...x.chair, queue: [], motions: [], caucus: undefined, log: [], seats: x.chair.seats.map(s => ({ ...s, status: 'absent' as const })) } })); setTab('roll') }}>Yeni oturum başlat</button></div><p>Yeni oturumda yoklama, sıra ve kayıt temizlenir. Katılım sayıları ve belgeler kalır. Önce kaydı kopyala.</p></>}</>
}

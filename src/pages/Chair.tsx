import { useState } from 'react'
import { defaultRuleset, rulesetOptions, rulesets, type RulesetId } from '../data/rules'
import { canAbstain, emptyChair, motionOrder, parseSeats, passes, rollCount, sortMotions, uid } from '../lib/logic'
import { useStore } from '../lib/store'
import type { Chair, Presence } from '../lib/types'
import { Area, Select, Tabs, Text, Timer } from '../ui'

const g20 = 'Almanya, Amerika Birleşik Devletleri, Arjantin, Avustralya, Birleşik Krallık, Brezilya, Çin, Endonezya, Fransa, Güney Afrika, Güney Kore, Hindistan, İtalya, Japonya, Kanada, Meksika, Rusya, Suudi Arabistan, Türkiye'
const states: [Presence, string][] = [['absent', 'Yok'], ['present', 'Present'], ['voting', 'Present and voting']]
const thimunStates: [Presence, string][] = [['absent', 'Yok'], ['present', 'Burada']]
type Vote = 'yes' | 'no' | 'abstain'

export function ChairPage() {
  const { data, update, remove, conf } = useStore()
  const ch = data.chair
  const set = (p: Partial<Chair>) => update(d => ({ ...d, chair: { ...d.chair, ...p } }))
  const [tab, setTab] = useState<'roll' | 'list' | 'motion' | 'vote'>('roll')
  const [names, setNames] = useState(() => ch.seats.map(s => s.name).join('\n'))
  const [secs, setSecs] = useState('60')
  const [turn, setTurn] = useState(0)
  const [m, setM] = useState({ type: 'Moderated caucus', by: '', detail: '' })
  const [votes, setVotes] = useState<Record<string, Vote>>({})
  const [kind, setKind] = useState<'proc' | 'simple' | 'twoThirds'>('simple')
  const [mins, setMins] = useState({ open: '20', pro: '5', con: '5' })
  const rules = [ch.ruleset, conf?.ruleset].find(r => r && rulesets[r]) ?? defaultRuleset, thimun = rules === 'thimun', rs = rulesets[rules]
  const n = rollCount(ch.seats, rs.quorum), here = ch.seats.filter(s => s.status !== 'absent')
  const next = () => { const [who, ...queue] = ch.queue; set({ queue, seats: ch.seats.map(s => (s.name === who ? { ...s, spoken: s.spoken + 1 } : s)) }); setTurn(turn + 1) }
  const count = (v: Vote) => here.filter(s => votes[s.name] === v).length
  const yes = count('yes'), no = count('no'), waiting = here.length - yes - no - count('abstain')
  const pick = <Select label="Kurallar" value={rules} onChange={v => { set({ ruleset: v as RulesetId }); setKind('simple'); setVotes({}) }} options={rulesetOptions} />
  if (!ch.seats.length) return <><h1>Başkan masası</h1><p className="lead">Komiteni gir. Yoklama, konuşmacı listesi, öneriler ve oylama tek yerden yürüsün.</p>
    <form className="panel" onSubmit={e => { e.preventDefault(); set({ seats: parseSeats(names) }) }}>{pick}<Area label="Ülkeler" hint="Her satıra bir ülke yaz ya da virgülle ayır." rows={8} value={names} onChange={setNames} /><div className="row"><button className="main" disabled={!parseSeats(names).length}>Komiteyi kur</button><button type="button" onClick={() => setNames(g20.split(', ').join('\n'))}>Örnek olarak G20 ülkelerini doldur</button></div></form></>
  return <><h1>Başkan masası</h1><p className="lead">{n.here} / {n.total} üye salonda. {n.canVote ? 'Oylama yapılabilir.' : n.canOpen ? 'Tartışma açılabilir, oylama için çoğunluk gerekiyor.' : `Tartışma için üyelerin ${rs.quorum === 3 ? 'üçte' : 'dörtte'} biri gerekiyor.`}</p>
    <div className="grid2">{pick}</div>
    <Tabs value={tab} onChange={setTab} options={[['roll', 'Yoklama'], ['list', 'Konuşmacılar'], ['motion', thimun ? 'Tartışma' : 'Öneriler'], ['vote', 'Oylama']]} />
    {tab === 'roll' && <><div className="row"><button onClick={() => set({ seats: ch.seats.map(s => ({ ...s, status: 'present' })) })}>{thimun ? 'Hepsi burada' : 'Hepsi present'}</button></div>
      <ul className="seats">{ch.seats.map(s => <li key={s.name}><b>{s.name}</b><div className="tabs">{(thimun ? thimunStates : states).map(([v, t]) => <button key={v} aria-pressed={s.status === v || (thimun && v === 'present' && s.status === 'voting')} onClick={() => set({ seats: ch.seats.map(x => (x.name === s.name ? { ...x, status: v } : x)), queue: v === 'absent' ? ch.queue.filter(q => q !== s.name) : ch.queue })}>{t}</button>)}</div></li>)}</ul>
      <details><summary>Üyeleri değiştir</summary><Area label="Ülkeler" rows={8} value={names} onChange={setNames} /><div className="row"><button disabled={!parseSeats(names).length} onClick={() => { const seats = parseSeats(names, ch.seats); set({ seats, queue: ch.queue.filter(q => seats.some(s => s.name === q)) }) }}>Listeyi güncelle</button><button onClick={() => { remove('Komite silindi.', d => ({ ...d, chair: emptyChair })); setNames('') }}>Komiteyi sil</button></div></details></>}
    {tab === 'list' && <div className="cols"><section><Timer key={turn} seconds={+secs}><p className="speaker">{ch.queue[0] ?? 'Liste boş'}</p></Timer>
      <div className="row"><button className="main" disabled={!ch.queue.length} onClick={next}>Konuşmasını bitir, sıradakine geç</button></div>
      <Select label="Konuşma süresi" value={secs} onChange={setSecs} options={[['30', '30 saniye'], ['45', '45 saniye'], ['60', '1 dakika'], ['90', '1 dakika 30 saniye'], ['120', '2 dakika']]} />
      <ol className="queue">{ch.queue.map((q, i) => <li key={q}>{q}{i === 0 && ' (kürsüde)'}<button onClick={() => set({ queue: ch.queue.filter(x => x !== q) })}>Çıkar</button></li>)}</ol></section>
      <section><h2>Listeye ekle</h2>{here.length ? <><p>Az konuşanlar üstte.</p><div className="tabs">{[...here].filter(s => !ch.queue.includes(s.name)).sort((a, b) => a.spoken - b.spoken).map(s => <button key={s.name} onClick={() => set({ queue: [...ch.queue, s.name] })}>{s.name}, {s.spoken} konuşma</button>)}</div></> : <p>Önce yoklama al. Yalnızca salondaki üyeler eklenebilir.</p>}</section></div>}
    {thimun && <div hidden={tab !== 'motion'}><p>Karar open debate ile tartışılır. Değişiklik gelirse karar süresini durdur, önce lehte sonra aleyhte süreyi başlat. Oylamadan sonra karar süresine dön.</p><div className="debate">{([['open', 'Karar, open debate'], ['pro', 'Değişiklik, lehte'], ['con', 'Değişiklik, aleyhte']] as const).map(([k, t]) => <section key={k}><Timer key={mins[k]} seconds={+mins[k] * 60}><p>{t}</p></Timer><Select label={`Süre: ${t}`} value={mins[k]} onChange={v => setMins({ ...mins, [k]: v })} options={['2', '3', '5', '10', '15', '20', '30', '40', '60'].map(x => [x, `${x} dakika`] as [string, string])} /></section>)}</div>
      <h2>Öneri gelirse</h2><ul><li><b>Previous question:</b> “Are there any seconds?” diye sor, sonra “Are there any objections?” diye sor. İtiraz varsa tartışma sürer.</li><li><b>Extend debate time:</b> Destek (second) ara. Kararı sen verirsin.</li><li><b>Second degree amendment:</b> Yalnızca aleyhte sürede alınır. O süre boyunca aleyhte süreyi durdur.</li></ul></div>}
    {tab === 'motion' && !thimun && <div className="cols"><form onSubmit={e => { e.preventDefault(); set({ motions: [...ch.motions, { ...m, id: uid() }] }); setM({ ...m, by: '', detail: '' }) }}><h2>Öneri al</h2>
      <Select label="Tür" value={m.type} onChange={type => setM({ ...m, type })} options={motionOrder.map(x => [x, x])} />
      <Select label="Öneren" value={m.by} onChange={by => setM({ ...m, by })} options={[['', 'Seç'], ...here.map(s => [s.name, s.name] as [string, string])]} />
      <Text label="Ayrıntı" placeholder="10 dk, 1 dk konuşma, finansman" value={m.detail} onChange={detail => setM({ ...m, detail })} /><div className="row"><button className="main">Ekle</button></div></form>
      <section><h2>Oylama sırası</h2><p>Harvard usulündeki sıraya göre, en bozucu öneri üstte. {rules !== 'hmun' && 'Senin konferansında sıra farklı olabilir.'}</p>{ch.motions.length ? <ol className="queue">{sortMotions(ch.motions).map(x => <li key={x.id}><div><b>{x.type}</b><small>{[x.by, x.detail].filter(Boolean).join(', ')}</small></div><button onClick={() => set({ motions: ch.motions.filter(y => y.id !== x.id) })}>Düştü</button><button onClick={() => set({ motions: [] })}>Geçti</button></li>)}</ol> : <p>Bekleyen öneri yok.</p>}</section></div>}
    {tab === 'vote' && <><div className="grid2"><Select label="Oylama türü" value={kind} onChange={v => { setKind(v as typeof kind); setVotes({}) }} options={thimun ? [['simple', 'Karar ya da değişiklik, salt çoğunluk']] : [['simple', 'Karar ya da değişiklik, salt çoğunluk'], ['twoThirds', 'Üçte iki gerektiren oylama'], ['proc', 'Usul oylaması, çekimser yok']]} /></div>
      <div className={'result' + (waiting || !here.length ? '' : passes(yes, no, kind === 'twoThirds' ? 'twoThirds' : 'simple') ? ' pass' : ' fail')} role="status"><b>{yes} evet, {no} hayır, {count('abstain')} çekimser</b><span>{!here.length ? 'Önce yoklama al.' : waiting ? `${waiting} oy bekleniyor.` : !n.canVote ? 'Yeter sayı yok, oylama geçersiz.' : passes(yes, no, kind === 'twoThirds' ? 'twoThirds' : 'simple') ? 'Kabul edildi.' : 'Reddedildi.'}</span></div>
      <ul className="seats">{here.map(s => <li key={s.name}><b>{s.name}</b><div className="tabs">{([['yes', 'Evet'], ['no', 'Hayır'], ...(kind !== 'proc' && (thimun || canAbstain(s.status)) ? [['abstain', 'Çekimser']] : [])] as [Vote, string][]).map(([v, t]) => <button key={v} aria-pressed={votes[s.name] === v} onClick={() => setVotes({ ...votes, [s.name]: v })}>{t}</button>)}</div></li>)}</ul>
      <div className="row"><button onClick={() => setVotes({})}>Oyları sıfırla</button></div><p>Güvenlik Konseyi’nde esas kararlar ayrıca 9 evet ister ve beş daimî üyeden hiçbiri hayır dememelidir. Bu hesap vetoyu denetlemez.</p></>}</>
}

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { findCountry } from './data/countries'
import { lessons } from './data/lessons'
import { specialOf } from './data/special'
import { chat, chatStart, guesses } from './data/play'
import { senateResult, type SenateVote } from './lib/special'
import { useStore } from './lib/store'
import { Bag, byCode, Icon, plateOf } from './art'

const houseKinds: [string, number, string][] = [['Olağan yasa', 218, 'Bütün üyeler oy verirse yarıdan fazlası 218 eder.'], ['Hızlı yol', 290, 'Suspension of the rules üçte iki ister. Bu yolda genel kurulda değişiklik önerilemez.'], ['Vetoyu aş', 290, 'Temsilciler Meclisi’nde üçte iki gerekir. Senato’nun da aynı orana ulaşması gerekir.']]
/** 435 üyeli mecliste aynı oyun farklı yollarda farklı sonuç vermesi */
export function HouseFloor() {
  const [i, setI] = useState(0), [yes, setYes] = useState(236), [, need, note] = houseKinds[i], pass = yes >= need
  return <section className="play sun"><h2>Dene: hangi yol?</h2><p>435 üye oy veriyor. Çubuğu kaydır, sonra yolu değiştir.</p>
    <div className="tabs">{houseKinds.map(([n], k) => <button key={n} aria-pressed={k === i} onClick={() => setI(k)}>{n}</button>)}</div>
    <div className="benches" aria-hidden="true">{Array.from({ length: 87 }, (_, k) => <i key={k} className={(k + 1) * 5 <= yes ? 'yea' : ''} />)}</div>
    <label className="slide"><span>Evet diyen üye</span><output>{yes}</output><input type="range" min="150" max="340" value={yes} onChange={e => setYes(+e.target.value)} /></label>
    <div className={'verdict2 ' + (pass ? 'pass' : 'fail')} role="status"><b>{pass ? 'Kabul edildi' : 'Yetmedi'}</b><p>{pass ? `${yes} evet var, en az ${need} gerekiyordu.` : `${yes} evet var, ${need - yes} oy daha gerekiyor.`}</p></div><p>{note}</p></section>
}

const fixes: [string, string][] = [['Fiili yumuşat', 'Balıkçı ülke hâlâ endişeli: “Küçük balıkçılarımız ne olacak?”'], ['Süre ver', 'İki ülke rahatladı. Balıkçı ülke küçük tekneleri soruyor.'], ['İstisna ekle', 'Balıkçı ülke itirazını geri çekti.']]
/** Uzlaşıda oy sayılmaz, itiraz çözülür. */
export function ConsensusFloor() {
  const [on, setOn] = useState<number[]>([]), has = (i: number) => on.includes(i), last = on[on.length - 1], ok = has(2), weak = on.length === 3
  return <section className="play night"><h2>Dene: itirazı çöz</h2><p>Otuz ülke metni kabul ediyor, balıkçılıkla geçinen bir ülke itiraz ediyor. Hangi değişiklik işe yarar?</p>
    <div className="cmd" lang="en"><p>{`${has(0) ? 'Members should end' : 'Members shall end'} fishing subsidies ${has(1) ? 'by 2029' : 'by 2027'}${has(2) ? ', except for small fishing boats' : ''}.`}</p></div>
    <div className="row">{fixes.map(([n], i) => <button key={n} aria-pressed={has(i)} onClick={() => setOn(has(i) ? on.filter(x => x !== i) : [...on, i])}>{n}</button>)}</div>
    <div className={'verdict2 ' + (ok ? 'pass' : 'fail')} role="status"><b>{ok ? 'İtiraz kalmadı' : 'Uzlaşı yok'}</b><p>{weak ? 'Herkes kabul etti, ama metin çok zayıfladı. Bir değişikliği geri alıp yeniden dene.' : ok ? fixes[2][1] : on.length ? fixes[last][1] : 'Balıkçı ülke: “Bu metni kabul edemeyiz.” Otuz evet yetmiyor.'}</p></div></section>
}

/** Uzun sayfayı kısa duraklara böler. Üstteki çubuktan istenen durağa geçilir. */
export function Steps({ parts, end }: { parts: { name: string; el: ReactNode }[]; end?: ReactNode }) {
  const [at, setAt] = useState(0), head = useRef<HTMLDivElement>(null)
  const go = (n: number) => { setAt(n); requestAnimationFrame(() => { head.current?.scrollIntoView(); head.current?.focus({ preventScroll: true }) }) }
  return <><div className="stepbar" ref={head} tabIndex={-1} role="group" aria-label="Bölümler">{parts.map((p, i) => <button key={p.name} aria-current={i === at ? 'step' : undefined} className={i < at ? 'past' : ''} onClick={() => go(i)}><span>{p.name}</span></button>)}</div>
    <div className="stepbody" key={at}>{parts[at].el}</div>
    {at === parts.length - 1 && end}
    <div className="row stepnav">{at > 0 && <button onClick={() => go(at - 1)}>Geri</button>}{at < parts.length - 1 && <button className="main" onClick={() => go(at + 1)}>{`Devam: ${parts[at + 1].name}`}</button>}</div></>
}

/** Dokununca arkasını gösteren kartlar */
function Flip({ front, back }: { front: string; back: string }) {
  const [on, setOn] = useState(false)
  return <button className="flip" aria-pressed={on} onClick={() => setOn(!on)}>{on ? <span className="back" key="b"><small lang="en">{front}</small>{back}</span> : <b key="a" lang="en">{front}</b>}</button>
}
export const Flips = ({ list }: { list: [string, string][] }) => <><p>Önce anlamını tahmin et, sonra karta dokun.</p><div className="flips">{list.map(([a, b]) => <Flip key={a} front={a} back={b} />)}</div></>

type Vote = 'yes' | 'abs' | 'no'
const five = byCode('US CN FR GB RU').map(c => c.tr), votes: Vote[] = ['yes', 'abs', 'no'], voteNames = { yes: 'Evet', abs: 'Çekimser', no: 'Hayır' }
/** Güvenlik Konseyi oylaması. Dokunulan oy değişir, sonuç anında görünür. */
export function Veto() {
  const [v, setV] = useState<Vote[]>(['yes', 'yes', 'yes', 'yes', 'no']), [ten, setTen] = useState(10)
  const yes = v.filter(x => x === 'yes').length + ten, veto = five.filter((_, i) => v[i] === 'no'), pass = !veto.length && yes >= 9
  return <section className="play sun"><h2>Dene: veto ne yapar?</h2><p>Oylara dokunup değiştir, karara ne olduğunu gör.</p>
    <div className="vote">{five.map((n, i) => <button key={n} className={v[i]} onClick={() => setV(v.map((x, k) => (k === i ? votes[(votes.indexOf(x) + 1) % 3] : x)))}><b>{n}</b><span>{voteNames[v[i]]}</span></button>)}</div>
    <div className="ten"><span>Diğer 10 üyeden evet diyen</span><button aria-label="Bir evet azalt" disabled={!ten} onClick={() => setTen(ten - 1)}>−</button><output>{ten}</output><button aria-label="Bir evet ekle" disabled={ten === 10} onClick={() => setTen(ten + 1)}>+</button></div>
    <div className={'verdict2 ' + (pass ? 'pass' : 'fail')} role="status"><b>{pass ? 'Karar geçti' : 'Karar düştü'}</b><p>{pass ? `${yes} evet var ve hiçbir daimî üye “hayır” demedi. Çekimser oy veto değildir.` : yes < 9 ? `${yes} evet yetmez, en az 9 gerekir.` : `${yes} evet yetmedi. Daimî bir üye “hayır” dedi.`}</p></div></section>
}

/** Cümleyi söyleyen tarafı bulma. Kart sürüklenir ya da tarafa dokunulur. */
export function Sides({ sides }: { sides: [string, string, string][] }) {
  const order = sides.map((_, i) => (i + 1) % sides.length)
  const [n, setN] = useState(0), [miss, setMiss] = useState(-1), [over, setOver] = useState(-1), card = useRef<HTMLDivElement>(null), from = useRef<[number, number] | null>(null)
  const now = order[n], done = n >= order.length
  const drop = (i: number) => { if (done) return; if (i === now) { setN(n + 1); setMiss(-1) } else setMiss(i) }
  const zone = (e: PointerEvent) => { const el = document.elementsFromPoint(e.clientX, e.clientY).find(x => x instanceof HTMLElement && x.dataset.zone); return el ? +(el as HTMLElement).dataset.zone! : -1 }
  const move = (e: PointerEvent) => { if (!from.current || !card.current) return; card.current.style.transform = `translate(${e.clientX - from.current[0]}px,${e.clientY - from.current[1]}px) rotate(-3deg)`; setOver(zone(e)) }
  const stop = (e: PointerEvent, ok: boolean) => { if (!from.current) return; from.current = null; if (card.current) card.current.style.transform = ''; setOver(-1); const z = zone(e); if (ok && z >= 0) drop(z) }
  return <section className="play night"><h2>Bunu hangi taraf söyler?</h2><p>{done ? 'Hepsini yerleştirdin.' : 'Kartı tutup doğru tarafa taşı ya da tarafa dokun.'}</p>
    <div className="zones">{sides.map(([name], i) => <button key={name} data-zone={i} className={over === i ? 'over' : miss === i ? 'miss' : ''} onClick={() => drop(i)}><b>{name}</b>{order.indexOf(i) < n && <q lang="en">{sides[i][2]}</q>}</button>)}</div>
    {!done && <div className="held" ref={card} key={now} onPointerDown={e => { from.current = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={move} onPointerUp={e => stop(e, true)} onPointerCancel={e => stop(e, false)}><p lang="en">{sides[now][2]}</p><small>{`${n + 1} / ${order.length}`}</small></div>}
    <div role="status">{miss >= 0 && <p><b>Tam değil.</b> Bu tarafın istediği: {sides[miss][1]}</p>}{done && <button onClick={() => setN(0)}>Baştan oyna</button>}</div></section>
}

const dayNo = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5) }
const wordList = lessons.flatMap(l => l.words)
/** İlk sayfadaki iki küçük kart: bir kelime ve bir tahmin */
export function Bites() {
  const [w, setW] = useState(dayNo), [g, setG] = useState(dayNo), [pick, setPick] = useState<boolean | null>(null), [show, setShow] = useState(false)
  const word = wordList[w % wordList.length], [say, yes, why] = guesses[g % guesses.length]
  return <div className="bites"><section className="lime"><h2>Kelimeyi çevir</h2><button className="word" aria-pressed={show} onClick={() => setShow(!show)}><b lang="en">{word[0]}</b><span>{show ? word[1] : 'Anlamı için dokun'}</span></button><button className="plain" onClick={() => { setW(w + 1); setShow(false) }}>Başka kelime</button></section>
    <section className="blue"><h2>Sence?</h2><p className="say">{say}</p>{pick === null ? <div className="yn"><button onClick={() => setPick(true)}>Doğru</button><button onClick={() => setPick(false)}>Yanlış</button></div> : <><p role="status"><b>{pick === yes ? 'Bildin.' : yes ? 'Aslında doğru.' : 'Aslında yanlış.'}</b> {why}</p><button className="plain" onClick={() => { setG(g + 1); setPick(null) }}>Bir tane daha</button></>}</section></div>
}

/** İlk serbest caucus, bir mesajlaşma gibi */
export function Chat() {
  const { conf } = useStore(), mine = findCountry((!specialOf(conf?.committee) && conf?.country) || 'Kenya')
  const [a, b] = byCode('NO BR GH').filter(x => x.code !== mine.code).map(x => x.tr), who = { a, b }
  const [n, setN] = useState(0), [bad, setBad] = useState<number[]>([]), last = useRef<HTMLDivElement>(null)
  const turn = chat[n], fill = (s: string) => s.replace('{me}', mine.en)
  useEffect(() => { if (n) last.current?.scrollIntoView({ block: 'nearest' }) }, [n])
  const them = ([w, s]: ['a' | 'b', string]) => <p className="in" key={s}><i translate="no">{plateOf(who[w])}</i><span lang="en">{s}</span></p>
  return <><h1>İlk caucus sohbetin</h1><p className="lead">Serbest arada bir gruba katılıyorsun. Ne yazacağını sen seç.</p>
    <div className="chat">{chatStart.map(them)}{chat.slice(0, n).map((x, i) => { const o = x.options.find(k => k.ok)!; return <div className="pair" key={i}><p className="out" lang="en">{fill(o.en)}</p><p className="hint">{o.why}</p>{them(x.reply)}</div> })}</div>
    <div ref={last} className="reply" key={n}>{turn ? <><h2>{turn.ask}</h2>{turn.options.map((o, i) => <button key={o.en} lang="en" disabled={bad.includes(i)} onClick={() => { if (o.ok) { setN(n + 1); setBad([]) } else setBad([...bad, i]) }}>{fill(o.en)}</button>)}<p role="status">{bad.length > 0 && turn.options[bad[bad.length - 1]].why}</p></>
      : <div className="done2"><Bag look={-3} /><div><h2>Gruba girdin</h2><p>Tanıştın, bir iş aldın, itirazı çözdün ve söz verdin. Salonda da sıra aynı.</p><div className="row"><a className="main" href="#prova">Şimdi sesli söyle</a><button onClick={() => { setN(0); setBad([]) }}>Baştan oyna</button></div></div></div>}</div>
    <p><small>Bu sohbet kurmacadır, ülkelerin gerçek tutumunu göstermez.</small></p></>
}

/** Uygulamanın kısa parçalarına giden daireler */
export function Rings() {
  const { conf, data } = useStore(), done = data.days?.includes(new Date().toLocaleDateString('en-CA'))
  const list: [string, string, ReactNode, string][] = [['#gorev', 'Günün görevi', <Icon n={done ? 'tamam' : 'gorev'} />, done ? 'seen' : 'r1'], ['#sohbet', 'Sohbet', <Icon n="sohbet" />, 'r2'], ['#oyun/kriz', 'Kriz', <Icon n="unlem" />, 'r3'], ['#prova', 'Prova', <Icon n="prova" />, 'r4'], [conf ? '#arastir' : '#konular', conf ? (specialOf(conf.committee) ? 'Rolün' : 'Ülken') : 'Konular', <Icon n="konular" />, 'r5']]
  return <nav className="rings" aria-label="Kısa molalar">{list.map(([h, t, el, c]) => <a key={h} href={h} className={c}><i>{el}</i>{t}</a>)}</nav>
}

const senateKinds: [SenateVote, string][] = [['cloture', 'Tartışmayı bitir'], ['yasa', 'Yasayı oyla'], ['anlasma', 'Anlaşmayı onayla'], ['veto', 'Vetoyu aş']]
const senateNotes: Record<SenateVote, string> = { cloture: 'Çoğu işte tartışmayı bitirmek 60 oy ister.', yasa: 'Yasa için salt çoğunluk yeter. 50’ye 50’de başkan yardımcısı belirler.', anlasma: 'Uluslararası anlaşma, oturumdaki senatörlerin üçte ikisini ister.', veto: 'Senato’da üçte iki gerekir. Temsilciler Meclisi’nin de aynı orana ulaşması gerekir.' }
/** 100 kişilik senatoda aynı oyun farklı işlerde farklı sonuç verdiğini gösterir. */
export function SenateFloor() {
  const [kind, setKind] = useState<SenateVote>('cloture'), [yes, setYes] = useState(54), [vp, setVp] = useState<boolean | null>(null)
  const r = senateResult(kind, yes), pass = r.pass || (r.tie && vp === true), wait = r.tie && vp === null
  const move = (n: number) => { setYes(n); setVp(null) }
  return <section className="play sun"><h2>Dene: kaç oy yeter?</h2><p>Çubuğu kaydır, sonra ne oylandığını değiştir. Aynı oy bir işte yeter, öbüründe yetmez.</p>
    <div className="tabs">{senateKinds.map(([k, n]) => <button key={k} aria-pressed={k === kind} onClick={() => { setKind(k); setVp(null) }}>{n}</button>)}</div>
    <div className="benches" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < yes ? 'yea' : ''} />)}</div>
    <label className="slide"><span>Evet diyen senatör</span><output>{yes}</output><input type="range" min="30" max="80" value={yes} onChange={e => move(+e.target.value)} /></label>
    <div className={'verdict2 ' + (pass ? 'pass' : 'fail')} role="status"><b>{wait ? 'Oylar eşit' : pass ? 'Kabul edildi' : 'Yetmedi'}</b><p>{wait ? 'Başkan yardımcısı şimdi oy verecek.' : r.tie ? (pass ? 'Başkan yardımcısı eşitliği bozdu.' : 'Başkan yardımcısı hayır dedi, yasa düştü.') : pass ? `${yes} evet var, en az ${r.need} gerekiyordu.` : `${yes} evet var, ${r.need - yes} oy daha gerekiyor.`}</p>
      {wait && <div className="row"><button onClick={() => setVp(true)}>Evet desin</button><button onClick={() => setVp(false)}>Hayır desin</button></div>}</div><p>{senateNotes[kind]}</p></section>
}

const pieces: [string, string, string][] = [['Kim?', 'the Coast Guard', 'Emri kimin uygulayacağı belli oldu.'], ['Nasıl?', 'with four boats and two medical teams', 'Ekip yanına ne alacağını biliyor.'], ['Ne zaman?', 'by 18:00 tonight', 'Gecikme olmayacak.'], ['Olmazsa?', 'If the harbour is blocked, they will land at the fishing pier.', 'Liman kapalı çıktı, ama ikinci yol hazırdı.']]
/** Belirsiz bir emre parça ekledikçe backroom'un cevabı değişir. */
export function OrderFix() {
  const [on, setOn] = useState<number[]>([]), has = (i: number) => on.includes(i), last = on[on.length - 1]
  return <section className="play night"><h2>Emri tamamla</h2><p>Zayıf bir emirle başlıyorsun. Parçalara dokun, backroom’un cevabı nasıl değişiyor, gör.</p>
    <div className="cmd" lang="en"><p>{`I order ${has(0) ? pieces[0][1] : 'someone'} to help the port${has(1) ? ` ${pieces[1][1]}` : ''}${has(2) ? `, ${pieces[2][1]}` : ''}.`} {has(3) && pieces[3][1]}</p></div>
    <div className="row">{pieces.map(([n], i) => <button key={n} aria-pressed={has(i)} onClick={() => setOn(has(i) ? on.filter(x => x !== i) : [...on, i])}>{n}</button>)}</div>
    <div className={'verdict2 ' + (on.length === 4 ? 'pass' : 'fail')} role="status"><b>{on.length === 0 ? 'Uygulanamadı' : on.length < 3 ? 'Yarım kaldı' : on.length < 4 ? 'Neredeyse tamam' : 'Başarılı'}</b><p>{on.length === 0 ? 'Backroom: “Kim gidecek, ne götürecek?”' : on.length === 4 ? 'Tekneler vaktinde yola çıktı. Liman kapalıydı, iskeleye yanaşıp herkesi aldılar.' : pieces[last][2]}</p></div></section>
}

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { findCountry } from './data/countries'
import { lessons } from './data/lessons'
import { chat, chatStart, guesses } from './data/play'
import { useStore } from './lib/store'
import { Bag, byCode, Icon, plateOf } from './art'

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
  const { conf } = useStore(), mine = findCountry(conf?.country || 'Kenya')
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
  const list: [string, string, ReactNode, string][] = [['#gorev', 'Günün görevi', <Icon n={done ? 'tamam' : 'gorev'} />, done ? 'seen' : 'r1'], ['#sohbet', 'Sohbet', <Icon n="sohbet" />, 'r2'], ['#oyun/kriz', 'Kriz', <Icon n="unlem" />, 'r3'], ['#prova', 'Prova', <Icon n="prova" />, 'r4'], [conf ? '#arastir' : '#konular', conf ? 'Ülken' : 'Konular', <Icon n="konular" />, 'r5']]
  return <nav className="rings" aria-label="Kısa molalar">{list.map(([h, t, el, c]) => <a key={h} href={h} className={c}><i>{el}</i>{t}</a>)}</nav>
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { chats, talkGroups, type Line, type Option, type Talk } from '../data/chats'
import { findCountry } from '../data/countries'
import { specialOf } from '../data/special'
import { getLang, t as tr } from '../i18n'
import { hashPart, shuffle } from '../lib/logic'
import { useStore } from '../lib/store'
import { Bag, byCode, plateOf } from '../art'
import { Tabs } from '../ui'

const go = (id: string) => { location.hash = '#sohbet/' + id }
/** Öğrencinin henüz bitirmediği bir sohbet. Hepsi bittiyse herhangi biri. */
const another = (seen: string[], now = '') => { const rest = chats.filter(c => c.id !== now), open = rest.filter(c => !seen.includes(c.id)); return shuffle(open.length ? open : rest)[0].id }

function One({ c }: { c: Talk }) {
  const { data, conf, update } = useStore(), seen = data.chats ?? [], en = getLang() === 'en'
  const mine = findCountry((!specialOf(conf?.committee) && conf?.country) || 'Kenya')
  const names = c.roles ? c.cast.map(x => tr(x).toLocaleUpperCase(getLang())) : byCode(c.cast.join(' ')).filter(x => x.code !== mine.code).map(x => plateOf(x.tr))
  const [picks, setPicks] = useState<Option[]>([]), [bad, setBad] = useState<Option | null>(null), [tried, setTried] = useState<Option[]>([]), last = useRef<HTMLDivElement>(null)
  const n = picks.length, turn = c.turns[n], at = (w: string) => 'abcd'.indexOf(w)
  // Doğru cevabın yeri her oynayışta değişsin.
  const options = useMemo(() => shuffle(turn?.options ?? []), [turn, picks])
  const other = (s: string, english: boolean) => s.replace(/\{([abcd])\}/g, (_, w) => { if (c.roles) return names[at(w)]; const x = byCode(c.cast.join(' ')).filter(k => k.code !== mine.code)[at(w)]; return english ? x.en : x.tr })
  const fill = (s: string) => other(s, true).replace(/\{me\}/g, mine.en)
  useEffect(() => { if (n) last.current?.scrollIntoView({ block: 'nearest' }) }, [n])
  const choose = (o: Option) => {
    if (!o.re) { setBad(o); setTried([...tried, o]); return }
    setPicks([...picks, o]); setBad(null); setTried([])
    if (n + 1 === c.turns.length && !seen.includes(c.id)) update(d => ({ ...d, chats: [...(d.chats ?? []), c.id] }))
  }
  const them = ([w, s]: Line) => <p className="in" key={s}><i translate="no">{names[at(w)]}</i><span lang="en">{fill(s)}</span></p>
  const again = () => { setPicks([]); setBad(null); setTried([]) }, more = c.turns.filter(x => x.options.filter(o => o.re).length > 1).length
  return <><h1>{c.title}</h1><p className="lead">{c.about}</p><p className="up"><a href="#sohbet">Bütün sohbetler</a></p>
    <div className="chat">{c.start.map(them)}{picks.map((o, i) => <div className="pair" key={i}><p className="out" lang="en">{fill(o.en)}</p><p className="hint">{o.why}</p>{them(o.re!)}</div>)}</div>
    <div ref={last} className="reply" key={n}>{turn ? <><h2>{other(tr(turn.ask), en)}</h2>{options.map(o => <button key={o.en} lang="en" disabled={tried.includes(o)} onClick={() => choose(o)}>{fill(o.en)}</button>)}<p role="status">{bad?.why}</p></>
      : <div className="done2"><Bag look={-3} /><div><h2>Sohbet bitti</h2><p>{c.end}</p>{more > 0 && <p>{more === 1 ? 'Bir soruda iki iyi yol vardı. Baştan oynarsan öbür cevabı da dene.' : `${more} soruda iki iyi yol vardı. Baştan oynarsan öbür cevapları da dene.`}</p>}<div className="row"><button className="main" onClick={() => go(another(seen, c.id))}>Başka sohbet</button><button onClick={again}>Baştan oyna</button><a href="#prova">Şimdi sesli söyle</a></div></div></div>}</div>
    <p><small>Bu sohbet kurmacadır, ülkelerin gerçek tutumunu göstermez.</small></p></>
}

/** Serbest arada geçen kısa konuşmalar, bir mesajlaşma gibi */
export function Talks() {
  const { data, conf } = useStore(), seen = data.chats ?? [], c = chats.find(x => x.id === hashPart())
  const [group, setGroup] = useState<Talk['group']>(specialOf(conf?.committee) ? 'ozel' : 'tanis')
  if (c) return <One key={c.id} c={c} />
  return <><h1>Caucus sohbeti</h1><p className="lead">Serbest arada geçen kısa sohbetler. Bir durum seç, ne yazacağına sen karar ver.</p>
    <div className="row"><button className="main" onClick={() => go(another(seen))}>Bana bir sohbet seç</button><span>{`${chats.filter(x => seen.includes(x.id)).length} / ${chats.length} bitti`}</span></div>
    <Tabs value={group} onChange={setGroup} options={talkGroups} />
    <ul className="hub">{chats.filter(x => x.group === group).map(x => <li key={x.id}><a href={'#sohbet/' + x.id}><b>{x.title}</b><span>{x.about}</span>{seen.includes(x.id) && <small className="ok">✓ Bitirdin</small>}</a></li>)}</ul>
    <p><small>Sohbetler kurmacadır, ülkelerin gerçek tutumunu göstermez.</small></p></>
}

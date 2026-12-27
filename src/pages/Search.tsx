import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { committees } from '../data/committees'
import { topicHref } from '../data/depth'
import { trackOf } from '../data/lessons'
import { defaultRuleset } from '../data/rules'
import { specialOf } from '../data/special'
import { getLang, t } from '../i18n'
import { hashPart } from '../lib/logic'
import { buildDocs, grouped, kindNames, makeIndex, search, taskFor, type Doc } from '../lib/search'
import { useStore } from '../lib/store'
import { Text } from '../ui'
import { Steps } from './HowTo'

const popular = ['Veto', 'Söz almak istiyorum', 'Heyecanlanıyorum', 'Position paper', 'Çekimser oy', 'Ne giymeliyim?', 'Açılış konuşması', 'Kaynak bulamıyorum']

const Hit = ({ d }: { d: Doc }) => <li><a href={d.href} lang={d.en ? 'en' : undefined}>{d.title}</a>{d.say && <p className="line" lang="en">{d.say}</p>}{d.tr && <p lang="tr">{d.tr}</p>}{d.text && <p>{d.text}</p>}</li>

function Results({ q, home }: { q: string; home?: boolean }) {
  const { data, conf } = useStore(), rules = conf?.ruleset ?? defaultRuleset, track = trackOf(data.track, conf?.ruleset), special = specialOf(conf?.committee), lang = getLang()
  const index = useMemo(() => makeIndex(buildDocs({ rules, track, special })), [rules, track, special, lang])
  const list = useMemo(() => search(index, q).filter(d => !d.href.startsWith('#nasil/')), [index, q]), task = taskFor(q), [open, setOpen] = useState<string[]>([])
  if (!list.length && !task) return <div className="panel" role="status"><h2>Bunu sitede bulamadık</h2><p>Daha kısa ya da başka bir kelime dene. Ülken ve konunla ilgili güncel bilgi arıyorsan <a href="#arastir">Araştır</a> sayfasındaki hazır aramaları kullan.</p></div>
  const best = grouped(list.slice(0, 5))
  return <div className="hits">{task && <section className="howto"><h2>{task.title}</h2><Steps task={task} /></section>}<p role="status">{list.length === 1 ? 'Bir sonuç' : <>{list.length} sonuç</>}</p>
    {(home ? best : grouped(list)).map(([k, docs]) => { const shown = home || open.includes(k + q) ? docs : docs.slice(0, 3); return <section key={k}><h2>{kindNames[k]}</h2><ul>{shown.map(d => <Hit key={d.href + d.title} d={d} />)}</ul>{docs.length > shown.length && <button onClick={() => setOpen(o => [...o, k + q])}>{docs.length - shown.length} sonuç daha</button>}</section> })}
    {home && list.length > 5 && <p><a className="next" href={'#ara/' + encodeURIComponent(q)}>Bütün sonuçları gör</a></p>}</div>
}

/** Arama kutusu ve sonuçları. Ana sayfada ilk beş sonucu gösterir. */
export function Finder({ home }: { home?: boolean }) {
  const { conf } = useStore(), [q, setQ] = useState(() => (home ? '' : hashPart())), late = useDeferredValue(q.trim()), box = useRef<HTMLFormElement>(null)
  const put = (v: string) => { setQ(v); if (!home) history.replaceState(history.state, '', '#ara' + (v.trim() ? '/' + encodeURIComponent(v.trim()) : '')) }
  useEffect(() => {
    if (home) return
    const focus = () => box.current?.querySelector('input')?.focus({ preventScroll: true })
    if (!hashPart()) focus()
    // Arama açıkken büyütece yeniden dokununca kutu boşalır.
    const on = () => { if (location.hash === '#ara') { setQ(''); focus() } }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [home])
  const mine = committees.find(c => c.id === conf?.committee)
  return <section className={home ? 'home finder' : 'finder'}>
    <form ref={box} role="search" onSubmit={e => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur() }}>
      <Text label={home ? 'Ne arıyorsun?' : 'Kelime ya da cümle yaz'} type="search" enterKeyHint="search" autoComplete="off" placeholder="veto, PCC, söz almak istiyorum" value={q} onChange={put} /></form>
    {late.length < 2 && <p><a href="#nasil">Site nasıl kullanılır?</a></p>}
    {late.length > 1 ? <Results q={late} home={home} /> : !home && <>
      <h2>Sık arananlar</h2><div className="chips">{popular.map(x => <button key={x} onClick={() => put(t(x))}>{x}</button>)}</div>
      {conf && <><h2>Senin için</h2><ul className="links">{mine && <li><a href={'#komiteler/' + mine.id.toLowerCase()}>{mine.name}</a><small>Komiten nasıl çalışır, ne yazarsın?</small></li>}{topicHref(conf.topic) !== '#konular' && <li><a href={topicHref(conf.topic)}>{conf.topic}</a><small>Konunun nedenleri, tarafları ve çözüm fikirleri</small></li>}<li><a href="#arastir">Araştır</a><small>Ülkene göre hazır aramalar ve notların</small></li></ul></>}</>}
  </section>
}

export const Search = () => <><h1>Sitede ara</h1><p className="lead">Dersler, komiteler, konular, kurallar ve kelimeler tek yerde. Yazdıkların cihazından çıkmaz.</p><Finder /></>

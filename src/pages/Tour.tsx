import { useEffect, useRef, useState } from 'react'
import { buttons } from '../data/howto'
import { inApp, isStandalone } from '../lib/inapp'
import { isNative } from '../lib/native'
import { Bag, Icon } from '../art'

const KEY = 'mun-app-tanitim', OPEN = 'mun-tanitim'
const seen = () => { try { return localStorage.getItem(KEY) === '1' } catch { return false } }
// Başka bir uygulamanın penceresinde önce “Tarayıcıda aç” uyarısı görünsün.
const inside = () => !isNative() && inApp(navigator.userAgent, isStandalone()) !== null
export const openTour = () => dispatchEvent(new Event(OPEN))

/** İlk açılışta çıkan kısa tanıtım. Kapanınca altındaki sayfa olduğu gibi durur, üstteki soru işaretiyle yeniden açılır. */
export function Tour({ first }: { first: boolean }) {
  const box = useRef<HTMLDialogElement>(null), head = useRef<HTMLHeadingElement>(null), [n, setN] = useState(0), [on, setOn] = useState(false)
  useEffect(() => {
    const open = () => { setN(0); setOn(true); if (!box.current?.open) box.current?.showModal() }, shut = () => box.current?.close()
    if (first && !seen() && !inside()) open()
    addEventListener(OPEN, open); addEventListener('hashchange', shut)
    return () => { removeEventListener(OPEN, open); removeEventListener('hashchange', shut) }
  }, []) // yalnızca açılışta
  useEffect(() => { if (on) { box.current!.scrollTop = 0; head.current?.focus() } }, [n, on])
  const close = () => box.current?.close()
  const pages = [
    ['MUN çantası nedir?', <><p>MUN’da öğrenciler Birleşmiş Milletler’i canlandırır. Sen bir ülkeyi ya da bir kişiyi temsil eder, konuşur ve ortak çözüm yazarsın.</p><p>MUN çantası seni buna hazırlar: ne yapacağını, ne yazacağını ve salonda ne diyeceğini adım adım gösterir.</p><p><b>Ücretsizdir ve hesap istemez.</b></p></>],
    ['Nasıl kullanılır?', <ol className="howto-steps plain"><li><div><b>Konferansını gir</b><span>Tarihini ve ülkeni ya da karakterini yaz. Bilmiyorsan geç.</span></div></li><li><div><b>Her gün Bugün’e bak</b><span>O günün birkaç kısa adımı seni bekler.</span></div></li><li><div><b>Salonda Oturum modunu aç</b><span>Ne istediğine dokun, söyleyeceğin cümle çıksın.</span></div></li></ol>],
    ['Nerede ne var?', <><ul className="where">{buttons.map(([href, name, what]) => <li key={href}><i><Icon n={href.slice(1)} /></i><div><b>{name}</b><span>{what}</span></div></li>)}</ul><p>Aradığını bulamazsan büyütece dokun ve yaz. Bu pencereyi Bugün sayfasındaki soru işaretiyle yeniden açabilirsin.</p></>],
  ] as const
  const last = n === pages.length - 1
  return <dialog ref={box} className="tour" aria-labelledby="tour-h" onClose={() => { setOn(false); try { localStorage.setItem(KEY, '1') } catch { /* kayıt kapalıysa sonraki açılışta yine çıkar */ } }} onClick={e => { if (e.target === e.currentTarget) close() }}>
    {on && <div className="tourbox"><div className="tourtop"><Bag look={n * 4 - 4} /><p>{`${n + 1} / ${pages.length}`}</p><button className="shut" aria-label="Tanıtımı kapat" onClick={close}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>
      <h2 id="tour-h" ref={head} tabIndex={-1}>{pages[n][0]}</h2>{pages[n][1]}
      <div className="row">{n > 0 && <button onClick={() => setN(n - 1)}>Önceki</button>}<button className="main" onClick={() => (last ? close() : setN(n + 1))}>{last ? 'Başla' : 'Devam et'}</button>{!last && <button className="plain" onClick={close}>Tanıtımı geç</button>}{last && <a href="#nasil">Ayrıntılı anlatım</a>}</div></div>}</dialog>
}

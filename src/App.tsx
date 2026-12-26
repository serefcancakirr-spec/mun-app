import { useEffect, useState } from 'react'
import { setLang, useLang, type Lang } from './i18n'
import { useStore } from './lib/store'
import { Home, NewConference } from './pages/Home'
import { Learn } from './pages/Learn'
import { Practice } from './pages/Practice'
import { Game } from './pages/Game'
import { BadgeWatch, Daily } from './pages/Daily'
import { Topics } from './pages/Topics'
import { Handbook } from './pages/Handbook'
import { Research } from './pages/Research'
import { Reader } from './pages/Reader'
import { Translate } from './pages/Translate'
import { Write } from './pages/Write'
import { Session } from './pages/Session'
import { ChairPage } from './pages/Chair'
import { TeamPage } from './pages/Team'

const pages = [
  { id: 'panel', name: 'Panel', el: Home, conf: false },
  { id: 'gorev', name: 'Günün görevi', el: Daily, conf: false },
  { id: 'ogren', name: 'Öğren', el: Learn, conf: false },
  { id: 'alistirma', name: 'Alıştırma', el: Practice, conf: false },
  { id: 'oyun', name: 'Oyunlar', el: Game, conf: false },
  { id: 'rehber', name: 'Yazma ve usul', el: Handbook, conf: false },
  { id: 'konular', name: 'Konu rehberi', el: Topics, conf: false },
  { id: 'arastir', name: 'Araştır', el: Research, conf: true },
  { id: 'anla', name: 'Metni anla', el: Reader, conf: false },
  { id: 'ceviri', name: 'Çeviri', el: Translate, conf: false },
  { id: 'yaz', name: 'Yaz', el: Write, conf: true },
  { id: 'kurallar', name: 'Kurallar', el: Session, conf: false },
  { id: 'baskan', name: 'Başkan masası', el: ChairPage, conf: false },
  { id: 'takim', name: 'Takım', el: TeamPage, conf: false },
]
/** '#ogren/paper' gibi adreslerde ilk parça sayfayı seçer. */
const pageOf = (hash: string) => pages.find(p => p.id === hash.slice(1).split('/')[0]) ?? pages[0]

/** Her sayfanın üstünde duran dil seçimi. Dil adları kendi dillerinde yazılır. */
function LangSwitch() {
  const lang = useLang(), { say } = useStore(), [busy, setBusy] = useState(false)
  const pick = async (l: Lang) => { setBusy(true); if (!await setLang(l)) say('İngilizce yüklenemedi. Bağlantını kontrol edip yeniden dene.'); setBusy(false) }
  return <div className="lang" role="group" aria-label="Dil">{([['tr', 'TR', 'Türkçe'], ['en', 'EN', 'English']] as [Lang, string, string][]).map(([l, short, name]) => <button key={l} lang={l} title={name} aria-pressed={lang === l} disabled={busy} onClick={() => pick(l)}>{short}</button>)}</div>
}

export function App() {
  useLang()
  const { data, conf, update, notice, dismiss, saved } = useStore()
  const [hash, setHash] = useState(location.hash)
  const page = pageOf(hash)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const on = () => { setHash(location.hash); setMenu(false); dismiss(); scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  })
  const Page = page.el
  return <div className="app">
    <header className="side">
      <div className="brand"><a href="#panel">MUN çantası</a><LangSwitch /><button className="menu" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>{menu ? 'Kapat' : 'Menü'}</button></div>
      <nav id="nav" className={menu ? 'open' : ''}>{pages.map(p => <a key={p.id} href={'#' + p.id} aria-current={p === page ? 'page' : undefined} onClick={() => setMenu(false)}>{p.name}</a>)}</nav>
      {data.conferences.length > 1 && <label className="switch">Konferans<select id="conf-switch" value={conf?.id} onChange={e => update(d => ({ ...d, active: e.target.value }))}>{data.conferences.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
    </header>
    <main>
      {!saved && <p className="warn">Tarayıcı kayda izin vermiyor. Sayfayı kapatırsan yazdıkların kaybolur.</p>}
      {page.conf && !conf
        ? <><h1>{page.name}</h1><p className="lead">Bu bölüm ülkene ve konuna göre hazırlanır. Bir ülke ve konu seçmen yeter. Yalnızca öğrenmek istiyorsan merak ettiğin ülkeyle dene.</p><NewConference /></>
        : <Page key={page.conf ? conf?.id : hash} />}
    </main>
    <BadgeWatch />
    {notice && <div className="toast" role="status"><span>{notice.text}</span>{notice.undo && <button onClick={notice.undo}>Geri al</button>}<button onClick={dismiss}>Kapat</button></div>}
  </div>
}

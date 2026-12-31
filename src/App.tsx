import { useEffect, useState } from 'react'
import { setLang, t, useLang, type Lang } from './i18n'
import { Bag, Hall, Icon, Says } from './art'
import { InApp } from './pages/InApp'
import { Search } from './pages/Search'
import { arrive, goBack } from './lib/back'
import { useMuns } from './lib/upcoming'
import { setPlaces } from './lib/search'
import { useStore } from './lib/store'
import { Backup, Home, NewConference } from './pages/Home'
import { Hub } from './pages/Hub'
import { Welcome } from './pages/Welcome'
import { Learn } from './pages/Learn'
import { Practice } from './pages/Practice'
import { Game } from './pages/Game'
import { BadgeWatch, Daily } from './pages/Daily'
import { Topics } from './pages/Topics'
import { Committees } from './pages/Committees'
import { Handbook } from './pages/Handbook'
import { Research } from './pages/Research'
import { Reader } from './pages/Reader'
import { Translate } from './pages/Translate'
import { Write } from './pages/Write'
import { Rehearse } from './pages/Rehearse'
import { isNative, styleBars } from './lib/native'
import { Remind, RemindWatch } from './pages/Remind'
import { Privacy } from './pages/Privacy'
import { Sources } from './pages/Sources'
import { HowTo } from './pages/HowTo'
import { openTour, Tour } from './pages/Tour'
import { Talks } from './pages/Talk'
import { Character } from './pages/Character'
import { Feedback } from './pages/Feedback'
import { Suggest } from './pages/Suggest'
import { Upcoming } from './pages/Upcoming'
import { Room } from './pages/Room'
import { Session } from './pages/Session'
import { ChairPage } from './pages/Chair'
import { TeamPage } from './pages/Team'

const pages = [
  { id: 'panel', tab: 'panel', name: 'Bugün', about: 'Planın, bugünün adımları, ülken ya da karakterin', el: Home, conf: false },
  { id: 'gorev', tab: 'panel', name: 'Günün görevi', about: 'Her gün üç kısa soru, bir cümle ve rozetler', el: Daily, conf: false },
  { id: 'munlar', tab: 'panel', name: 'Yaklaşan MUN’lar', about: 'Konferans tarihleri ve sayfaları', el: Upcoming, conf: false },
  { id: 'ogren', tab: 'ogren', name: 'Öğren', about: 'Sıfırdan başlayan kısa dersler', el: Learn, conf: false },
  { id: 'komiteler', tab: 'hazirlan', name: 'Komiteler', about: 'Kimi temsil edersin, ne yazarsın, nasıl karar alınır?', el: Committees, conf: false },
  { id: 'karakter', tab: 'hazirlan', name: 'Karakterim', about: 'Kriz, senato ya da mahkemedeysen: ne istersin, neye gücün yeter?', el: Character, conf: false },
  { id: 'konular', tab: 'hazirlan', name: 'Konu rehberi', about: 'Konunu, tarafları ve çözüm fikirlerini anla', el: Topics, conf: false },
  { id: 'arastir', tab: 'hazirlan', name: 'Araştır', about: 'Ülkene ya da karakterine göre hazır aramalar ve notların', el: Research, conf: true },
  { id: 'rehber', tab: 'hazirlan', name: 'Yazma ve usul', about: 'Study guide, position paper, karar ve konuşma için örnekli rehberler', el: Handbook, conf: false },
  { id: 'yaz', tab: 'hazirlan', name: 'Yaz', about: 'Position paper’ını, konuşmanı ve kararını yaz', el: Write, conf: true },
  { id: 'anla', tab: 'hazirlan', name: 'Metni anla', about: 'BM metnini yapıştır, kalıpların Türkçesini gör', el: Reader, conf: false },
  { id: 'ceviri', tab: 'hazirlan', name: 'Çeviri', about: 'MUN sözlüğü, hazır cümleler ve metin çevirisi', el: Translate, conf: false },
  { id: 'salon', tab: 'oturum', name: 'Oturum modu', about: 'Komitedeyken aç: ne diyeceğin, süre, hızlı not ve oylama', el: Room, conf: false },
  { id: 'kurallar', tab: 'oturum', name: 'Kurallar', about: 'Yapmak istediğini bul, İngilizcesini söyle', el: Session, conf: false },
  { id: 'alistirma', tab: 'oturum', name: 'Alıştırma', about: 'Oturumda yaşanacak anları önceden dene', el: Practice, conf: false },
  { id: 'sohbet', tab: 'oturum', name: 'Caucus sohbeti', about: '22 farklı sohbet: tanış, pazarlık et, zor anları çöz', el: Talks, conf: false },
  { id: 'prova', tab: 'oturum', name: 'Kürsü provası', about: 'Konuşmanı sesini kaydederek dene, heyecanını yen', el: Rehearse, conf: false },
  { id: 'oyun', tab: 'oturum', name: 'Oyunlar', about: 'On dakikalık komite oyunu ve üç kriz', el: Game, conf: false },
  { id: 'baskan', tab: 'daha', name: 'Başkan masası', about: 'Başkanlar için yoklama, konuşmacılar ve oylama', el: ChairPage, conf: false },
  { id: 'takim', tab: 'daha', name: 'Takım', about: 'Danışmanlar için: kime nerede destek gerekiyor?', el: TeamPage, conf: false },
]
const linksOf = (tab: string) => pages.filter(p => p.tab === tab)
/** Telefonda alttaki beş düğme */
const tabs = [
  { id: 'panel', name: 'Bugün' },
  { id: 'ogren', name: 'Öğren' },
  { id: 'hazirlan', name: 'Hazırlan' },
  { id: 'oturum', name: 'Oturum' },
  { id: 'daha', name: 'Daha fazla' },
]
const hubs = [
  { id: 'hazirlan', tab: 'hazirlan', name: 'Hazırlan', conf: false, el: () => <Hub title="Hazırlan" lead="Konunu anla, ülkeni ya da karakterini araştır, yazını yaz." links={linksOf('hazirlan')} art={<Says><p>Konunu bilmiyorsan <b>Konu rehberi</b> ile başla. Türkçe, kısa ve kaynağı hazır.</p></Says>} /> },
  { id: 'oturum', tab: 'oturum', name: 'Oturum', conf: false, el: () => <Hub title="Oturum" lead="Salonda ne diyeceğini bul, önceden dene." links={linksOf('oturum')} art={<Hall />} /> },
  { id: 'daha', tab: 'daha', name: 'Daha fazla', conf: false, el: () => <Hub title="Daha fazla" lead="Başkanlar, danışmanlar ve ayarlar için." art={<div className="pals"><Bag look={4} /><Bag /><Bag look={-4} /></div>} links={[...linksOf('daha'), { id: 'nasil', name: 'Nasıl kullanılır?', about: 'Site nasıl çalışır, ne yapmak için nereye girilir?' }, { id: 'gorev', name: 'Günün görevi ve rozetler', about: 'Her gün üç kısa soru, bir cümle' }, { id: 'baslangic', name: 'Başlangıç soruları', about: 'Konferans tarihini, ülkeni ve planını yeniden ayarla' }, { id: 'geribildir', name: 'Geri bildirim', about: 'Bozuk, eksik ya da yanlış bir şeyi bildir' }, { id: 'gizlilik', name: 'Gizlilik', about: 'Hangi bilgi nerede durur?' }, { id: 'kaynaklar', name: 'Kaynaklar ve telif', about: 'Bilgiler nereden geldi, hangi lisanslar kullanıldı?' }]}>{isNative() && <Remind />}<Backup /></Hub> },
  { id: 'gizlilik', tab: 'daha', name: 'Gizlilik', conf: false, el: Privacy },
  { id: 'kaynaklar', tab: 'daha', name: 'Kaynaklar ve telif', conf: false, el: Sources },
  { id: 'nasil', tab: 'panel', name: 'Nasıl kullanılır?', conf: false, el: HowTo },
  { id: 'geribildir', tab: 'daha', name: 'Geri bildirim', conf: false, el: Feedback },
  { id: 'baslangic', tab: 'panel', name: 'Başlangıç soruları', conf: false, el: Welcome },
  { id: 'ara', tab: 'panel', name: 'Sitede ara', conf: false, el: Search },
  { id: 'oner', tab: 'panel', name: 'Konferans öner', conf: false, el: Suggest },
  { id: 'katil', tab: 'panel', name: 'Konferansa katıl', conf: false, el: Welcome },
]
setPlaces([...pages, { id: 'nasil', name: 'Nasıl kullanılır?', about: 'Site nasıl çalışır, ne yapmak için nereye girilir?' }, { id: 'daha', name: 'Yedek ve ayarlar', about: 'Yedek al, başka cihaza taşı' }, { id: 'oner', name: 'Konferans öner', about: 'Listede olmayan bir konferansı bildir' }, { id: 'geribildir', name: 'Geri bildirim', about: 'Bozuk, eksik ya da yanlış bir şeyi bildir' }])
/** '#ogren/paper' gibi adreslerde ilk parça sayfayı seçer. */
const pageOf = (hash: string) => [...pages, ...hubs].find(p => p.id === hash.slice(1).split('/')[0]) ?? pages[0]

/** public/icon.svg ile aynı çizim, zeminsiz */
const Logo = () => <svg className="logo" viewBox="50 86 412 338" aria-hidden="true"><path d="M186 176v-34a30 30 0 0 1 30-30h80a30 30 0 0 1 30 30v34" fill="none" stroke="currentColor" strokeWidth="34" /><path d="M88 170H424a30 30 0 0 1 30 30V386a30 30 0 0 1 -30 30H88a30 30 0 0 1 -30 -30V200a30 30 0 0 1 30 -30zM96 364V222H130.68L158 287.32L185.32 222H220V364H186V281.64L158 344.12L130 281.64V364H96zM232 222H264V318a14 14 0 0 0 14 14H270a14 14 0 0 0 14 -14V222H316V324a40 40 0 0 1 -40 40H272a40 40 0 0 1 -40 -40zM328 364V222H360L386 304.36V222H418V364H386L360 281.64V364z" fill="currentColor" fillRule="evenodd" /></svg>

/** Her sayfanın üstünde duran dil seçimi. Dil adları kendi dillerinde yazılır. */
function LangSwitch() {
  const lang = useLang(), { say } = useStore(), [busy, setBusy] = useState(false)
  const pick = async (l: Lang) => { setBusy(true); if (!await setLang(l)) say('İngilizce yüklenemedi. Bağlantını kontrol edip yeniden dene.'); setBusy(false) }
  return <div className="lang" role="group" aria-label="Dil">{([['tr', 'TR', 'Türkçe'], ['en', 'EN', 'English']] as [Lang, string, string][]).map(([l, short, name]) => <button key={l} lang={l} title={name} aria-pressed={lang === l} disabled={busy} onClick={() => pick(l)}>{short}</button>)}</div>
}

export function App() {
  const lang = useLang()
  useMuns()
  const { data, conf, update, notice, dismiss, saved } = useStore()
  const [hash, setHash] = useState(location.hash)
  const page = pageOf(hash)
  useEffect(() => {
    const on = () => { setHash(location.hash); dismiss(); const y = arrive(); scrollTo(0, 0); if (y) requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, y))) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  })
  useEffect(() => { styleBars().catch(() => {}); document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(document.querySelector('.side')!).backgroundColor) }, [page.id])
  // Sekmede, geçmişte ve ekran okuyucuda hangi sayfanın açık olduğu görünsün.
  useEffect(() => { const h = document.querySelector('main h1')?.textContent, app = t('MUN çantası'); document.title = page.id === 'panel' || !h ? app : `${h} | ${app}` }, [hash, page.id, lang])
  const Page = page.el
  const link = (p: { id: string; name: string }) => <a key={p.id} href={'#' + p.id} aria-current={p.id === page.id ? 'page' : undefined}><Icon n={p.id} />{p.name}</a>
  return <div className="app" data-world={page.tab}>
    <header className="side">
      <div className="brand">{page.id !== 'panel' && <button className="goback" aria-label="Geri, önceki sayfa" onClick={() => goBack(page.tab)}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>Geri</button>}<a href="#panel"><Logo /><span>MUN çantası</span></a>{page.id === 'panel' && <button className="tourask" aria-label="Nasıl kullanılır?" title="Nasıl kullanılır?" onClick={openTour}>?</button>}<a className="seek" href="#ara" aria-label="Sitede ara" title="Sitede ara" aria-current={page.id === 'ara' ? 'page' : undefined}><Icon n="arastir" /></a><LangSwitch /></div>
      <nav id="nav" aria-label="Bölümler">{tabs.map(t => <div key={t.id}>{linksOf(t.id).length > 1 && <h2>{t.id === 'panel' ? 'Planım' : t.name}</h2>}{linksOf(t.id).map(link)}{t.id === 'daha' && link({ id: 'daha', name: 'Yedek ve ayarlar' })}</div>)}</nav>
      {data.conferences.length > 1 && <label className="switch">Konferans<select id="conf-switch" value={conf?.id} onChange={e => update(d => ({ ...d, active: e.target.value }))}>{data.conferences.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
    </header>
    <main>
      {!saved && <p className="warn">Bu cihaz kayda izin vermiyor. Sayfayı kapatırsan yazdıkların kaybolur.</p>}
      {['panel', 'baslangic', 'katil'].includes(page.id) && <InApp />}
      {page.conf && !conf
        ? <><h1>{page.name}</h1><p className="lead">Bu bölüm ülkene ya da karakterine göre hazırlanır. Birini ve konunu seçmen yeter. Yalnızca öğrenmek istiyorsan merak ettiğin ülkeyle dene.</p><NewConference /></>
        : <Page key={page.conf ? conf?.id : hash} />}
    </main>
    {page.id !== 'salon' && <nav className="tabbar" aria-label="Ana menü">{tabs.map(t => <a key={t.id} href={'#' + t.id} aria-current={t.id === page.tab ? (t.id === page.id ? 'page' : 'true') : undefined}><Icon n={t.id} />{t.name}</a>)}</nav>}
    <BadgeWatch /><RemindWatch /><Tour first={['panel', 'baslangic', 'katil'].includes(page.id)} />
    {notice && <div className="toast" role="status"><span>{notice.text}</span>{notice.undo && <button onClick={notice.undo}>Geri al</button>}<button onClick={dismiss}>Kapat</button></div>}
  </div>
}

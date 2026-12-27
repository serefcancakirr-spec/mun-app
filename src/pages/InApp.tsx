import { useState } from 'react'
import { inApp, isStandalone } from '../lib/inapp'
import { isNative } from '../lib/native'
import { useStore } from '../lib/store'
import { Copy } from '../ui'
import { isNew } from './Welcome'

const KEY = 'mun-app-pencere'
const closed = () => { try { return localStorage.getItem(KEY) === '1' } catch { return false } }

/** Başka bir uygulamanın penceresinde açılınca çıkan uyarı. Bizim Android uygulamamızda çıkmaz. */
export function InApp() {
  const { data } = useStore(), [app] = useState(() => (isNative() ? null : inApp(navigator.userAgent, isStandalone()))), [hide, setHide] = useState(closed)
  if (app === null || hide) return null
  const close = () => { setHide(true); try { localStorage.setItem(KEY, '1') } catch { /* kayıt kapalıysa uyarı sonraki açılışta yine çıkar */ } }
  return <aside className="warn inapp" aria-label="Tarayıcıda aç"><h2>Tarayıcıda aç</h2>
    <p>{app ? `Bu sayfa ${app} içinde açıldı.` : 'Bu sayfa başka bir uygulamanın içinde açıldı.'} Yazdıkların burada kalır, sonra Chrome ya da Safari’den girersen bulamazsın.</p>
    {/* Instagram’ın Türkçe menüsünde yazan ad */}
    <p>{app === 'Instagram' ? 'Köşedeki üç noktaya dokun, “Harici tarayıcıda aç”ı seç.' : 'Köşedeki üç noktaya ya da menüye dokun, “Tarayıcıda aç”ı seç.'} Bulamazsan bağlantıyı kopyalayıp tarayıcına yapıştır.</p>
    {!isNew(data) && <p>Burada yazdıkların varsa önce <a href="#daha">yedeğini kopyala</a>, sonra tarayıcıda yükle.</p>}
    <div className="row"><Copy text={location.href}>Bağlantıyı kopyala</Copy><button className="plain" onClick={close}>Burada devam et</button></div></aside>
}

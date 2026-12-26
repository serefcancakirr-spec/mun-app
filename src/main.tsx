import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/standard.css'
import './styles.css'
import { savedLang, setLang } from './i18n'
import { App } from './App'
import { StoreProvider } from './lib/store'

const start = () => createRoot(document.getElementById('root')!).render(<StrictMode><StoreProvider><App /></StoreProvider></StrictMode>)
// İngilizce seçiliyse önce sözlük yüklenir. Türkçede bekleme olmaz.
if (savedLang() === 'en') setLang('en').then(start)
else start()

async function enableOffline() {
  const sw = navigator.serviceWorker
  if (!sw) return
  await sw.register('./sw.js')
  await sw.ready
  // İlk açılışta sayfa henüz denetlenmediği için dosyaları bir kez daha isteyip önbelleğe alırız.
  const urls = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith(location.origin))
  await (await caches.open('mun-1')).addAll(['./', ...new Set(urls)])
}
// Kısıtlı ortamlarda service worker kullanılamayabilir. Uygulama onsuz da çalışır.
if (import.meta.env.PROD) enableOffline().catch(() => {})

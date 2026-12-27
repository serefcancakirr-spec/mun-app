import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/baloo-2/wght.css'
import '@fontsource-variable/nunito/wght.css'
import './styles.css'
import './look.css'
import { savedLang, setLang } from './i18n'
import { App } from './App'
import { clearShared, isNative, listenBack, listenLinks, restoreCopy } from './lib/native'
import { listenReminders } from './lib/reminders'
import { refreshMuns } from './lib/upcoming'
import { startBack } from './lib/back'
import { StoreProvider } from './lib/store'

startBack()
const start = () => createRoot(document.getElementById('root')!).render(<StrictMode><StoreProvider><App /></StoreProvider></StrictMode>)
// İngilizce seçiliyse önce sözlük yüklenir. Türkçede bekleme olmaz.
const open = () => { if (savedLang() === 'en') setLang('en').then(start); else start() }
if (isNative()) {
  restoreCopy().then(open).then(() => listenLinks()).catch(() => {})
  refreshMuns().catch(() => {})
  // Klasör yoksa hata verir, sorun değildir.
  clearShared().catch(() => {})
  listenBack().catch(() => {})
  listenReminders().catch(() => {})
} else open()

async function enableOffline() {
  const sw = navigator.serviceWorker
  if (!sw) return
  await sw.register('./sw.js')
  await sw.ready
  // İngilizcesi de internetsiz açılsın. Veri tasarrufu açıksa indirilmez.
  if (!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData) await import('./i18n/en.json').catch(() => {})
  // İlk açılışta sayfa henüz denetlenmediği için dosyaları bir kez daha isteyip önbelleğe alırız.
  const urls = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith(location.origin))
  await (await caches.open('mun-1')).addAll(['./', ...new Set(urls)])
}
// Kısıtlı ortamlarda service worker kullanılamayabilir. Uygulama onsuz da çalışır.
// Telefon uygulamasında bütün dosyalar zaten cihazdadır.
if (import.meta.env.PROD && !isNative()) enableOffline().catch(() => {})

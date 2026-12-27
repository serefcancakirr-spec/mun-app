import { canStep } from './back'
import { SITE } from './site'

/** Telefon uygulamasında tarayıcının yapamadığı işler. Sitede bu dosya tarayıcı karşılıklarını kullanır, eklentiler hiç indirilmez. */
interface Cap { isNativePlatform?: () => boolean }
export const isNative = () => (globalThis as { Capacitor?: Cap }).Capacitor?.isNativePlatform?.() ?? false

/** Android tarafı: android/app/src/main/java/com/muncantasi/app/DevicePlugin.java */
interface Device { print(o: { name: string }): Promise<void>; speak(o: { text: string; lang: string }): Promise<void>; awake(o: { on: boolean }): Promise<void> }
let device: Promise<{ api: Device }> | null = null
// Eklenti nesnesi sarmalanır: doğrudan döndürülürse await onu bir söz sanıp bekler.
const dev = () => (device ??= import('@capacitor/core').then(m => ({ api: m.registerPlugin<Device>('Device') })))

export async function printPage() {
  if (!isNative()) return print()
  await (await dev()).api.print({ name: document.title })
}

export const canSpeak = () => isNative() || 'speechSynthesis' in globalThis
/** Okunamazsa hata verir. */
export async function speak(text: string, lang: string) {
  if (isNative()) return (await dev()).api.speak({ text, lang })
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang; u.rate = 0.9
  speechSynthesis.cancel(); speechSynthesis.speak(u)
}

/** Ekranı açık tutar. Dönen işlev bunu bitirir. */
export function keepAwake(): () => void {
  if (isNative()) {
    dev().then(d => d.api.awake({ on: true })).catch(() => {})
    return () => { dev().then(d => d.api.awake({ on: false })).catch(() => {}) }
  }
  const lock = navigator.wakeLock?.request('screen').catch(() => null)
  return () => { lock?.then(l => l?.release()).catch(() => {}) }
}

const base64 = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(b) })
/** Sitede dosyayı indirir. Uygulamada paylaşma ekranını açar, öğrenci oradan nereye koyacağını seçer. */
export async function giveFile(name: string, blob: Blob) {
  if (!isNative()) {
    const a = document.createElement('a'), url = URL.createObjectURL(blob)
    a.href = url; a.download = name; a.click()
    setTimeout(() => URL.revokeObjectURL(url), 10000)
    return
  }
  const [{ Filesystem, Directory }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')])
  const { uri } = await Filesystem.writeFile({ path: 'paylas/' + name, data: await base64(blob), directory: Directory.Cache, recursive: true })
  try { await Share.share({ files: [uri] }) } catch (e) { if (!/cancel/i.test(String((e as Error)?.message))) throw e }
}

/** Paylaşmak için yazılan geçici dosyaları siler. Paylaşılan uygulama hâlâ okuyor olabileceği için bir sonraki açılışta yapılır. */
export async function clearShared() {
  if (!isNative()) return
  const { Filesystem, Directory } = await import('@capacitor/filesystem')
  await Filesystem.rmdir({ path: 'paylas', directory: Directory.Cache, recursive: true })
}

/** Kaydın ikinci kopyası. Telefon tarayıcı alanını temizlerse uygulama buradan geri yükler. */
const kept = ['mun-app', 'mun-app-dil']
let wait: ReturnType<typeof setTimeout> | undefined
/** Sayfa yenilenirken telefonun cevabı kaybolabilir. Asıl kayıt yerindeyse kısa beklenir, değilse kopyaya daha çok süre tanınır. */
export async function restoreCopy() {
  if (!isNative() || kept.every(k => localStorage.getItem(k) !== null)) return
  await Promise.race([readCopy(), new Promise(r => setTimeout(r, localStorage.getItem(kept[0]) === null ? 5000 : 1200))])
}
async function readCopy() {
  try {
    const { Preferences } = await import('@capacitor/preferences')
    for (const key of kept) if (localStorage.getItem(key) === null) { const { value } = await Preferences.get({ key }); if (value !== null && localStorage.getItem(key) === null) localStorage.setItem(key, value) }
  } catch { /* kopya okunamazsa uygulama yine açılır */ }
}
export function saveCopy() {
  if (!isNative()) return
  clearTimeout(wait)
  wait = setTimeout(async () => {
    try {
      const { Preferences } = await import('@capacitor/preferences')
      for (const key of kept) { const value = localStorage.getItem(key); if (value !== null) await Preferences.set({ key, value }) }
    } catch { /* asıl kayıt yerinde durur */ }
  }, 400)
}

/** Telefonun geri tuşu, üst çubuktaki Geri ile aynı geçmişi kullanır: önceki sayfaya döner. Dönülecek sayfa yoksa Bugün'e gider, oradaysa uygulamadan çıkar. */
export async function listenBack() {
  if (!isNative()) return
  const { App } = await import('@capacitor/app')
  await App.addListener('backButton', () => {
    const box = document.querySelector<HTMLDialogElement>('dialog[open]')
    if (box) return box.close()
    if (['', '#', '#panel'].includes(location.hash)) App.exitApp()
    else if (canStep()) history.back()
    else location.hash = '#panel'
  })
}

/** Davet bağlantısı uygulamayı açtıysa o sayfaya gider. Android, uygulama kapalıyken gelen bağlantıyı da buraya iletir. */
export async function listenLinks() {
  if (!isNative()) return
  const { App } = await import('@capacitor/app')
  await App.addListener('appUrlOpen', ({ url }) => {
    const at = url.indexOf('#')
    if (url.startsWith(SITE) && at > 0) location.hash = url.slice(at)
  })
}

/** Alt menü beyaz olduğu için, sayfa ekranın en altına kadar uzanıyorsa oradaki sistem düğmeleri koyu çizilir. */
export async function styleBars() {
  if (!isNative()) return
  const probe = document.createElement('i')
  probe.style.cssText = 'position:fixed;visibility:hidden;height:env(safe-area-inset-bottom)'
  document.body.append(probe)
  const reaches = probe.offsetHeight > 0
  probe.remove()
  const { SystemBars, SystemBarsStyle: S, SystemBarType: B } = await import('@capacitor/core')
  // Üst çubuk açık renkli dünyalarda koyu, morda açık yazı ister.
  const dark = matchMedia('(prefers-color-scheme: dark)').matches || !!document.querySelector('[data-world=oturum]')
  await SystemBars.setStyle({ style: reaches && !dark ? S.Light : S.Dark, bar: B.StatusBar })
  await SystemBars.setStyle({ style: reaches && !document.querySelector('.room') ? S.Light : S.Dark, bar: B.NavigationBar })
}

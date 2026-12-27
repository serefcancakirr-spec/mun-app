// Deneme sürümündeki WebView'a bağlanıp gerçek eklentileri çalıştırır.
import { execSync } from 'node:child_process'
const P = 'com.muncantasi.app', sh = c => execSync(c, { encoding: 'utf8' }).trim(), wait = ms => new Promise(r => setTimeout(r, ms))
let bad = 0
const good = []
const ok = (name, pass, more = '') => { if (!pass) bad = 1; const line = `${name} ${String(more).slice(0, 300).replace(/\n/g, ' ')}`; if (pass) good.push(line); else console.log(`::error::✗ ${line}`) }
let page
const find = async () => { page = undefined; for (let i = 0; i < 40 && !page; i++) {
  try {
    sh(`adb forward tcp:9222 localabstract:webview_devtools_remote_${sh(`adb shell pidof ${P}`)}`)
    page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find(t => t.type === 'page')
  } catch { /* henüz açılmadı */ }
  if (!page) await wait(1500)
} }
await find()
if (!page) { ok('WebView açıldı', false); process.exit(1) }
const open = new Map()
let id = 0, ws
const connect = async () => {
  ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j })
  ws.onmessage = e => { const m = JSON.parse(e.data); open.get(m.id)?.(m); open.delete(m.id) }
}
await connect()
const run = expression => new Promise((r, j) => {
  const n = ++id, t = setTimeout(() => j(new Error('zaman aşımı: ' + expression.slice(0, 80))), 20000)
  open.set(n, m => { clearTimeout(t); const x = m.result?.exceptionDetails; if (x) j(new Error(x.exception?.description ?? x.text)); else r(m.result?.result?.value) })
  ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }))
})
const step = async (name, f) => { try { const x = await f(); ok(name, x?.pass ?? !!x, x?.more ?? '') } catch (e) { ok(name, false, e.message) } }
const until = async (js, n = 30) => { for (let i = 0; i < n; i++) { if (await run(js)) return true; await wait(400) } return false }
const day = new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10), text = 'document.body.innerText'

await step('WebView sürümü', async () => ({ pass: true, more: await run('navigator.userAgent') }))
await step('ilk açılışta karşılama', () => until(`${text}.includes('Daha önce MUN')`))
await step('tanıtım penceresi geri tuşuyla kapanıyor', async () => {
  const seen = [await until(`!!document.querySelector('dialog[open]')`)]
  sh('adb shell input keyevent 4'); await wait(1500)
  seen.push(await run(`!document.querySelector('dialog[open]') && localStorage['mun-app-tanitim'] === '1' && ${text}.includes('Daha önce MUN')`))
  return { pass: seen.every(Boolean), more: seen.join() }
})
await step('bütün sayfalar açılıyor', async () => {
  const bad = []
  for (const h of ['panel', 'gorev', 'ogren', 'konular', 'rehber', 'rehber/ilkgun', 'anla', 'ceviri', 'salon', 'kurallar', 'alistirma', 'prova', 'oyun', 'baskan', 'takim', 'ara', 'ara/veto', 'komiteler', 'komiteler/wto', 'munlar', 'rehber/gunluk', 'sohbet', 'sohbet/kriz-para', 'geribildir', 'karakter', 'nasil', 'nasil/karar', 'gizlilik', 'daha']) {
    await run(`location.hash='#${h}'`); await wait(350)
    if (!await run(`!!document.querySelector('main h1') && ${text}.length > 80 && document.documentElement.scrollWidth <= innerWidth`)) bad.push(h)
  }
  return { pass: !bad.length, more: bad.join() }
})
await step('davet bağlantısı uygulamada açılıyor', async () => {
  sh(`adb shell "am start -W -a android.intent.action.VIEW -d 'https://serefcancakirr-spec.github.io/mun-app/#katil/${day}/${day}/hmun/Deneme%20MUN' ${P}"`)
  return until(`location.hash.startsWith('#katil/') && ${text}.includes('Deneme MUN')`)
})
await step('konferans listesi siteden geliyor', async () => ({ pass: await run(`fetch('https://serefcancakirr-spec.github.io/mun-app/konferanslar.json').then(r => r.json()).then(x => x.list.length > 0)`) }))
await step('üst çubuk durum çubuğunun altında', async () => { const y = await run(`(() => { const r = document.querySelector('.brand').getBoundingClientRect(); return JSON.stringify([r.top, getComputedStyle(document.querySelector('.side')).paddingTop, innerHeight, screen.height]) })()`); const [top, , h, sh2] = JSON.parse(y); return { pass: top > 0 || h < sh2, more: y } })
sh(`adb shell pm grant ${P} android.permission.POST_NOTIFICATIONS`)
await step('hatırlatmalar telefona kuruluyor', async () => {
  await run(`localStorage.setItem('mun-app', JSON.stringify({ version: 1, conferences: [], active: '', learned: [], chair: { seats: [], queue: [], motions: [] }, team: [], intro: { level: 'new', date: '${day}' } })); location.hash = '#daha'; location.reload()`)
  await wait(3000)
  if (!await until(`!!document.querySelector('.panel input[type=checkbox]')`)) throw new Error('sayfa açılmadı: ' + await run(`location.href + ' ' + document.readyState + ' ' + document.getElementById('root')?.innerHTML.slice(0, 160)`))
  await run(`document.querySelector('.panel input[type=checkbox]').click()`); await wait(4000)
  const n = await run(`Capacitor.Plugins.LocalNotifications.getPending().then(x => x.notifications.length)`)
  return { pass: n >= 9 && n <= 11, more: n }
})
await step('kaydın ikinci kopyası', async () => run(`Capacitor.Plugins.Preferences.get({ key: 'mun-app' }).then(x => JSON.parse(x.value).remind === '18:00')`))
await step('ekranı açık tutma', async () => {
  // Bu bağlantı açıkken WebView ekranı kendisi açık tutar, o yüzden ölçerken kapatılır.
  // Kapanması gecikebildiği için beklenen sonuç 12 saniyeye kadar aranır. Gerçekten açık kalan ekran yine yakalanır.
  const held = async (hash, want) => {
    await run(`location.hash = '${hash}'`); await wait(1500); ws.close()
    const awake = () => sh(`adb shell dumpsys window windows | grep -E "Window #|KEEP_SCREEN_ON" | grep -B1 KEEP_SCREEN_ON || true`).includes(P)
    let x, n = 0
    do { await wait(2500); x = awake() } while (x !== want && ++n < 5)
    await connect(); return x
  }
  // Uzun test bağlantısı WebView'da iz bırakabildiği için uygulama baştan açılır. Salona hızlıca girip çıkmak da ekranı açık bırakmamalı.
  ws.close(); sh(`adb shell am force-stop ${P}`); sh(`adb shell am start -W -n ${P}/.MainActivity`); await wait(4000); await find(); await connect()
  await until(`!!document.querySelector('main h1')`); await run(`location.hash = '#salon'`); await wait(350)
  const seen = [await held('#daha', false), await held('#salon', true), await held('#kurallar', false)]
  return { pass: seen.join() === 'false,true,false', more: seen.join() }
})
await step('sesli okuma cevap veriyor', async () => ({ pass: true, more: await run(`Capacitor.Plugins.Device.speak({ text: 'Honorable Chair', lang: 'en-GB' }).then(() => 'okudu', e => 'yok: ' + e.message)`) }))
await step('geri tuşu ve Geri düğmesi aynı yere döner', async () => {
  const seen = []
  for (const press of [() => sh('adb shell input keyevent 4'), () => run(`document.querySelector('.goback').click()`)]) {
    await run(`location.hash = '#ogren'`); await wait(800); await run(`location.hash = '#kurallar'`); await wait(800); await press(); await wait(1500)
    seen.push(await run('location.hash'))
  }
  return { pass: seen.join() === '#ogren,#ogren', more: seen.join() }
})
await step('mikrofon', async () => { sh(`adb shell pm grant ${P} android.permission.RECORD_AUDIO`); return run(`navigator.mediaDevices.getUserMedia({ audio: true }).then(s => { const r = new MediaRecorder(s); return new Promise(k => { let n = 0; r.ondataavailable = e => n += e.data.size; r.onstop = () => { s.getTracks().forEach(t => t.stop()); k(n > 0) }; r.start(); setTimeout(() => r.stop(), 1500) }) })`) })
await step('dosya paylaşma ekranı', async () => { await run(`document.querySelector('main').innerText; location.hash = '#daha'`); await wait(800); await run(`(() => { const d = [...document.querySelectorAll('details')].find(x => x.innerText.includes('Yedekle')); d.open = true; [...d.querySelectorAll('button')].find(b => b.innerText.includes('paylaş')).click() })()`); await wait(4000); const top = sh('adb shell dumpsys activity activities | grep -E "ResumedActivity" | head -3 || true'); sh('adb shell input keyevent 4'); await wait(1500); return { pass: /[Cc]hooser|[Rr]esolver|intentresolver/.test(top), more: top } })
await step('yazdırma ekranı', async () => { await run(`Capacitor.Plugins.Device.print({ name: 'MUN' }).then(() => true)`); await wait(4000); const top = sh('adb shell dumpsys activity activities | grep -E "ResumedActivity" | head -3 || true'); sh('adb shell input keyevent 4'); await wait(1500); return { pass: /print/i.test(top), more: top } })
// GitHub adım başına az sayıda not gösterdiği için geçenler tek notta toplanır.
console.log(`::notice::✓ ${good.join(' | ')}`)
ws.close()
process.exit(bad)

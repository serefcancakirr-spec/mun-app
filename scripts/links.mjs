// Koddaki bütün dış bağlantıları dener. Kendi ağı kısıtlı makinede yanlış sonuç verir: node scripts/links.mjs
import { execSync } from 'node:child_process'
const skip = /ornekmun|ornek\.mun|instagram\.com\/p\/AbC|wikipedia\.org\/x|w3\.org|localhost|\$\{|wa\.me/
const urls = [...new Set(execSync(`grep -rhoE "https://[^'\\"\\\`<> ]+" src index.html`, { encoding: 'utf8' }).split('\n'))].filter(u => u && !skip.test(u)).map(u => u.replace(/[).,]+$/, ''))
const headers = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', accept: 'text/html,application/pdf,*/*', 'accept-language': 'en' }
const seen = { ok: 0, bot: [], bad: [] }
const check = async (u, again = true) => {
  try {
    const r = await fetch(u, { headers, signal: AbortSignal.timeout(20000) }); r.body?.cancel().catch(() => {})
    if (r.ok) seen.ok++
    // Bu cevaplar sayfanın yok olduğunu değil, sitenin otomatik istekleri geri çevirdiğini gösterir.
    else if ([401, 403, 405, 429, 503].includes(r.status)) seen.bot.push(`${r.status} ${u}`)
    else seen.bad.push(`${r.status} ${u}`)
  } catch (e) { if (again) return check(u, false); seen.bad.push(`${e.cause?.code ?? e.name} ${u}`) }
}
const queue = [...urls]
await Promise.all(Array.from({ length: 10 }, async () => { while (queue.length) await check(queue.pop()) }))
console.log(`::notice::${urls.length} bağlantı, ${seen.ok} açıldı, ${seen.bot.length} otomatik isteği reddetti, ${seen.bad.length} açılmadı`)
if (seen.bot.length) console.log(`::notice::Elle bak: ${seen.bot.join(' | ')}`)
if (seen.bad.length) { console.log(`::error::Açılmadı: ${seen.bad.join(' | ')}`); process.exit(1) }

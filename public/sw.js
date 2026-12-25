// Önce ağ, olmazsa önbellek: bağlantı yokken son açılan sürüm çalışır.
const CACHE = 'mun-1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  e.respondWith((async () => {
    const cache = await caches.open(CACHE)
    try {
      const res = await fetch(e.request)
      if (res.ok) await cache.put(e.request, res.clone())
      return res
    } catch {
      return (await cache.match(e.request, { ignoreSearch: true, ignoreVary: true }))
        ?? (e.request.mode === 'navigate' ? await cache.match('./', { ignoreVary: true }) : undefined)
        ?? Response.error()
    }
  })())
})

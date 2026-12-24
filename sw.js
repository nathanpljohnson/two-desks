const NAME = 'two-desks-220f7460f8'
const FILES = ["./","assets/index-3y3hAFun.js","assets/index-CeBwdJeX.css","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"]
const FONTS = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap'

async function saveFonts(cache) {
  const css = await fetch(FONTS)
  const urls = [...(await css.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1])
  await cache.addAll(urls)
  await cache.put(FONTS, css)
}

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil((async () => {
    const cache = await caches.open(NAME)
    await cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))
    await saveFonts(cache).catch(() => {})
  })())
})

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('two-desks-') && k !== NAME) await caches.delete(k)
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return
  e.respondWith((async () => {
    const cache = await caches.open(NAME)
    const hit = await cache.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreVary: true })
    if (hit) return hit
    const res = await fetch(e.request)
    if (res.ok && new URL(e.request.url).hostname.startsWith('fonts.')) await cache.put(e.request, res.clone())
    return res
  })())
})

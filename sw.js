// Lets EcoSphere open without internet.
// The page itself always comes from the network first, so a new deploy shows up right away.
// Change CACHE if a file in photo-check/ or icons/ ever changes.
const CACHE = 'ecosphere-1';
const SHELL = ['./', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ecosphere-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const {request} = e, url = new URL(request.url), here = url.origin === location.origin;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    const root = new URL('./', location).pathname;
    if (!here || ![root, root + 'index.html'].includes(url.pathname)) return; // only the app page itself
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(request);
        if (fresh.ok) e.waitUntil(cache.put('./', fresh.clone()));
        return fresh;
      } catch (err) {
        const saved = await cache.match('./');
        if (saved) return saved;
        throw err;
      }
    })());
    return;
  }
  // Icons, the photo model and fonts rarely change: use the saved copy, or fetch it once
  const keep = here ? /\/(photo-check|icons)\/|\/manifest\.webmanifest$/.test(url.pathname) : ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname);
  if (keep) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE), saved = await cache.match(request);
      if (saved) return saved;
      const fresh = await fetch(request);
      if (fresh.ok || fresh.type === 'opaque') e.waitUntil(cache.put(request, fresh.clone()));
      return fresh;
    })());
  }
});

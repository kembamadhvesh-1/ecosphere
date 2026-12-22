// Lets EcoSphere open without internet.
// The page itself always comes from the network first, so a new deploy shows up right away. The saved copy steps in when there is no answer.
// Change CACHE if a file in photo-check/, icons/ or fonts/ ever changes.
const CACHE = 'ecosphere-1';
const SHELL = ['./', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'fonts/figtree.woff2', 'fonts/pixelify-sans.woff2'];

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
      const cache = await caches.open(CACHE), saved = await cache.match('./');
      const live = fetch(request).then(fresh => {
        if (fresh.ok) e.waitUntil(cache.put('./', fresh.clone()));
        return fresh;
      });
      if (!saved) return live;
      // Wi-Fi that connects but never answers shouldn't leave a blank page, so give it 4 seconds
      const slow = new Promise(done => setTimeout(done, 4000, saved));
      return Promise.race([live.catch(() => saved), slow]);
    })());
    return;
  }
  // Icons, the photo model and fonts rarely change: use the saved copy, or fetch it once
  const keep = here && /\/(photo-check|icons|fonts)\/|\/manifest\.webmanifest$/.test(url.pathname);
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

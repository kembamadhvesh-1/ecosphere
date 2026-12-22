// Lets EcoSphere open without internet.
// The page and its scripts always come from the network first, so a new deploy shows up right away. The saved copy steps in when there is no answer.
// Change CACHE if a file in photo-check/, icons/ or fonts/ ever changes.
const CACHE = 'ecosphere-3';
const SHELL = ['./', 'check.js', 'app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'fonts/figtree.woff2', 'fonts/gabarito.woff2'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ecosphere-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const old = new Set(); // windows that got the saved page, so they get the scripts saved with it
self.addEventListener('fetch', e => {
  const {request} = e, url = new URL(request.url), here = url.origin === location.origin;
  if (request.method !== 'GET') return;
  const root = new URL('./', location).pathname, name = here && url.pathname.startsWith(root) ? url.pathname.slice(root.length) : null;
  const script = name === 'app.js' || name === 'check.js';
  if (request.mode === 'navigate' || script) {
    if (!script && name !== '' && name !== 'index.html') return; // only the app page itself
    const key = script ? name : './';
    e.respondWith((async () => {
      const cache = await caches.open(CACHE), saved = await cache.match(key);
      if (script && saved && old.has(e.clientId)) return saved;
      const useSaved = () => { if (!script) old.add(e.resultingClientId); return saved; };
      const live = fetch(request).then(fresh => {
        if (fresh.ok) e.waitUntil(cache.put(key, fresh.clone()));
        return fresh;
      });
      if (!saved) return live;
      // Wi-Fi that connects but never answers shouldn't leave a blank page, so give it 4 seconds
      const slow = new Promise(done => setTimeout(done, 4000));
      return await Promise.race([live.catch(() => null), slow]) || useSaved();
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

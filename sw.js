const V = 'hb-1796871883';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'cloud.js', 'cars.json', 'wiki.json', 'otd.json', 'photos.json', 'img/063.jpg', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'hb-img').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname === 'static.wikia.nocookie.net') {   // diecast photos: keep the ones you've seen for offline
    e.respondWith(caches.open('hb-img').then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // app files: network first so updates show up, cache when offline
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) caches.open(V).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

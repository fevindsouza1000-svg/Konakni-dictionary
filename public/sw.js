// Offline support. After the first visit, the app and the whole dictionary
// are saved on the device, so search works with no internet.
const CACHE = 'konkani-v1';
const START = ['/', '/about/', '/data/entries.json', '/manifest.webmanifest'];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(START)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Try the network first so updates arrive; fall back to the saved copy when offline.
self.addEventListener('fetch', ev => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== location.origin) return;
  ev.respondWith(
    fetch(ev.request)
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(ev.request, copy)); return res; })
      .catch(() => caches.match(ev.request).then(r => r || caches.match('/')))
  );
});

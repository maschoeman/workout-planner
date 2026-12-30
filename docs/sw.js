// Keeps the whole app on the phone, so it opens with no connection. VERSION is set by build.py.
const CACHE = 'workouts-3467dd93f8', FILES = ['./', 'style.css', 'library.js', 'engine.js', 'figures.js', 'app.js', 'archivo.woff2', 'anthropic.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache:'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('workouts-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // calls to Claude go straight out
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch:true })).then(r => r || fetch(e.request)));
});

const CACHE = 'grocery-v2';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png']))));
// Use the network first, fall back to the saved copy when offline
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).catch(() => caches.match(e.request))));

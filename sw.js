/* Service Worker — Colle Coach Pro */
const CACHE = 'colle-v1';
const CDN_CACHE = 'colle-cdn-v1';

const LOCAL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const CDN = [
  'https://cdn.jsdelivr.net/npm/chess.js@0.10.3/chess.min.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(LOCAL))
      .then(() => caches.open(CDN_CACHE))
      .then(c => Promise.all(CDN.map(u =>
        fetch(u, { mode: 'cors' })
          .then(r => r.ok ? c.put(u, r) : null)
          .catch(() => null)
      )))
      .catch(err => console.warn('[SW] precache:', err))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys
        .filter(k => k !== CACHE && k !== CDN_CACHE)
        .map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  const sameOrigin = url.startsWith(self.location.origin);
  const isCDN = CDN.some(u => url === u);

  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.ok) {
          if (sameOrigin && res.type === 'basic') {
            caches.open(CACHE).then(c => c.put(e.request, res.clone()));
          } else if (isCDN) {
            caches.open(CDN_CACHE).then(c => c.put(e.request, res.clone()));
          }
        }
        return res;
      }).catch(() => {
        if (e.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});

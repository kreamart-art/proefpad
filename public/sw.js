// Lichte service worker: app-shell cachen + offline-terugval.
// Reken op iOS niet op betrouwbare background sync — dit is "mooi meegenomen".
const CACHE = 'proefpad-v1';
const SHELL = ['/', '/offline', '/manifest.webmanifest', '/icons/icon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigaties: network-first met offline-terugval (data nooit uit stale cache tonen).
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('/offline').then((r) => r || caches.match('/'))));
    return;
  }

  // Statische assets: cache-first.
  if (url.pathname.startsWith('/icons/') || url.pathname.startsWith('/_next/static/')) {
    e.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }))
    );
  }
});

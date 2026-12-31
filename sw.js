// Nita Literary Club — Lightweight Service Worker
// Network-first for code so updates appear live.
// Cache-first for heavy static art/icons only.
// Never intercepts Firebase Auth / Firestore network requests.

const CACHE_NAME = 'nlc-shell-v10';
const SHELL_ASSETS = [
  './assets/castle-night-4k.webp',
  './assets/lantern.webp?v=2',
  './assets/icon-192.png?v=2',
  './assets/icon-512.png?v=2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Never intercept cross-origin requests (Firebase Auth, Firestore, CDN)
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML, CSS, JS, and manifest
  const isCode =
    req.mode === 'navigate' ||
    /\.(html|css|js|webmanifest)(\?|$)/.test(url.pathname);

  if (isCode) {
    event.respondWith(
      fetch(req).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Cache-first for local static media (4K castle, lantern, icons)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      });
    })
  );
});

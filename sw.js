const CACHE_NAME = 'afterglow-atelier-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './css/shared.css',
  './js/theme-boot.js',
  './js/shared-utils.js',
  './js/shared-veil.js',
  './js/shared-realism.js',
  './js/shared-datasets.js',
  './js/shared-collages.js',
  './js/shared-ref-picker.js',
  './js/shared-scenes.js',
  './js/shared-option-browser.js',
  './js/studio-engine.js',
  './js/shared-shell.js',
  './js/shared-vault.js',
  './js/shared-handoff.js',
  './js/shared-linter.js',
  './js/shared-synergy.js',
  './js/shared-tools.js',
  './js/shared-features.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return resp;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});

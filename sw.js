const CACHE_NAME = 'afterglow-atelier-v5';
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
  './js/shared-features.js',
  './photoshoot.html',
  './salon.html',
  './tattoo.html',
  './makeup_spa.html',
  './video.html',
  './storyboard.html',
  './romance.html',
  './gym.html',
  './beach_resort.html',
  './transformation.html',
  './image_doctor.html',
  './js/studios/photoshoot.js',
  './js/studios/salon.js',
  './js/studios/tattoo.js',
  './js/studios/makeup_spa.js',
  './js/studios/video.js',
  './js/studios/storyboard.js',
  './js/studios/romance.js',
  './js/studios/gym.js',
  './js/studios/beach_resort.js',
  './js/studios/transformation.js',
  './js/studios/image_doctor.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        CORE_ASSETS.map((asset) =>
          cache.add(asset).catch((err) => {
            console.warn('[SW] Precache failed for asset:', asset, err);
            throw err;
          })
        )
      ))
      .then((results) => {
        const failed = results.filter((r) => r.status === 'rejected').length;
        if (failed > 0) {
          console.warn(`[SW] Installed with ${failed} failed precache asset(s).`);
        }
      })
      .then(() => self.skipWaiting())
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
  // Network-first for app assets so updates take effect immediately, with offline cache fallback
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});

const CACHE_NAME = 'afterglow-atelier-v64';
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
  './js/data-photoshoot-extra-collages.js',
  './js/data-single-packs.js',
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

let precacheIncomplete = false;

self.addEventListener('install', (event) => {
  precacheIncomplete = false;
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
          precacheIncomplete = true;
          console.warn(`[SW] Installed with ${failed} failed precache asset(s).`);
        }
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      let safeToPrune = !precacheIncomplete;
      if (safeToPrune) {
        try {
          const cache = await caches.open(CACHE_NAME);
          const criticalAssets = ['./', './index.html', './css/shared.css', './js/studio-engine.js'];
          const checks = await Promise.all(
            criticalAssets.map((asset) => cache.match(asset, { ignoreSearch: true }))
          );
          if (checks.some((m) => !m)) {
            safeToPrune = false;
            console.warn('[SW] Skipping old cache deletion: critical assets missing from', CACHE_NAME);
          }
        } catch (err) {
          safeToPrune = false;
          console.warn('[SW] Skipping old cache deletion due to cache check error:', err);
        }
      }
      if (safeToPrune) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first, cache under clean URL (no query string),
  // and fall back ignoring search params or to ./index.html so index.html?hub=1 works offline.
  if (event.request.mode === 'navigate') {
    const cleanUrl = url.origin + url.pathname;
    event.respondWith(
      fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cleanUrl, copy)).catch(() => {});
          }
          return resp;
        })
        .catch(() =>
          caches.match(cleanUrl, { ignoreSearch: true })
            .then((hit) => hit || caches.match(event.request, { ignoreSearch: true }))
            .then((hit) => hit || caches.match('./index.html', { ignoreSearch: true }))
        )
    );
    return;
  }

  // Network-first for app assets so updates take effect immediately, with offline cache fallback
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});

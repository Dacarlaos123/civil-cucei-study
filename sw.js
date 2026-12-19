/* CivilCUCEI Study — Service Worker offline-first v4.6 */
const CACHE_NAME = 'civil-cucei-v4.6';
const RUNTIME_CACHE = 'civil-cucei-runtime-v4.6';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './firebase-sync.js',
  './manifest.webmanifest',
  './icon.svg',
  './data/solidos.js',
  './data/hidraulica.js',
  './data/suelos.js',
  './data/construcciones.js'
];

const SHELL_PATH_RE = /\/($|index\.html|styles\.css|app\.js|firebase-sync\.js|manifest\.webmanifest|icon\.svg)$/;
const FIREBASE_API_HOST_RE = /(firestore\.googleapis\.com|identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com|firebase\.googleapis\.com|accounts\.google\.com|firebaseapp\.com)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== RUNTIME_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Nunca interceptar APIs en vivo de Firebase Auth / Cloud Firestore
  if (FIREBASE_API_HOST_RE.test(url.hostname)) {
    return;
  }

  if (url.origin === self.location.origin) {
    const isShellOrNav = request.mode === 'navigate' || SHELL_PATH_RE.test(url.pathname);

    // HTML y shell (index.html, styles.css, app.js, firebase-sync.js): network-first con respaldo en caché
    if (isShellOrNav) {
      event.respondWith(
        fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              const clone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
            }
            return networkResponse;
          })
          .catch(() =>
            caches.match(request, { ignoreSearch: true }).then((cached) =>
              cached || (request.mode === 'navigate' ? caches.match('./index.html') : undefined)
            )
          )
      );
      return;
    }

    // Módulos data/ e img/: cache-first con revalidación en segundo plano
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cachedResponse) => {
        const networkFetch = fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              const targetCache = url.pathname.includes('/img/') ? RUNTIME_CACHE : CACHE_NAME;
              const clone = networkResponse.clone();
              caches.open(targetCache).then((cache) => cache.put(request, clone));
            }
            return networkResponse;
          })
          .catch(() => cachedResponse);

        return cachedResponse || networkFetch;
      })
    );
    return;
  }

  // Recursos estáticos externos (Google Fonts y Firebase SDK en gstatic): cache-first para arranque offline
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(request)
        .then((networkResponse) => {
          if (networkResponse && (networkResponse.ok || networkResponse.type === 'opaque')) {
            const clone = networkResponse.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

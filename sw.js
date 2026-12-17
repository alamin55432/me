const CACHE_NAME = 'boithokkhana-multipage-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './blog.html',
  './books.html',
  './flashcard.html',
  './tv.html',
  './bookmarks.html',
  './chat.html',
  './notifications.html',
  './profile.html',
  './members.html',
  './editor.html',
  './login.html',
  './signup.html',
  './tag.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './bird_notification.wav',
  './assets/styles.css',
  './assets/app.js',
  './assets/offline.js',
  './assets/enhancements.js',
  './assets/multipage.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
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
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});

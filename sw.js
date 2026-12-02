const CACHE_NAME = 'cs-chamber-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './css/styles.css',
  './js/questions-part1.js',
  './js/questions-part2.js',
  './js/questions-part3.js',
  './js/questions-part4.js',
  './js/questions-part5.js',
  './js/questions-part6.js',
  './js/questions-part7.js',
  './js/questions-part8.js',
  './js/questions-part9.js',
  './js/questions-part10.js',
  './js/cheatsheets.js',
  './js/pdf-generator.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-First when online (always gets latest questions!), Cache Fallback when offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});

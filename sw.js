const CACHE_NAME = 'tahfidz-pwa-v2'; // Versi cache diperbarui
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
];

// Install Service Worker
self.addEventListener('install', event => {
  self.skipWaiting(); // Memaksa SW baru untuk segera mengambil alih
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Activate & Hapus Cache Lama
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName)) // Hapus cache versi putih
      );
    })
  );
  self.clients.claim();
});

// Fetch: Strategi NETWORK FIRST (Utamakan internet, jika offline baru pakai cache)
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
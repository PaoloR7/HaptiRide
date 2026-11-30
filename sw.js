const cacheName = 'haptiride-recorrido-v6';
const appAssets = [
  './', './index.html', './pages/index.html', './pages/app.html',
  './css/styles.css', './css/leaflet.css', './js/vendor/leaflet.js',
  './js/senales.js', './js/main.js', './js/app.js', './js/gallery.js',
  './js/text-size.js', './js/skip-link.js', './js/recorrido-store.js',
  './js/offline-shell.js', './assets/icons/logo.svg', './favicon.ico',
  './assets/images/galeria-navegacion-guiada.svg',
  './assets/images/galeria-lenguaje-vibraciones.svg',
  './assets/images/galeria-movilidad-consciente.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(cacheName).then(function (cache) { return cache.addAll(appAssets); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (name) { return name.startsWith('haptiride-recorrido-') && name !== cacheName; }).map(caches.delete));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (event) {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.searchParams.has('conexion')) { event.respondWith(fetch(request)); return; }
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(function () { return caches.match(request, { ignoreSearch: true }); }));
    return;
  }
  event.respondWith(caches.match(request, { ignoreSearch: true }).then(function (cached) { return cached || fetch(request); }));
});

const SHELL_CACHE = 'carte-usthb-shell-v10';
const IMAGE_CACHE = 'carte-usthb-imagery-v10';
const APP_SHELL = [
  './',
  './index.html',
  './usthb-maplibre.html',
  './usthb-interior-corridor.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './pwa-register.js',
  './analytics.js',
  './app.js',
  './interior-app.js',
  './maplibre-app.js',
  './OrbitControls.js',
  './PointerLockControls.js',
  './three.min.js',
  './usthb-map-data.js',
  './vendor/maplibre/maplibre-gl.js',
  './vendor/maplibre/maplibre-gl.css',
  './vendor/OrbitControls.js',
  './vendor/PointerLockControls.js',
  './vendor/three.min.js'
];
const ARCGIS_TILE_HOST = 'server.arcgisonline.com';
const ARCGIS_TILE_PATH = '/ArcGIS/rest/services/World_Imagery/MapServer/tile/';

const shellUrls = APP_SHELL.map(path => new URL(path, self.registration.scope).href);
const indexUrl = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => cache.addAll(shellUrls))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('carte-usthb-') && key !== SHELL_CACHE && key !== IMAGE_CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith((async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(SHELL_CACHE);
            await cache.put(request, response.clone());
          }
          return response;
        } catch {
          return await caches.match(request) ||
            await caches.match(indexUrl) ||
            Response.error();
        }
      })());
      return;
    }

    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(SHELL_CACHE);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return await caches.match(request) || Response.error();
      }
    })());
    return;
  }

  if (url.hostname === ARCGIS_TILE_HOST && url.pathname.startsWith(ARCGIS_TILE_PATH)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(IMAGE_CACHE);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return await caches.match(request) || Response.error();
      }
    })());
  }
});

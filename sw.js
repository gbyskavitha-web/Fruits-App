/* =========================================================
   SERVICE WORKER
   Saves the app files on the phone, so the app opens fast
   and still shows the fruits when the internet is slow/off.
   Change CACHE_NAME (v1 → v2) whenever you update the app.
   ========================================================= */
const CACHE_NAME = "chengai-fruits-v3";

const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./images/hero.jpg",
  "./images/logo-wide.png",
  "./images/combo-399.jpg",
  "./images/combo-299.jpg",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./images/apple.jpg",
  "./images/banana.jpg",
  "./images/red-banana.jpg",
  "./images/orange.jpg",
  "./images/pomegranate.jpg",
  "./images/strawberry.jpg",
  "./images/dragon-fruit.jpg",
  "./images/persimmon.jpg",
  "./images/longan.jpg",
  "./images/fig.jpg",
  "./images/amla.jpg"
];

// 1. Install: save all files in the cache
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(FILES); })
  );
  self.skipWaiting();
});

// 2. Activate: delete old caches (from older versions)
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_NAME; })
            .map(function (key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

// 3. Fetch: try the internet first (to get new prices), use the cache if offline
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
        return response;
      })
      .catch(function () { return caches.match(event.request); })
  );
});
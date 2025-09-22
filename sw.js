const CACHE_NAME = "greenbite-cache-v1";
const urlsToCache = [
  "homepage.html",
  "healthyrecipes.html",
  "caloriecalculator.html",
  "workoutgen.html",
  "mindfulness.html",
  "contact.html",

  "styles/global.css",
  "styles/home.css",
  "styles/recipes.css",
  "styles/caloriecal.css",
  "styles/workoutgen.css",
  "styles/mindfullness.css",
  "styles/contact.css",

  "Scripts/global.js",
  "Scripts/home.js",
  "Scripts/recipes.js",
  "Scripts/calculator.js",
  "Scripts/workoutgen.js",
  "Scripts/mindfulness.js",
  "Scripts/contact.js",

  "favicons/android-icon-192x192.png",
  "favicons/android-icon-512x512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});

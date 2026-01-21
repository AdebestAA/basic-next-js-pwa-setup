self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (!navigator.onLine) {
    if (event.request.destination === "document") {
      event.respondWith(caches.match("/offline.html"));
    }
  }
});

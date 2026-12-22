var C = "fc-v2";

self.addEventListener("install", function(e) {
  self.skipWaiting();

  e.waitUntil(
    caches.open(C).then(function(c) {
      return c.addAll([
        "./",
        "index.html",
        "manifest.webmanifest",
        "icon-192.png",
        "icon-512.png"
      ]);
    })
  );
});

self.addEventListener("activate", function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) {
          return k.startsWith("fc-") && k !== C;
        }).map(function(k) {
          return caches.delete(k);
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function(e) {
  if (e.request.method !== "GET") return;

  if (new URL(e.request.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request).then(function(r) {
      if (r.ok) {
        var copy = r.clone();
        caches.open(C).then(function(c) {
          c.put(e.request, copy);
        });
      }
      return r;
    }).catch(function() {
      return caches.match(e.request);
    })
  );
});

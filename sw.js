var C="fc-v3";
var OUT=["fonts.googleapis.com","fonts.gstatic.com","cdn.jsdelivr.net"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"].map(function(u){return new Request(u,{cache:"reload",mode:u.indexOf("http")===0?"no-cors":"same-origin"})}))}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C&&n.indexOf("fc-")===0}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url),own=u.origin===self.location.origin;
if(e.request.method!=="GET"||(!own&&OUT.indexOf(u.hostname)<0))return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok||r.type==="opaque"){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:own})}))});

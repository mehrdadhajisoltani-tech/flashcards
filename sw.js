const CACHE='vazhegan-v10';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'];
const HOSTS=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||(u.origin!==location.origin&&!HOSTS.includes(u.hostname)))return;
  const save=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(q,copy)));}return res;};
  e.respondWith(fetch(q).then(save).catch(async()=>(await caches.match(q,{ignoreSearch:q.mode==='navigate'}))||(q.mode==='navigate'&&await caches.match('index.html'))||Response.error()));
});

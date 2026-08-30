const CACHE='satisfactory-map-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  // Keep the app shell available. External map/data remain network-backed.
  if(new URL(e.request.url).origin===location.origin){
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(x=>{c.put(e.request,x.clone());return x;}))));
  }
});

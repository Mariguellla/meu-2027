const CACHE='meu2027-v1';
const FILES=['./','index.html','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith(
    fetch(e.request,own?{cache:'no-cache'}:undefined).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r})
      .catch(()=>caches.match(e.request))
  );
});

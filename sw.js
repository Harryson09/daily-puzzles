// Offline cache for Puzzle Pier. Network first: when online, every open gets the newest files.
// The cache is only a fallback for when the phone is offline. Bumping VERSION clears old caches.
const VERSION='pier-20261212014507',FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const same=new URL(q.url).origin===location.origin;
 const net=same?fetch(q,{cache:'no-cache'}):fetch(q);
 e.respondWith(net.then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(VERSION).then(x=>x.put(q,c))}return r})
  .catch(()=>caches.match(q,{ignoreSearch:q.mode==='navigate'}).then(r=>r||(q.mode==='navigate'?caches.match('./index.html'):undefined)).then(r=>r||Response.error())));
});

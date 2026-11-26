const VERSION='castaway-v1';
const SHELL=['./','./app.html','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(VERSION);await cache.addAll(SHELL);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key!==VERSION)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  // Network-first keeps game code fresh while retaining same-origin files and the Three.js module for offline play.
  if(url.origin===self.location.origin||url.hostname==='cdn.jsdelivr.net'){
    event.respondWith((async()=>{
      const cache=await caches.open(VERSION);
      try{const response=await fetch(event.request);if(response.ok||response.type==='opaque')cache.put(event.request,response.clone()).catch(()=>{});return response}
      catch(error){const cached=await cache.match(event.request);if(cached)return cached;throw error}
    })());
  }
});

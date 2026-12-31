const CACHE='princess-levels-v19';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./file_000000001e6092108060a1bac8bf16dc.png','./levels/levels.js','./levels/level-001.js','./levels/level-002.js','./levels/level-003.js','./levels/level-004.js','./levels/level-005.js','./levels/level-006.js','./levels/level-007.js','./levels/level-008.js','./levels/level-009.js','./levels/level-010.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(FILES.map(async path=>{try{const response=await fetch(path);if(response.ok)await cache.put(path,response)}catch(error){}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),cached=await cache.match(event.request);
  if(cached)return cached;
  try{const response=await fetch(event.request);if(response.ok)await cache.put(event.request,response.clone());return response}
  catch(error){return (await cache.match('./index.html'))||Response.error()}
 })());
});

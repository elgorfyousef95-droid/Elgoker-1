const CACHE='alghaz-offline-v4';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./puzzles.js','./assets/ancient-puzzle-world.svg'];
const REMOTE_IMAGES=[
 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85',
 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1800&q=85'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES);
 await Promise.allSettled(REMOTE_IMAGES.map(async url=>{
  const response=await fetch(url,{mode:'cors'});
  if(response.ok) await cache.put(url,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const isApprovedImage=url.origin==='https://images.unsplash.com'&&event.request.destination==='image';
 if(url.origin!==self.location.origin&&!isApprovedImage)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(event.request)||await cache.match(event.request.url);
  if(cached)return cached;
  try{
   const response=await fetch(event.request);
   if(response.ok||response.type==='opaque')await cache.put(event.request,response.clone());
   return response;
  }catch(error){
   if(isApprovedImage)return new Response('',{status:504,statusText:'Image unavailable offline'});
   return (await cache.match('./index.html'))||Response.error();
  }
 })());
});
const prefix='atlas-dushi-android-offline-',version=prefix+'70e8793a866b31';
const files=['./','./app.png','./apple-touch-icon.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 let file=req.url.split('?')[0];
 if(file===self.registration.scope+'index.html')file=self.registration.scope;
 event.respondWith((async()=>{
 const cache=await caches.open(version);
 const stored=await cache.match(file);
 return stored||fetch(req);
 })());
});

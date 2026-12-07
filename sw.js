const C='varo-v107',SHELL=['./','index.html','fx.js','vf4.js','vf5.js','transfers.json','ratings.json','manifest.webmanifest','1-icon-192.png','2-icon-512.png','6-favicon.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();
  await Promise.all(ks.filter(x=>x!==C).map(x=>caches.delete(x)));
  await self.clients.claim();
  const cs=await self.clients.matchAll({type:'window'});
  for(const c of cs){ try{ c.navigate(c.url) }catch(_){} }
})().catch(()=>{}));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return;}
  // live data: network first, fall back to last cached copy
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});

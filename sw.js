const C='rtr-v7',T='rtr-tiles';
const A=['m01','m02','m03','m04','m05','m06','m07','m08','m09','11','06','05','07','12','15','16','13','14','10'];
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','vendor/leaflet.js','vendor/leaflet.css',...A.map(a=>'audio/'+a+'.mp3')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==T).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.hostname==='tile.openstreetmap.org'){ // tiles you have viewed are kept for offline
  e.respondWith(caches.open(T).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}).catch(()=>new Response('',{status:504})))));return}
 if(e.request.mode==='navigate'){ // network first for the page so updates arrive
  e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&e.request.method==='GET'){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})))});

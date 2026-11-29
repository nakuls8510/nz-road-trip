const C='rtr-v5';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','audio/m01.mp3','audio/m02.mp3','audio/m03.mp3','audio/m04.mp3','audio/m05.mp3','audio/m06.mp3','audio/m07.mp3','audio/m08.mp3','audio/m09.mp3','audio/11.mp3','audio/05.mp3','audio/07.mp3','audio/15.mp3','audio/16.mp3','audio/12.mp3','audio/13.mp3','audio/14.mp3','audio/10.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&e.request.method==='GET'){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('index.html'))))});

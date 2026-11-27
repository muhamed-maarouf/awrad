const V='awrad-v3',F=['./','index.html','data.js','AmiriQuran.ttf','manifest.webmanifest','icon-192.png','icon-512.png','credits.html','OFL.txt','ArefRuqaa-Bold.ttf','OFL-ArefRuqaa.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});

const V='awrad-v29',D='data.js?v=20',F=['./','index.html',D,'AmiriQuran.ttf','ArefRuqaa-Bold.ttf','ReemKufi.ttf','FontNaskh.ttf','FontScheherazade.ttf','FontLateef.ttf','FontSans.ttf','FontTajawal.ttf','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','credits.html','OFL.txt','OFL-ArefRuqaa.txt','OFL-ReemKufi.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const net=(r,ms)=>new Promise((ok,no)=>{const t=setTimeout(()=>no('timeout'),ms);fetch(r,{cache:'no-cache'}).then(x=>{clearTimeout(t);x.ok?ok(x):no('bad')},e=>{clearTimeout(t);no(e)})});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 const page=q.mode==='navigate'||/(^|\/)(index\.html)?$/.test(u.pathname);
 if(page){e.respondWith(net(q,6000).catch(()=>caches.match('index.html').then(r=>r||caches.match('./'))));return}
 e.respondWith(caches.open(V).then(c=>c.match(q,{ignoreSearch:false}).then(r=>r||c.match(q,{ignoreSearch:true})).then(r=>r||fetch(q).then(x=>{if(x.ok)c.put(q,x.clone());return x}))))});

const C='eras-v3';
const LIB=['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js','https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(['./','manifest.json','icon-192.png','icon-512.png','icon-maskable.png']);await Promise.all(LIB.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))))}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(LIB.includes(r.url)){e.respondWith(caches.match(r.url).then(x=>x||fetch(r)));return}
if(/(manifest\.json|icon-(\d+|maskable)\.png)$/.test(r.url)){e.respondWith(caches.match(r).then(x=>x||fetch(r)));return}
if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put('./',k))}return x}).catch(()=>caches.match('./')))});

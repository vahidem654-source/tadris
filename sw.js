const V='slide-v33',A=['./','./index.html','./board.html','./studio.js','./pptx.js','./jszip.min.js','./pdf.min.mjs','./pdf.worker.min.mjs','./openjpeg.wasm','./jbig2.wasm','./qcms_bg.wasm','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const FC=['https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&display=swap','https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&display=swap'];
const tmo=(u,ms)=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal})};
// fonts are saved for offline use when the network is reachable; failure/hang never blocks install
async function fonts(c){for(const u of FC){try{const r=await tmo(u,8000);if(!r.ok)continue;const t=await r.clone().text();await c.put(u,r);for(const m of t.matchAll(/url\((https:[^)]+)\)/g)){try{const f=await tmo(m[1],15000);if(f.ok)await c.put(m[1],f)}catch(e){}}}catch(e){}}}
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{await Promise.all(A.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>caches.open(V)).then(fonts))});
// cache-first: opens instantly offline or on a slow/filtered network, refreshes in the background when online
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET')return;
 e.respondWith((async()=>{
  const c=await caches.open(V);
  let h=await c.match(r,{ignoreSearch:r.mode=='navigate'});
  if(!h&&r.mode=='navigate')h=await c.match('./index.html');
  const f=fetch(r).then(n=>{if(n&&(n.ok||n.type=='opaque')&&!r.url.includes('?'))c.put(r,n.clone());return n}).catch(()=>null);
  if(h){e.waitUntil(f);return h}
  const n=await f;return n||new Response('آفلاین هستید و این فایل هنوز ذخیره نشده است.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
 })())});

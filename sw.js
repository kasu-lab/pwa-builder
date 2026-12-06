const PREFIX='pwa-builder:'+self.registration.scope+':';
const CACHE=PREFIX+"2a044c02ebbcc48d353426d5-cache-all";
const FILES=["./PWA_Builder.html","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-maskable.png","./"];
const MODE="cache";
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(self.registration.scope)||r.headers.has('range'))return;const c=caches.open(CACHE);const hit=c.then(x=>x.match(r));const net=()=>fetch(r).then(async v=>{if(v.ok&&v.type==='basic')await (await c).put(r,v.clone());return v});if(MODE==='network')e.respondWith(net().catch(()=>hit.then(v=>v||Response.error())));else if(MODE==='stale'){const update=net().catch(()=>null);e.waitUntil(update);e.respondWith(hit.then(v=>v||update.then(x=>x||Response.error())))}else e.respondWith(hit.then(v=>v||net()));});
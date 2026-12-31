// Ortho Planning: works offline. The newest version is fetched when there is a connection.
const C='ortho-1',F=['./','index.html','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode==='navigate'?'index.html':e.request,old=await c.match(k);
const net=fetch(e.request).then(r=>{if(r.ok&&!r.redirected)c.put(k,r.clone());return r});
if(!old)return net;
return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))])})())});

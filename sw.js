// Ortho Planning: opens at once from the phone and works offline.
// A newer version is fetched quietly and shown the next time the app is opened.
const C='ortho-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const page=e.request.mode==='navigate',k=page?'./':e.request;
const fresh=async()=>{const r=await fetch(k,{cache:'no-cache'});if(r.ok&&!r.redirected)await(await caches.open(C)).put(k,r.clone());return r};
const old=caches.open(C).then(c=>c.match(k));
e.respondWith(old.then(o=>o||fetch(e.request)));
if(page)e.waitUntil(old.then(o=>o&&new Promise(r=>setTimeout(r,3000)).then(fresh)).catch(()=>{}))});

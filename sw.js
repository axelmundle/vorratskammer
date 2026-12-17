// Offline-Unterstützung: App-Dateien und Firebase-Bibliotheken werden zwischengespeichert.
const CACHE='vorratskammer-v1';
const SHELL=['./','index.html','firebase-config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // Firestore/Auth-Verbindungen nie zwischenspeichern
  if(/googleapis\.com$/.test(u.hostname)&&!/fonts\.googleapis\.com$/.test(u.hostname))return;
  const sameOrigin=u.origin===location.origin;
  const cacheable=sameOrigin||u.hostname==='www.gstatic.com'||u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com';
  if(!cacheable)return;
  // App-Seite: erst Netz (für Updates), sonst Cache. Rest: Cache, im Hintergrund aktualisieren.
  if(sameOrigin&&(e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('firebase-config.js'))){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;
  }));
});

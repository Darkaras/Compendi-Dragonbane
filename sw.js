// cache per l'uso senza rete; cambia VER a ogni nuova versione
const VER='dragonbane-202612252118';
const FILES=["./", "drago.css", "index.html", "gm.html", "schede.html", "manifest.webmanifest", "icona.svg", "icona-192.png", "icona-512.png", "icona-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VER).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // prima la rete, chiedendo sempre a GitHub se c'è una versione nuova (GitHub fa tenere le pagine 10 minuti nella cache del browser); senza rete la copia salvata
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(VER).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});

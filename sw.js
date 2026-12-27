// Keeps a copy of the whole site on the device, so it opens offline. The version changes whenever a file does.
const V='hope-b8c1e0169e',FILES=["./","archivo-400.woff2","archivo-600.woff2","archivo-800.woff2","chess.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","openings.csv","puzzles.csv","safe.csv","stockfish.js","stockfish.wasm","stockfish.wasm.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hope-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 // the page itself: newest first, saved copy if offline. Everything else: saved copy first.
 if(e.request.mode=='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')));else e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});

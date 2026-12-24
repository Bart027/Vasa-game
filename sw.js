const C='vasa',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(new Request(f),r)).catch(()=>{}))).then(()=>self.skipWaiting())))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.pathname.endsWith('version.json')||u.searchParams.has('t'))return; // update-downloads altijd van het netwerk
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(x=>{if(x.ok&&(u.origin===location.origin||u.hostname==='cdnjs.cloudflare.com')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match('index.html'))))});

// Works Offline (Level 99). Always gets the newest page first and only uses the saved copy when there's no internet.
const C='ccx-pages',CORE=['index.html','site.js','site.css','projects.js','logo.png','levels.html','arcade.html','passport.html','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;
  e.respondWith(fetch(q).then(r=>{
    if(r.ok&&r.status===200&&+(r.headers.get('content-length')||0)<3e6){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,k)))}
    return r;
  }).catch(async()=>{
    const c=await caches.open(C),p=u.origin+u.pathname;
    return await c.match(p)||(p.endsWith('/')&&await c.match(p+'index.html'))||(q.mode==='navigate'&&await c.match('index.html'))||Response.error();
  }));
});

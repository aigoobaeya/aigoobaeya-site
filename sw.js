const V='ab-1797600002';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','sub.json','app.webmanifest','icon-192.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='ab-data').map(k=>caches.delete(k)))).then(()=>clients.claim()))});
function put(r,res,n){if(res&&res.ok&&res.type==='basic'){const cl=res.clone();caches.open(n||V).then(c=>c.put(r,cl))}return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==='navigate'){const SH={'/go':'/?utm_source=instagram&utm_medium=bio&utm_campaign=toilet#go','/ig':'/?utm_source=instagram&utm_medium=bio&utm_campaign=home'}[u.pathname.replace(/\/$/,'').replace(/\.html$/,'')];if(SH){e.respondWith(Response.redirect(SH,302));return}e.respondWith(Promise.race([fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>x.redirected?Response.redirect(x.url,302):put(r,x)),new Promise((_,j)=>setTimeout(j,3500))]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./')).then(m=>m||fetch(r))));return}
if(/\/(d|b)\/|sub\.json$|\.(jpg|png|webmanifest)$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(x=>put(r,x,'ab-data')).catch(()=>m);return m||n}));return}
});

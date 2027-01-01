const V='isshu-67440bdc',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('isshu-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// 新しい版を先に取りに行き、電波がなければ保存した版を出す
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch{return(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?c.match('./'):Response.error())}})())});

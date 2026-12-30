// 오프라인에서도 열리게 앱 파일을 저장. 새 버전은 다음에 열 때 적용
const C='gagyebu-app-1',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gagyebu-app-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
  const key=r.mode=='navigate'?'./':r;
  const net=fetch(r.mode=='navigate'?new Request('./',{cache:'no-cache'}):r).then(async s=>{if(s.ok){const c=await caches.open(C);await c.put(key,s.clone())}return s});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(h=>h||net))});

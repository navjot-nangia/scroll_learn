const nameOfCache='ink-story-1';
self.oninstall=e=>e.waitUntil(caches.open(nameOfCache).then(c=>c.addAll(['./','index.html','draw.js','paths.js','story.mp3','ink.webp'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(nameOfCache).then(async c=>{
  const r=await c.match(e.request,{ignoreSearch:true});if(!r)return fetch(e.request);
  const range=e.request.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/);
  if(!range)return r;
  const data=await r.arrayBuffer(),start=+range[1],end=range[2]?Math.min(+range[2],data.byteLength-1):data.byteLength-1;
  return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Length':String(end-start+1),'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'}})
 }))
}

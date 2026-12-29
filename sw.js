const CACHE='scroll-learn-whiteboard-1';
const shell=['./','index.html','app.js','board.js','timeline.js','style.css','lessons.js','manifest.json','icon.png','icon-512.png','sketch/draw.js','sketch/paths.js','sketch/ink.webp','sketch/story.mp3'];
const media=Array.from({length:60},(_,i)=>'board/'+i+'.mp3').filter((_,i)=>i!==10);
for(let i=0;i<6;i++)for(let key of ['a','b'])media.push('board/'+key+i+'.json','board/'+key+i+'.webp');
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(shell);
 for(let i=0;i<media.length;i+=8)await c.addAll(media.slice(i,i+8));
 await self.skipWaiting()
})());
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('scroll-learn-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const r=await c.match(e.request,{ignoreSearch:true});if(!r)return fetch(e.request);
  const range=e.request.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/);
  if(!range)return r;
  const data=await r.arrayBuffer(),start=+range[1],end=range[2]?Math.min(+range[2],data.byteLength-1):data.byteLength-1;
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+data.byteLength}});
  return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Length':String(end-start+1),'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'}})
 }))
}

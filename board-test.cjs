const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{createCanvas,loadImage}=require('@napi-rs/canvas');
const ctx={window:{},document:{addEventListener(){}},matchMedia:()=>({matches:false})};
vm.createContext(ctx);
for(const f of ['lessons','sketch/paths','sketch/draw','timeline','board'])vm.runInContext(fs.readFileSync(f+'.js','utf8'),ctx);
const api=vm.runInContext('({illustrator,storyboard,scenes,breakfast,timings,decisions,panels})',ctx);
(async()=>{
let make=()=>createCanvas(512,512);
for(const [g,cat] of ['social','communication','emotion','relationships','bias','habits'].entries()){
 const assets={};
 for(let a of ['a','b'])assets[a]={img:await loadImage('board/'+a+g+'.webp'),paths:require('./board/'+a+g+'.json').map(r=>r.map(n=>[n%512,n>>9]))};
 for(let k=0;k<10;k++){
  const i=10*g+k,l=ctx.window.LESSONS.find(l=>l.id===cat+'-'+String(k+1).padStart(2,'0'));
  assert.ok(l);assert.equal(api.decisions[i].length,3);
  if(i===10){const draw=api.illustrator(make(),make,await loadImage('sketch/ink.webp'),...api.breakfast());for(let t of [0,13,13.68,21.55,32,40,50,60,68])assert.ok(draw(t)[1]);continue}
  const [gate,tip,end]=api.timings[i];assert.ok(gate>1&&tip>gate+2&&end>tip);
  assert.ok(fs.statSync('board/'+i+'.mp3').size>100000);
  for(const ans of [true,false]){
   const [seq,lines]=api.storyboard(l,i,ans),draw=api.illustrator(make(),make,null,seq,lines,assets);
   assert.equal(lines.map(a=>a[1]).join(' '),[l.scene,api.scenes[i],l.body,l.takeaway].join(' '));
   for(const [t] of seq)assert.ok(draw(t+.5)[1]);draw(end,true)
  }
 }
 console.log(cat,'ok')
}
const scope='https://example.test/scroll_learn/';
let result,work,count=0;
const self={registration:{scope},skipWaiting(){}},caches={open:async()=>({addAll:async paths=>paths.forEach(p=>{assert.ok(fs.existsSync(p),p);count++}),match:async()=>new Response(fs.readFileSync('board/0.mp3'))})};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,Response});
self.oninstall({waitUntil:p=>work=p});await work;assert.equal(count,97);
self.onfetch({request:new Request(scope+'board/0.mp3',{headers:{range:'bytes=25-299'}}),respondWith:p=>result=p});
const response=await result;assert.equal(response.status,206);assert.equal((await response.arrayBuffer()).byteLength,275);
console.log('offline asset list and byte range ok')
})()

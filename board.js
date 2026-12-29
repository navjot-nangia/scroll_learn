'use strict';
const films={'communication-01':1,'social-01':1,'bias-03':1,'bias-05':1,'habits-01':1};
const still=matchMedia('(prefers-reduced-motion: reduce)');
let filmObserver,activeStory,muted=false;
function closeFilm(){filmObserver?.disconnect();activeStory?.stop();activeStory=null}
function watchFilms(){
 if($('feed').hidden)return;
 filmObserver?.disconnect();
 filmObserver=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.intersectionRatio<.2)e.target.stop();
  for(const e of entries)if(e.intersectionRatio>=.2)e.target.prepare();
 },{root:$('feed'),threshold:[0,.2]});
 document.querySelectorAll('#feed .paper').forEach(p=>filmObserver.observe(p))
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)activeStory?.pause()});
const imageAsset=async url=>{let img=new Image();img.src=url;await img.decode();return img};
async function sheet(key){
 const [img,data]=await Promise.all([imageAsset('board/'+key+'.webp'),fetch('board/'+key+'.json').then(r=>r.json())]);
 return {img,paths:data.map(row=>row.map(n=>[n%512,n>>9]))}
}
function storyNumber(l){return Object.keys(categories).indexOf(l.category)*10+Number(l.id.slice(-2))-1}
function storyboard(l,i,good){
 const [pause,tryAt,dur]=timings[i],k=i%10,ids=panels[i];
 const beats=[[0,ids[0],3.1,''],[pause,good?ids[1]:ids[0],2.3,''],[(pause+tryAt)/2,good?ids[2]:ids[1],2,''],[tryAt,ids[3],2.2,'']];
 const lines=[];
 for(const [text,start,end] of [[l.scene,0,pause],[l.body,pause,tryAt],[l.takeaway,tryAt,dur]]){
  const words=text.split(/\s+/);let from=0;
  while(from<words.length){
   let to=Math.min(words.length,from+10);
   for(let j=from+3;j<=to;j++)if(/[.?!,]$/.test(words[j-1])&&words.length-j>2){to=j;break}
   if(words.length-to<=2)to=words.length;
   lines.push([start+(end-start)*from/words.length,words.slice(from,to).join(' ')]);from=to
  }
 }
 return [beats,lines]
}
function player(l){
 const i=storyNumber(l),pilot=i===10,group=Math.floor(i/10),gate=pilot?13.42:timings[i][0];
 const paper=h('div','paper'),canvas=h('canvas'),cap=h('div','caption',l.scene),bar=h('progress'),controls=h('div','controls'),opts=h('div','responses'),stage=h('div','stage');
 canvas.width=canvas.height=1;canvas.setAttribute('aria-hidden','true');
 let clipURL,audio,draw,raf,loading,version=0,answer=null,assets;
 const [prompt,yes,no]=decisions[i];
 const play=button('play','Play story',()=>audio?.ended?reset():audio?.paused?start():audio?.pause());
 const mute=button('','Mute',()=>{muted=!muted;audio.muted=muted;mute.textContent=muted?'Unmute':'Mute'});
 const again=button('','Restart',reset);
 controls.append(play,mute,again);opts.hidden=true;bar.value=0;bar.setAttribute('aria-label','Story progress');
 const picks=[button('',yes,()=>choose(true)),button('',no,()=>choose(false))];if((i*7%11)<5)picks.reverse();
 opts.append(h('strong','',prompt),...picks);stage.append(canvas,opts);paper.append(stage,bar,cap,controls);
 function enable(on){for(let b of controls.children)b.disabled=!on}
 enable(false);
 function frame(){
  if(!audio||!draw)return;
  const t=audio.currentTime;
  bar.value=t;
  if(answer===null&&t>=gate){
   audio.pause();opts.hidden=false;play.disabled=true;cap.textContent=pilot?'You’re Leo. What do you say?':l.scene;
   picks[0].focus({preventScroll:true});return
  }
  const line=draw(t,still.matches)[1];
  if(cap.textContent!==line)cap.textContent=line;
  if(!audio.paused)raf=requestAnimationFrame(frame)
 }
 function start(){
  if(!audio||!opts.hidden)return;
  if(activeStory!==paper)activeStory?.pause();activeStory=paper;
  mute.textContent=muted?'Unmute':'Mute';audio.muted=muted;
  const a=audio;
  a.play().catch(()=>{if(a===audio&&a.paused){play.textContent='Retry';cap.textContent='Tap Retry or open the text lesson.'}})
 }
 function reset(){audio.pause();audio.currentTime=0;answer=null;opts.hidden=true;play.disabled=false;start()}
 function choose(good){
  answer=good;opts.hidden=true;play.disabled=false;
  if(pilot)audio.currentTime=good?21.55:13.68;
  else{
   draw=illustrator(canvas,()=>h('canvas'),null,...storyboard(l,i,good),assets);
   audio.currentTime=gate
  }
  play.focus({preventScroll:true});start()
 }
 canvas.onclick=()=>play.click();
 paper.pause=()=>audio?.pause();
 paper.stop=()=>{
  version++;play.onclick=null;loading=false;audio?.pause();audio?.removeAttribute('src');audio?.load();if(clipURL)URL.revokeObjectURL(clipURL);clipURL=null;audio=null;assets=draw=null;
  cancelAnimationFrame(raf);canvas.width=canvas.height=1;opts.hidden=true;enable(false);answer=null;bar.value=0;play.textContent='Play story';cap.textContent=l.scene
 };
 paper.prepare=async()=>{
  if(loading||audio)return;loading=true;const v=++version;
  try{
   const [clip,data]=await Promise.all([
    fetch(pilot?'sketch/story.mp3':'board/'+i+'.mp3').then(r=>{if(!r.ok)throw Error('Missing audio');return r.blob()}),
    (pilot?imageAsset('sketch/ink.webp'):Promise.all([sheet('a'+group),sheet('b'+group)]))]);
   if(v!==version)return;
   canvas.width=canvas.height=640;
   if(pilot)draw=illustrator(canvas,()=>h('canvas'),data);
   else{assets={a:data[0],b:data[1]};draw=illustrator(canvas,()=>h('canvas'),null,...storyboard(l,i,true),assets)}
   draw(0,true);
   const a=audio=new Audio();a.preload='auto';clipURL=URL.createObjectURL(clip);a.src=clipURL;
   a.onloadedmetadata=()=>bar.max=a.duration;
   a.onplaying=()=>{if(audio!==a)return;play.textContent='Pause';cancelAnimationFrame(raf);frame()};
   a.onpause=()=>{if(audio!==a)return;cancelAnimationFrame(raf);play.textContent='Resume'};
   a.onended=()=>{if(audio!==a)return;play.textContent='Replay';bar.value=bar.max;cap.textContent=pilot?'“Want ideas, or do you just want me to listen?”':l.takeaway};
   mute.textContent=muted?'Unmute':'Mute';enable(true)
  }catch{if(v===version){loading=false;cap.textContent='Story unavailable. Open the text lesson or tap Retry.';play.disabled=false;play.textContent='Retry';play.onclick=()=>{play.onclick=null;enable(false);play.textContent='Play story';paper.prepare()}}}
 };
 return paper
}
function card(l,i,total){
 const slide=h('article','slide'),d=h('div','lesson boardLesson'),meta=h('div','meta');
 slide.id=slide.dataset.lesson=l.id;
 meta.append(h('span','',categories[l.category]),h('span','number',(i+1)+' / '+total));
 const details=h('details');details.append(h('summary','','Read lesson'),h('p','scene',l.scene),h('p','body',l.body),takeaway(l));
 const p=player(l);details.ontoggle=()=>{if(details.open)p.pause()};
 d.append(meta,h('h2','',l.title),p,actions(l),details,source(l));slide.append(d);return slide
}
function playSaved(l,d){const p=player(l);d.querySelector('.primary').replaceWith(p);p.prepare()}

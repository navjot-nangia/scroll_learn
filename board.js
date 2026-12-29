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
 const [pause,tryAt,dur,insight]=timings[i],ids=panels[i],span=insight-pause;
 const beats=[[0,ids[0],3.1,''],[pause,good?ids[1]:ids[0],3.5,''],
  [pause+span*.35,good?ids[2]:ids[1],3.8,''],[pause+span*.7,ids[3],3.2,''],
  [insight,ids[0],3.5,''],[(insight+tryAt)/2,ids[2],2.6,''],[tryAt,ids[3],2.2,'']];
 return [beats,captionsFor([[l.scene,0,pause],[scenes[i],pause,insight],[l.body,insight,tryAt],[l.takeaway,tryAt,dur]])]
}
function breakfast(){
 const [start,,end]=timings[10];
 const extra=[0,1,3,4,5].map((id,k)=>[start+(end-start)*k/5,id,3.4,'The next morning']);
 return [shots.concat(extra),subtitles.concat(captionsFor([[scenes[10],start,end]]))]
}
function captionsFor(sections){
 const lines=[];
 for(const [text,start,end] of sections){
  const words=text.split(/\s+/);let from=0;
  while(from<words.length){
   let to=Math.min(words.length,from+6);
   for(let j=from+3;j<=to;j++)if(/[.?!,]$/.test(words[j-1])&&words.length-j>2){to=j;break}
   if(words.length-to<=2)to=words.length;
   lines.push([start+(end-start)*from/words.length,words.slice(from,to).join(' ')]);from=to
  }
 }
 return lines
}
// Only fixed, locally authored paths are used for button artwork.
const symbols={
 play:'M7 4.5v15L19 12Z',pause:'M8 5v14M16 5v14',
 restart:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 sound:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 6q6 6 0 12',
 quiet:'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5',
 save:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
 learned:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
 external:'M6 18 18 6M7 6h11v11'
};
function icon(name){
 const el=h('span','symbol');el.setAttribute('aria-hidden','true');
 el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[name]+'"/></svg>';
 return el
}
function tool(b,label,name){
 b.setAttribute('aria-label',label);b.title=label;b.dataset.icon=name;b.replaceChildren(icon(name))
}
function player(l){
 const i=storyNumber(l),pilot=i===10,group=Math.floor(i/10),gate=pilot?13.42:timings[i][0];
 const paper=h('div','paper'),canvas=h('canvas'),cap=h('div','caption',''),bar=h('progress'),controls=h('div','controls'),opts=h('div','responses'),stage=h('div','stage');
 canvas.width=canvas.height=1;canvas.setAttribute('aria-hidden','true');
 let clipURL,audio,draw,raf,loading,version=0,answer=null,assets;
 const [prompt,yes,no]=decisions[i];
 const play=button('play','',()=>{
  if(!audio){enable(false);paper.prepare();return}
  if(audio.ended)reset();else if(audio.paused)start();else audio.pause()
 });
 function status(label){
  tool(play,label,label==='Pause'?'pause':['Replay','Retry'].includes(label)?'restart':'play');
  stage.dataset.started=String(label!=='Play story'&&label!=='Retry')
 }
 function volume(){tool(mute,muted?'Unmute':'Mute',muted?'quiet':'sound')}
 const mute=button('','Mute',()=>{muted=!muted;audio.muted=muted;volume()});
 const again=button('','Restart',reset);
 status('Play story');volume();tool(again,'Restart','restart');controls.append(again,mute);opts.hidden=true;bar.value=0;bar.setAttribute('aria-label','Story progress');
 const picks=[button('',yes,()=>choose(true)),button('',no,()=>choose(false))];if((i*7%11)<5)picks.reverse();
 opts.append(h('strong','',prompt),...picks);stage.append(canvas,play,controls,opts);paper.append(stage,bar,cap);
 function enable(on){play.disabled=mute.disabled=again.disabled=!on;paper.setAttribute('aria-busy',!on)}
 enable(false);
 function frame(){
  if(!audio||!draw)return;
  const t=audio.currentTime;
  bar.value=t;
  if(answer===null&&t>=gate){
   audio.pause();opts.hidden=false;play.disabled=true;cap.textContent='';
   picks[0].focus({preventScroll:true});return
  }
  const line=draw(t,still.matches)[1];
  if(cap.textContent!==line)cap.textContent=line;
  if(!audio.paused)raf=requestAnimationFrame(frame)
 }
 function start(){
  if(!audio||!opts.hidden)return;
  if(activeStory!==paper)activeStory?.pause();activeStory=paper;
  volume();audio.muted=muted;
  const a=audio;
  a.play().catch(()=>{if(a===audio&&activeStory===paper&&a.paused){status('Retry');cap.textContent='Tap to retry playback.'}})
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
  version++;loading=false;audio?.pause();audio?.removeAttribute('src');audio?.load();if(clipURL)URL.revokeObjectURL(clipURL);clipURL=null;audio=null;assets=draw=null;
  cancelAnimationFrame(raf);canvas.width=canvas.height=1;opts.hidden=true;enable(false);answer=null;bar.value=0;status('Play story');cap.textContent=''
 };
 paper.prepare=async()=>{
  if(loading||audio)return;loading=true;const v=++version;
  try{
   const [clip,data]=await Promise.all([
    fetch('board/'+i+'.mp3').then(r=>{if(!r.ok)throw Error('Missing audio');return r.blob()}),
    (pilot?imageAsset('sketch/ink.webp'):Promise.all([sheet('a'+group),sheet('b'+group)]))]);
   if(v!==version)return;
   canvas.width=canvas.height=640;
   if(pilot)draw=illustrator(canvas,()=>h('canvas'),data,...breakfast());
   else{assets={a:data[0],b:data[1]};draw=illustrator(canvas,()=>h('canvas'),null,...storyboard(l,i,true),assets)}
   draw(0,true);status('Play story');cap.textContent='';
   const a=audio=new Audio();a.preload='auto';clipURL=URL.createObjectURL(clip);a.src=clipURL;
   a.onloadedmetadata=()=>bar.max=a.duration;
   a.onplaying=()=>{if(audio!==a||activeStory!==paper||document.hidden){a.pause();return}status('Pause');cancelAnimationFrame(raf);frame()};
   a.onpause=()=>{if(audio!==a)return;cancelAnimationFrame(raf);status('Resume')};
   a.onended=()=>{if(audio!==a)return;status('Replay');bar.value=bar.max;cap.textContent=pilot?'“Want ideas, or do you just want me to listen?”':l.takeaway};
   volume();enable(true)
  }catch{if(v===version){loading=false;cap.textContent='Story unavailable. Tap to retry.';paper.setAttribute('aria-busy','false');play.disabled=false;status('Retry');}}
 };
 return paper
}
function card(l,i,total){
 const slide=h('article','slide'),d=h('div','lesson boardLesson'),meta=h('div','meta');
 slide.id=slide.dataset.lesson=l.id;slide.dataset.topic=l.category;
 meta.append(h('span','topicName',categories[l.category]),h('span','number',(i+1)+' / '+total));
 const footer=actions(l),link=h('a','citation','Source');
 const [title,url]=SOURCES[l.source];
 link.href=url;link.title=title;link.target='_blank';link.rel='noopener noreferrer';
 link.setAttribute('aria-label','Source, '+title);link.append(icon('external'));footer.append(link);
 d.append(meta,h('h2','',l.title),player(l),footer);slide.append(d);return slide
}
function playSaved(l,d){const p=player(l);d.querySelector('.primary').replaceWith(p);p.prepare()}

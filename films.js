'use strict';
// Each beat lasts five seconds. The scene clock freezes for the dialogue choice.
const films = {
 'communication-01': ['Maya gets home. “I spent all day redoing that report.”','“They changed the brief again.” How would you reply?', '','Rewind. What if Leo asked what she needed first?', '“Just listen for a minute.” Leo puts his phone away.'],
 'social-01':['A cyclist suddenly cuts across your path.', '“How reckless!” It feels like you know the whole story.', 'Pull back. There’s a pothole in the bike lane.', 'The rider may have swerved to avoid it.', 'You saw the turn. How much did you know about the rider?'],
 'bias-03':['Leo suspects these headphones break easily.', 'He searches for “headphone failures.”', 'Three bad reviews. That settles it… or does it?', 'A broader search turns up a different mix.', 'Which reviews did his first question leave out?'],
 'bias-05':['Maya paid $30 for a nonrefundable ticket.', 'Now she’d much rather stay home and read.', 'Go to the show? The $30 is already spent.', 'Stay home? The same $30 is still gone.', 'What would she choose if tonight were free?'],
 'habits-01':['Every evening, Leo settles into the same chair.', 'His book stays tucked away in a drawer.', 'Tonight, he leaves it beside his chair.', 'After tea, he opens it and reads a page.', 'Another evening, another page. The chair becomes a cue.']
};
function drawFilm(c,id,t,reply){
 const k=Math.min(4,Math.floor(t/5)),p=Math.min(1,(t-5*k)/5);
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const e=ease(p*1.65), ink='#20382f',leaf='#47735e',red='#c45d3f',sun='#efb75b',paper='#fffaed',sky='#cddfd9';
 function box(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function dot(x,y,r,col,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,7);c.fillStyle=col;c.fill()}
 function line(col,w,...a){c.beginPath();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.stroke()}
 function label(s,x,y,size,col=ink){c.font='bold '+size+'px sans-serif';c.textAlign='center';c.fillStyle=col;c.fillText(s,x,y)}
 function place(x,y,scale,angle,fn){c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle);fn();c.restore()}
 function human(x,y,maya,smile,arm,tilt=0,scale=1){
  const skin=maya?'#b66f4c':'#d99b69',shirt=maya?red:leaf,f=maya?1:-1;
  place(x,y,scale,0,()=>{c.scale(f,1);dot(0,84,47,shirt,52);box(-47,82,94,58,shirt);box(-10,14,21,35,skin,10);
   c.save();c.translate(0,Math.sin(t*2)*2);c.rotate(tilt*f);
   if(maya){dot(-15,0,31,ink,40);dot(-35,-29,18,ink)}
   dot(0,-6,32,ink,35);dot(5,0,28,skin,34);dot(-5,-25,30,ink,14);dot(-22,-9,10,ink,21);dot(-18,6,6,skin);dot(31,6,5,skin);
   if(maya)dot(-18,14,4,sun);
   line(ink,3,7,-6,17,smile?-7:-10);dot(14,0,2.7,ink,t%3.3<.13?0.6:3.6);
   line(ink,2.6,10,17,17,smile?21:15,24,17);c.restore();
   line(shirt,24,-21,68,-7,104,43,89-arm*35);line(skin,14,43,89-arm*35,70,83-arm*54);
   dot(71,83-arm*54,10,skin,7);if(arm>.5)line(skin,5,70,83-arm*54,80,74-arm*54);
  })
 }
 function room(){box(0,0,600,300,'#f1e4ce');box(0,249,600,51,'#d0b38b');box(219,0,162,165,paper);box(227,0,146,156,sky);dot(330,44,23,sun);dot(265,154,56,leaf);dot(339,155,33,'#89a68a');box(296,0,7,158,paper);box(224,79,151,6,paper);
 for(let i=0;i<5;i++)place(535,215,1,(i-2)*.34,()=>{line(leaf,3,0,0,0,-92);dot(0,-92,13,i%2?leaf:'#759172',33)});box(511,200,49,60,red,8)}
 function book(x,y,open){place(x,y,1,0,()=>{box(-34,-8,68,16,red,3);box(-32,-5,61,9,paper);if(open){line(paper,10,-49,-26,-20,-22,0,-10,20,-22,49,-26);line(ink,2,0,-8,0,-17)}})}
 function chair(x){box(x-78,119,156,144,'#cf9044',29);box(x-64,250,12,35,ink);box(x+52,250,12,35,ink);box(x-83,198,166,60,sun,16)}
 c.save();c.scale(c.canvas.width/600,c.canvas.height/300);box(0,0,600,300,paper);
 if(id==='communication-01'){
  room();chair(142);chair(429);const kind=reply===1&&k===2||k===4;
  human(142-(k===0?105*(1-e):0),116,true,kind,.27+.18*Math.sin(t*3),kind?-.09:.16);
  human(429,109,false,kind,k===2&&!kind?.9:.2,kind?-.21:.03);
  box(255,244,90,8,ink,4);box(295,252,9,47,ink);
  if(k===4)place(360-60*e,181+57*e,1,-1.45*e,()=>box(-10,-19,20,38,ink,4));
  if(k===3&&reply===0){box(0,0,600,300,'#142d27aa');label('◀◀   REWIND',300,164,34,paper)}
  else{let x=k===2?377:202;box(x-45,24,90,42,paper,21);for(let i=0;i<3;i++)dot(x-18+i*18,45+4*Math.sin(t*5-i),4,ink)}
 }else if(id==='social-01'){
  const zoom=k<2?1.38:k===2?1.38-.38*e:1;
  place(300,148,zoom,0,()=>{c.translate(-300+130*(zoom-1),-148-65*(zoom-1));box(-20,0,650,300,sky);dot(510,38,29,sun);
  for(let i=-1;i<10;i++){let x=i*84-(t*12)%84;box(x+30,52,10,108,ink);dot(x+35,47,36,i%2?leaf:'#83a186',57)}
  box(0,138,600,162,'#929e94');box(0,136,600,9,paper);for(let i=0;i<7;i++)box(i*110-(t*24)%110,250,60,5,paper);
  dot(532,183,59,'#67756c',19);dot(532,178,50,ink,14);
  let u=k===0?e:k<3?1:k===3?1-ease((e-.88)*8):1;
  let x=k===0?130+160*e:k<3?290:k===3?290+340*e:630+140*e;
  place(x,180+45*u,.9,0,()=>{for(const a of [-57,57]){dot(a,0,37,ink);dot(a,0,32,paper);place(a,0,1,x/34,()=>{line('#aab7a8',3,-31,0,31,0);line('#aab7a8',3,0,-31,0,31)})}
  line(red,7,-57,0,-23,-53,35,-50,0,0,-57,0);line(red,7,-25,-57,0,0);line(ink,6,57,0,30,-68,12,-68);
  line(ink,15,-26,-62,2,-42,10*Math.sin(t*4),-9);line(leaf,31,-27,-73,-6,-107);line(sun,12,-6,-103,7,-81,27,-70);dot(1,-129,18,'#bc7952');dot(-2,-141,21,sun,12);dot(11,-128,2,ink)});
  if(k===1)label('!',369,94,45,red);if((k===2&&e>.8)||k===4)line(sun,5,532,85,532,139,521,127,532,139,543,127)})
 }else if(id==='bias-03'){
  box(0,0,600,300,sky);box(30,22,540,256,paper,22);
  for(let j=0;j<20;j++){let a=Math.PI*j/19;dot(130+63*Math.cos(a),154-78*Math.sin(a),8,ink)}
  for(let x of [72,188])box(x-16,141,32,70,leaf,14);
  box(240,45,305,49,'#e0e9df',24);label(k===0?'Headphones':k<3?'Headphone failures':'All reviews',392,77,22);
  let rows=k<3?['Broke in a week','Loose cable','Cracked band']:['Still going strong','Loose cable','Great for travel'];
  for(let i=0;i<3;i++){let a=k===0?0:k===1||k===3?ease(p*3-i*.65):1;if(!a)continue;let y=124+i*51;c.globalAlpha=a;dot(265,y,15,k<3||i===1?red:leaf);label(k<3||i===1?'−':'+',265,y+7,22,paper);label(rows[i],407+40*(1-a),y+7,21);c.globalAlpha=1}
 }else if(id==='bias-05'){
  box(0,0,600,300,'#f2e6d0');for(let i=0;i<2;i++){let active=k===i+2||k===4;
  box(28+280*i,27,264,246,active?leaf:paper,18);let col=active?paper:ink;
  label(i?'Read at home':'See the show',160+i*280,71,24,col);
  if(i)book(440,151,k>=1);else{box(99,101,122,70,ink,3);for(let x of [99,193])box(x,101,28,70,red,3);dot(160,134,13,sun)}
  if(k>=2+i||k===4)label('−$30',160+280*i,234,35,col)}
  if(k<2)place(300,167+10*Math.sin(t*2),1,-.12,()=>{box(-113,-40,226,80,sun,6);label('ADMIT ONE   $30',0,8,22)})
 }else{
  room();chair(201);human(201,111,false,k>=3,k>=3?.56:.13,k>=3?-.15:0);
  box(345,180,133,103,'#97664b',5);box(350,193,123,42,'#ba8765',3);dot(411,213,5,ink);
  box(301,151,36,29,paper,7);for(let i=0;i<3;i++)dot(309+8*i,139-(t*13+i*5)%30,3,'#ffffffaa',7);
  if(k===1){box(349,189,125,35,ink);book(410,204,false);box(345,211,133,35,'#c38d68',3)}
  if(k>=2){let u=k===2?0:k===3?e:1;book(410-257*u,171+(k===2?33*(1-e):0)+14*u,u>.6)}
  if(k===4){box(43,27,81,62,paper,5);box(43,27,81,12,red,4);label('Day '+(2+Math.floor(p*4)),84,70,18)}
 }
 c.restore()
}
// Player: one active animation clock across the entire feed.
let activeFilm, voiceOn=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function stopVoice(){if(voiceOn&&window.speechSynthesis) speechSynthesis.cancel()}
function closeFilm(){activeFilm?.activate(false);activeFilm=null}
function filmPlayer(l){
 const frame=h('section','film'),canvas=h('canvas'),cap=h('p','subtitle'),bar=h('div','filmbar'),choices=h('div','responses'),strip=h('div','beats');
 canvas.width=1200;canvas.height=600;canvas.setAttribute('aria-hidden','true');
 const c=canvas.getContext('2d'),lines=films[l.id];
 let t=0,last=0,raf=0,on=false,paused=reduced.matches,reply=null,beat=-1;
 const waiting=()=>l.id==='communication-01'&&reply===null&&t>=5;
 const running=()=>on&&!paused&&!waiting()&&t<25;
 function speak(){
  stopVoice();
  if(voiceOn&&on&&(!paused||reduced.matches)){
   const u=new SpeechSynthesisUtterance(cap.textContent);u.lang='en-US';speechSynthesis.speak(u)
  }
 }
 function paint(){
  const n=Math.min(4,Math.floor(t/5));
  drawFilm(c,l.id,reduced.matches?n*5+3:t,reply);
  if(n!==beat){
   beat=n;cap.textContent=(reply===1&&n===3?"Leo waits. Maya explains why the change was so frustrating.":lines[n])|| (reply===1?'“Just listen, please.” Maya starts telling the story.':'“I already tried that.” Maya falls quiet.');
   choices.hidden=!waiting();speak()
  }
  play.textContent=waiting()?'Choose below':t>=25?'Replay':reduced.matches?'Next scene':paused?'Play':'Pause';
  play.disabled=waiting();restart.disabled=t===0;
  strip.style.setProperty('--pos',t*4+'%');
  sound.textContent=voiceOn?'Mute':'Narrate';sound.setAttribute('aria-pressed',voiceOn);
 }
 function tick(now){
  if(!running())return;
  t=Math.min(25,t+Math.min(.1,(now-last)/1000));last=now;
  if(waiting())t=5;
  paint();if(running())raf=requestAnimationFrame(tick)
 }
 function update(){
  cancelAnimationFrame(raf);last=performance.now();paint();
  if(running())raf=requestAnimationFrame(tick);else if(!on||paused&&!reduced.matches)stopVoice()
 }
 function reset(){reply=null;t=0;beat=-1;paused=reduced.matches;update()}
 function toggle(){
  if(waiting())return;
  if(t>=25)return reset();
  if(reduced.matches)t=Math.min(25,t+5);
  else{paused=!paused;if(!paused)beat=-1}
  update()
 }
 const play=button('','Pause',toggle),restart=button('','Restart',reset),sound=button('','Narrate',()=>{
  stopVoice();voiceOn=!voiceOn;paint();if(voiceOn)speak()
 });
 sound.hidden=!window.speechSynthesis||!window.SpeechSynthesisUtterance;
 const view=button('screen','',toggle);view.append(canvas);view.setAttribute('aria-label','Play, pause or advance scene');
 const steps=lines.map((_,i)=>button('beat','',()=>{
  if(l.id==='communication-01'&&reply===null&&i>1)i=1;
  t=i*5;beat=-1;update()
 }));
 steps.forEach((b,i)=>{b.setAttribute('aria-label','Scene '+(i+1));strip.append(b)});
 ['“Email your manager.”','“Want ideas or an ear?”'].forEach((a,i)=>choices.append(button('',a,()=>{reply=i;t=10;paused=reduced.matches;update();play.focus({preventScroll:true})})));
 bar.append(play,restart,sound);frame.append(view,strip,cap,choices,bar);
 frame.activate=v=>{on=v;if(v)beat=-1;update()};
 frame.motion=()=>{paused=reduced.matches;update()};
 paint();return frame
}
function watchFilms(){
 closeFilm();
 if(document.hidden||$('feed').hidden)return;
 const feed=$('feed'),bounds=feed.getBoundingClientRect();
 const movie=[...feed.querySelectorAll('.film')].find(x=>{
  const r=x.querySelector('canvas').getBoundingClientRect();
  return r.top+r.height/2>bounds.top&&r.top+r.height/2<bounds.bottom
 });
 if(movie){activeFilm=movie;movie.activate(true)}
}
let settle;
function scrollFilm(){
 if(activeFilm){
  const r=activeFilm.querySelector('canvas').getBoundingClientRect(),b=$('feed').getBoundingClientRect();
  if(r.bottom<b.top||r.top>b.bottom)closeFilm()
 }
 clearTimeout(settle);settle=setTimeout(()=>{if(!activeFilm)watchFilms();else{
 const r=activeFilm.querySelector('canvas').getBoundingClientRect(),b=$('feed').getBoundingClientRect();
 if((r.top+r.bottom)/2<b.top||(r.top+r.bottom)/2>b.bottom)watchFilms()
 }},120)
}
document.getElementById('feed').addEventListener('scroll',scrollFilm,{passive:true});
document.addEventListener('visibilitychange',watchFilms);
window.addEventListener('pagehide',closeFilm);
window.addEventListener('pageshow',watchFilms);
reduced.addEventListener('change',()=>activeFilm?.motion());

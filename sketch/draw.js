const shots=[
 [0,1,3.55,'Got a fix?'],[5.72,0,3.45,'Six hours later…'],[10.57,1,1.8,'Your turn'],[13.72,2,2.1,'That face.'],[18,3,2.1,'Take a beat.'],[21.6,4,3.45,'The missing piece'],[26,0,1.45,'The real hurt'],[30.8,5,3.3,'Listen first.']
];
const subtitles=[
 [0,'You know when someone’s telling you about their day,'],[2.05,'and you’ve already got a solution?'],[3.95,'Yeah. That’s Leo.'],[5.8,'Maya’s barely through the door.'],[7.55,'“I just spent six hours redoing the same report.”'],[10.6,'Quick. You’re Leo. What do you say?'],[13.72,'Oh, that face.'],[15.51,'Turns out she already talked to her boss.'],[18,'So he slows down.'],[19.8,'“What happened?”'],[21.6,'And that’s when she tells him'],[23.95,'the part he missed.'],[26,'“They took my name off it.”'],[28.55,'“That’s what hurt.”'],[30.8,'Next time you’ve got the perfect fix, try asking,'],[33.86,'“Want ideas, or do you just want me to listen?”']
];
const current=(arr,t)=>arr.filter(a=>a[0]<=t).pop();
function illustrator(canvas,make,source,sequence=shots,lines=subtitles,assets=null){
 const ctx=canvas.getContext('2d'),mask=make(),layer=make();
 mask.width=mask.height=layer.width=layer.height=512;
 const m=mask.getContext('2d'),g=layer.getContext('2d');
 let last=-1,from=0;
 return function(t,still=false){
  const [start,id,duration,title]=current(sequence,t),asset=assets?.[id[0]],cell=asset?+id.slice(1):id,path=asset?asset.paths[cell]:strokes[id],age=t-start;
  let p=still?1:Math.min(1,age/duration+.01),end=Math.ceil(path.length*p);
  if(last!==start||end<from){m.clearRect(0,0,512,512);from=0;last=start}
  m.fillStyle='black';m.beginPath();
  for(let i=from;i<end;i++){let [x,y]=path[i];m.moveTo(x+7,y);m.arc(x,y,7,0,Math.PI*2)}
  m.fill();from=end;
  g.globalCompositeOperation='source-over';if(asset)g.drawImage(asset.img,cell%4*320,Math.floor(cell/4)*320,320,320,0,0,512,512);else g.drawImage(source,id%2*512,Math.floor(id/2)*512,512,512,0,0,512,512);
  if(p<1){g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0)}
  ctx.save();ctx.scale(canvas.width/600,canvas.height/600);ctx.fillStyle='white';ctx.fillRect(0,0,600,600);
  const size=still?512:505+Math.min(35,age*7);
  ctx.translate(300,300);ctx.scale(size/512,size/512);ctx.translate(-256,-256);ctx.drawImage(layer,0,0);
  if(p<1){
   let [x,y]=path[end-1];ctx.translate(x,y);ctx.rotate(-.8+.06*Math.sin(age*7));
   ctx.fillStyle='#161916';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(13,-6);ctx.lineTo(35,-9);ctx.lineTo(35,10);ctx.lineTo(9,5);ctx.fill();
   const rect=(x,y,w,h,r,col)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill()};
   rect(24,-14,182,30,7,'#191b1a');rect(38,-12,136,25,4,'#e7e7df');rect(45,-10,123,6,3,'white');rect(53,0,57,6,2,'#30332e');rect(130,-12,9,25,1,'#47735e')
  }
  ctx.restore();return [title,current(lines,t)[1]]
 }
}

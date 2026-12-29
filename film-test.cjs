// Run with Node and @napi-rs/canvas. Simulates time and UI actions without a network.
const assert=require('node:assert/strict'),fs=require('fs'),{createCanvas}=require('@napi-rs/canvas')
const stub={addEventListener(){}},document={...stub,getElementById:()=>stub},window=stub,matchMedia=()=>({...stub,matches:false})
let now=0,tick;const performance={now:()=>now},requestAnimationFrame=f=>{tick=f;return 1},cancelAnimationFrame=()=>tick=null
function advance(ms){for(let i=0;i<ms;i+=100){now+=100;tick?.(now)}}
function h(tag){return tag==='canvas'?Object.assign(createCanvas(1200,600),{setAttribute(){}}):{kids:[],style:{setProperty(){}},focus(){},setAttribute(){},append(...a){this.kids.push(...a)}}}
function button(cls,text,click){return {...h(),click,textContent:text}}
eval(fs.readFileSync('films.js','utf8')+`
for(const id of Object.keys(films))for(const choice of id==='communication-01'?[0,1]:[0]){
 const f=filmPlayer({id}),[view,strip,caption,choices,bar]=f.kids
 f.activate(true);advance(6000)
 if(id==='communication-01'){assert(!choices.hidden);choices.kids[choice].click();assert.match(caption.textContent,choice?/please/:/tried/)}
 f.activate(false);assert(!tick);f.activate(true);view.click();assert(!tick);view.click();advance(26000)
 assert.equal(bar.kids[0].textContent,'Replay');view.click();assert.equal(caption.textContent,films[id][0]);f.activate(false)
}
reduced.matches=true;const f=filmPlayer({id:'social-01'});f.activate(true);assert(!tick);f.kids[0].click();assert.equal(f.kids[2].textContent,films['social-01'][1])
console.log('All films, both branches, pause, replay and reduced motion passed')
`)

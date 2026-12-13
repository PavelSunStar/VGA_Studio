const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','VGA_Studio.html'),'utf8');
let response;const ctx=vm.createContext({console,TextDecoder,TextEncoder,self:{postMessage:r=>{response=r}}}),run=s=>vm.runInContext(s,ctx);
run(html.slice(html.indexOf('// NES Asset Studio: standalone'),html.indexOf('// END CORE:')));
run('var f=nmParse(acDemoData()),r=nmRenderNSF(f,0,2),cfg={start:0,end:r.pcm.length,levels:[1,1,1,1,1],master:1,fadeIn:0,fadeOut:0},original=acMix(r,cfg)');
assert(run('acValid(r)&&r.pcm.length===44100&&r.channels.length===220500&&original.original&&original.pcm.every((x,i)=>x===r.pcm[i])'));
for(let i=0;i<5;i++){
 const stats=run(`(()=>{let lo=65535,hi=0;for(let n=0;n<r.pcm.length;n++){const x=r.channels[5*n+${i}];lo=Math.min(lo,x);hi=Math.max(hi,x);}const s=acMix(r,acSoloConfig(cfg,${i}));return {lo,hi,peak:s.peak,finite:s.pcm.every(Number.isFinite),size:s.pcm.length}})()`);
 console.log('channel',i,stats);assert(stats.hi>stats.lo&&stats.peak>0.001&&stats.finite&&stats.size===44100);
}
assert(run('acMix(r,{...cfg,levels:[0,0,0,0,0]}).pcm.every(x=>x===0)'));
assert(run('(()=>{let s=acMix(r,{...cfg,start:22050,end:33075,fadeIn:20,fadeOut:20});return s.pcm.length===11025&&s.pcm[0]===0&&s.pcm.at(-1)===0})()'));
assert(run('(()=>{const a=acMix(r,acSoloConfig(cfg,0)),b=acMix(r,{...acSoloConfig(cfg,0),levels:[.5,0,0,0,0]});return a.peak>b.peak&&b.peak>0})()'));
assert.throws(()=>run('acMix(r,{...cfg,end:44101})'));assert.throws(()=>run('acMix(r,{...cfg,levels:[NaN,0,0,0,0]})'));
run('capWorkerMain()');function send(src){run('self.onmessage({data:'+src+'})');assert(response.ok,response.error);return response.result;}
send("{type:'load',bytes:capROMDemo()}");for(let i=0;i<15;i++)send("{type:'frame'}");send("{type:'recordStart'}");for(let i=0;i<20;i++)send("{type:'frame'}");ctx.cap=send("{type:'recordStop'}");assert(run('acValid(cap)&&cap.pcm.length>5000&&cap.channels.some(x=>x>0)'));
console.log('PASS NSF five-channel DAC capture, all solos, exact neutral PCM, mute, gain, crop/fades, bounded inputs, ROM capture parity');

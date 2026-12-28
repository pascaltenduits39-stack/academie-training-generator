const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const mode=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/'+(process.env.R||'reel.html'));
const C=JSON.parse(fs.readFileSync(__dirname+'/'+(process.env.CU||'cues.json')));await p.evaluate(c=>window.CUES=c,C);
await p.evaluate(()=>document.fonts.ready);
const imgs=['s0','s1','s2','s3','s3full','s4','s5','w1','m1','m2','b1','pdf-1','s1b'];await p.evaluate(l=>Promise.all(l.map(n=>new Promise(r=>{const i=new Image();i.onload=r;i.onerror=r;i.src=n+'.png'}))),imgs);
if(mode==='preview'){const ts=process.argv.slice(3).map(Number);let k=0;for(const t of ts){await p.evaluate(t=>render(t),t);await p.waitForTimeout(150);await p.screenshot({path:`pv${k++}.jpg`,type:'jpeg',quality:80});}}
else{const total=+process.argv[3],fps=30;fs.mkdirSync(__dirname+'/'+(process.env.FR||'fr'),{recursive:true});
for(let f=0;f<Math.ceil(total*fps);f++){await p.evaluate(t=>render(t),f/fps);await p.waitForFunction(()=>[...document.images].every(i=>!i.src||i.complete));await p.screenshot({path:`${__dirname}/${process.env.FR||'fr'}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}}
console.log('errs',errs);await b.close()})()

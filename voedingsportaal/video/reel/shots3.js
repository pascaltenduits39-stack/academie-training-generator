const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const O=__dirname+'/';const w=t=>p.waitForTimeout(t);const P={};
const at=async(sel,y)=>{await p.evaluate(([s,y])=>{const r=document.querySelector(s).getBoundingClientRect();window.scrollBy(0,r.top+r.height/2-y)},[sel,y]);await w(300);const bb=await p.locator(sel).first().boundingBox();return [Math.round(bb.x+bb.width/2),Math.round(bb.y+bb.height/2)];};
await p.goto('http://localhost:8794/index.html');await w(800);
await p.addStyleTag({content:'#toast{display:none!important} body{padding-bottom:900px}'});
await p.click('label:has(#km-weet)');await p.fill('#kcal','1800');await p.locator('#kcal').dispatchEvent('input');await w(300);
P.kcal=await at('#kcal',420);await p.screenshot({path:O+'s1b.png'});
await p.click('#next1');await w(600);
for(const q of ['kwark','kipfilet','kroket']){await p.fill('#q',q);await p.locator('#q').dispatchEvent('input');await w(500);await p.locator('#prods [data-act=fav]').first().click();await w(300);}
await p.fill('#q','');await p.locator('#q').dispatchEvent('input');
await p.locator('#barbtn').click();await w(1200);
const plus='#mealsview [data-act=qty][data-v="1"]';
P.plus=await at(plus,430);await p.locator(plus).first().click();await w(800);
const bb=await p.locator(plus).first().boundingBox();P.plus=[Math.round(bb.x+bb.width/2),Math.round(bb.y+bb.height/2)];
await p.screenshot({path:O+'m1.png'});
const lock='#mealsview [data-act=lock]';
P.lock=await at(lock,470);await p.locator(lock).first().click();await w(800);
await p.screenshot({path:O+'m2.png'});
fs.writeFileSync(O+'pos3.json',JSON.stringify(P));console.log(P,'errs',errs);await b.close()})()

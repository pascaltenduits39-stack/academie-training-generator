const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,acceptDownloads:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const O=__dirname+'/';const w=t=>p.waitForTimeout(t);const P={};
const pos=async(sel)=>{const bb=await p.locator(sel).first().boundingBox();return [Math.round(bb.x+bb.width/2),Math.round(bb.y+bb.height/2)];};
await p.goto('http://localhost:8794/index.html');await w(800);
await p.addStyleTag({content:'#toast{display:none!important}'});await p.click('label:has(#km-weet)');await p.fill('#kcal','1800');await p.locator('#kcal').dispatchEvent('input');await w(300);
// wensen
await p.locator('#wensen').scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-120));await w(300);
const lf='#wensen label:has-text("Lactosevrij")';P.w=await pos(lf);await p.locator(lf).first().click();await w(300);
await p.screenshot({path:O+'w1.png'});
await p.locator(lf).first().click();await w(200); // weer uit
await p.click('#next1');await w(600);
for(const q of ['kwark','kipfilet','kroket']){await p.fill('#q',q);await p.locator('#q').dispatchEvent('input');await w(500);await p.locator('#prods [data-act=fav]').first().click();await w(300);}
await p.fill('#q','');await p.locator('#q').dispatchEvent('input');
await p.locator('#barbtn').click();await w(1200);
// portie +
const plus='#mealsview [data-act=qty][data-v="1"]';
await p.locator(plus).first().scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-260));await w(300);
P.plus=await pos(plus);await p.locator(plus).first().click();await w(800);
await p.screenshot({path:O+'m1.png'});
// bewaren
const lock='#mealsview [data-act=lock]';
await p.locator(lock).first().scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-160));await w(300);
P.lock=await pos(lock);await p.locator(lock).first().click();await w(800);
await p.screenshot({path:O+'m2.png'});
// PDF
const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('#s3 [data-act=pdf]').first().click()]);
await dl.saveAs(O+'week.pdf');execSync(`pdftoppm -f 1 -l 1 -r 220 -png ${O}week.pdf ${O}pdf`);
// boodschappen afvinken
await p.locator('#s3 [data-act=go][data-v="4"]').first().click();await w(800);
const t4=await p.locator('#s4').boundingBox();await p.evaluate(y=>window.scrollTo(0,y),t4.y);await w(400);
const have='#shop [data-act=have]';P.have=await pos(have);await p.locator(have).first().click();await w(300);
const have2=await pos('#shop [data-act=have] >> nth=2');P.have2=have2;await p.locator(have).nth(2).click();await w(500);
await p.screenshot({path:O+'b1.png'});
fs.writeFileSync(O+'pos.json',JSON.stringify(P));console.log(P,'errs',errs);await b.close()})()

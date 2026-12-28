const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const O='/tmp/claude-0/s/890060306891/scratchpad/reel/';const w=t=>p.waitForTimeout(t);
await p.goto('http://localhost:8794/index.html');await w(800);
await p.screenshot({path:O+'s0.png'});
await p.click('label:has(#km-weet)');await p.fill('#kcal','1800');await p.locator('#kcal').dispatchEvent('input');await w(300);
await p.locator('#kcal').scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-160));await w(300);
await p.screenshot({path:O+'s1.png'});
await p.click('#next1');await w(600);
for(const q of ['kwark','kipfilet','kroket']){await p.fill('#q',q);await p.locator('#q').dispatchEvent('input');await w(500);await p.locator('#prods [data-act=fav]').first().click();await w(300);}
await p.fill('#q','kroket');await p.locator('#q').dispatchEvent('input');await w(500);
await p.locator('#q').scrollIntoViewIfNeeded();await p.evaluate(()=>window.scrollBy(0,-90));await w(300);
await p.screenshot({path:O+'s2.png'});
await p.locator('#barbtn').click();await w(1200);
await p.evaluate(()=>window.scrollTo(0,0));await w(300);
const top=await p.locator('#s3').boundingBox();await p.evaluate(y=>window.scrollTo(0,y),top.y);await w(400);
await p.screenshot({path:O+'s3.png',fullPage:false});
await p.screenshot({path:O+'s3full.png',fullPage:true});
console.log('s3top',top.y);
await p.locator('#mealsview [data-act=swap]').first().click();await w(900);
await p.screenshot({path:O+'s4.png'});
await p.keyboard.press('Escape');await w(400);
const c=p.locator('#alts button:has-text("Sluiten"), button:has-text("Sluiten")').first();if(await c.isVisible().catch(()=>false))await c.click();await w(300);
await p.locator('#s3 [data-act=go][data-v="4"]').first().click();await w(800);
const t4=await p.locator('#s4').boundingBox();await p.evaluate(y=>window.scrollTo(0,y),t4.y);await w(400);
await p.screenshot({path:O+'s5.png'});
console.log('errs',errs);await b.close()})()

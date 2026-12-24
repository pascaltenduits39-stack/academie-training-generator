const {chromium}=require('playwright');
const OUT='/tmp/claude-0/s/890060306891/scratchpad/acvid/rec/';
const U='http://localhost:8792/index.html';
const OVERLAY=`(()=>{if(window.__vo)return;window.__vo=1;const st=document.createElement('style');st.textContent=\`
#vo-cap{pointer-events:none;position:fixed;left:50%;bottom:26px;transform:translateX(-50%);max-width:980px;width:calc(100% - 80px);background:rgba(14,30,23,.94);color:#fff;font:500 25px/1.4 Inter,system-ui,sans-serif;padding:16px 26px 18px;border-radius:16px;z-index:99999;box-shadow:0 10px 40px rgba(0,0,0,.35);opacity:0;transition:opacity .35s;text-wrap:balance}
#vo-cap.on{opacity:1}#vo-cap b{display:inline-block;background:#ef5b3f;color:#fff;font-size:15px;letter-spacing:.04em;text-transform:uppercase;padding:3px 10px;border-radius:999px;margin-bottom:6px}
#vo-card{position:fixed;inset:0;background:#134e3a;color:#eaf6ee;display:grid;place-items:center;text-align:center;z-index:100000;opacity:0;pointer-events:none;transition:opacity .5s}
#vo-card.on{opacity:1}#vo-card h1{font:700 58px/1.1 Outfit,sans-serif;margin:0 0 16px}#vo-card p{font:400 26px/1.4 Inter,sans-serif;margin:0;opacity:.9}#vo-card .k{font:600 18px Inter;letter-spacing:.1em;text-transform:uppercase;color:#ffb3a3;margin-bottom:14px}
#vo-cur{position:fixed;left:640px;top:360px;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:rgba(239,91,63,.85);border:3px solid #fff;box-shadow:0 2px 10px rgba(0,0,0,.4);z-index:99998;pointer-events:none;transition:left .7s cubic-bezier(.4,0,.2,1),top .7s cubic-bezier(.4,0,.2,1),transform .15s}
#vo-cur.down{transform:scale(.7)}
.vo-ring{position:fixed;border:4px solid #ef5b3f;border-radius:14px;z-index:99997;pointer-events:none;box-shadow:0 0 0 6px rgba(239,91,63,.18);transition:opacity .3s}
\`;document.head.appendChild(st);
const add=(id,tag='div')=>{const e=document.createElement(tag);e.id=id;document.body.appendChild(e);return e};
add('vo-cap');add('vo-card');add('vo-cur');})()`;
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1280,height:720},acceptDownloads:true,recordVideo:{dir:OUT,size:{width:1280,height:720}}});
const p=await ctx.newPage();const T0=Date.now();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();
await p.evaluate(OVERLAY);
const w=ms=>p.waitForTimeout(ms);

const mark=n=>console.log('MARK',n,((Date.now()-T0)/1000).toFixed(1));
const DUR=[7.235918,5.799184,1.880816,5.328980,3.631020,6.765714,7.810612,6.765714,2.507755,7.471020,4.597551,5.564082,1.724082,8.202449,3.787755,6.112653,4.284082,3.787755,2.847347,6.269388,2.037551,3.709388,2.507755,5.877551,4.597551,6.191020];const CUES=[];let busy=0;
async function waitBusy(){const d=busy-Date.now();if(d>0)await w(d);}
async function speak(i){await waitBusy();CUES.push([i,(Date.now()-T0)/1000]);busy=Date.now()+DUR[i]*1000+450;}
async function setCap(t,tag){await p.evaluate(([t,tag])=>{const h=document.querySelector('dialog[open]')||document.body;['vo-cap','vo-cur'].forEach(i=>{const e=document.getElementById(i);if(e.parentNode!==h)h.appendChild(e)});const c=document.getElementById('vo-cap');const bar=document.getElementById('bar');c.style.bottom=bar&&!bar.hidden&&bar.offsetParent?(bar.offsetHeight+20)+'px':'26px';c.innerHTML=(tag?`<b>${tag}</b><br>`:'')+t;c.classList.add('on')},[t,tag||'']);}
async function card(i,k,t,s,ms=3200){await waitBusy();await p.evaluate(([k,t,s])=>{const c=document.getElementById('vo-card');c.innerHTML=`<div><div class="k">${k}</div><h1>${t}</h1><p>${s}</p></div>`;c.classList.add('on');document.getElementById('vo-cap').classList.remove('on')},[k,t,s]);await w(500);await speak(i);await w(Math.max(ms-500,DUR[i]*1000+600));await p.evaluate(()=>document.getElementById('vo-card').classList.remove('on'));await w(600);}
async function say(i,t,tag,extra=0){await waitBusy();await setCap(t,tag);await speak(i);await waitBusy();await w(250+extra);}
async function caption(i,t,tag){await waitBusy();await setCap(t,tag);await speak(i);}
async function point(sel,ring=true){const el=p.locator(sel).first();await el.evaluate(e=>e.scrollIntoView({behavior:'smooth',block:'center'}));await w(700);
 const bb=await el.boundingBox();if(!bb)return null;
 await p.evaluate(([x,y,bw,bh,ring])=>{const h=document.querySelector('dialog[open]')||document.body;['vo-cap','vo-cur'].forEach(i=>{const e=document.getElementById(i);if(e.parentNode!==h)h.appendChild(e)});const c=document.getElementById('vo-cur');c.style.left=x+'px';c.style.top=y+'px';document.querySelectorAll('.vo-ring').forEach(r=>r.remove());
  if(ring){const r=document.createElement('div');r.className='vo-ring';Object.assign(r.style,{left:(x-bw/2-8)+'px',top:(y-bh/2-8)+'px',width:(bw+16)+'px',height:(bh+16)+'px'});(document.querySelector('dialog[open]')||document.body).appendChild(r)}},[bb.x+bb.width/2,bb.y+bb.height/2,bb.width,bb.height,ring]);
 await w(800);return el;}
async function unring(){await p.evaluate(()=>document.querySelectorAll('.vo-ring').forEach(r=>r.remove()));}
async function click(sel){const el=await point(sel,false);if(!el)return;await p.evaluate(()=>document.getElementById('vo-cur').classList.add('down'));await w(150);await el.click();await p.evaluate(()=>document.getElementById('vo-cur').classList.remove('down'));await w(600);}
async function type(sel,txt){await click(sel);await p.locator(sel).first().fill('');await p.locator(sel).first().pressSequentially(txt,{delay:110});await w(500);}

const T='Stap 1 · Jouw doel',T2='Stap 2 · Favorieten',T3='Stap 3 · Weekmenu',T4='Stap 4 · Boodschappen';
p.on('download',d=>d.cancel().catch(()=>{}));
// INTRO
await card(0,'Academie Overgewicht','Jouw weekmenu','Van caloriedoel naar weekmenu en boodschappenlijst.<br>Zo werkt het, stap voor stap.',4500);
await point('#steps');await say(1,'Vier stappen: je doel, je favorieten, je weekmenu en je boodschappen.');await unring();

// STAP 1
await card(2,'Stap 1','Jouw doel','Hoeveel mag je per dag eten?');
await click('label:has(#km-weet)');await point('label:has(#km-weet)');await say(3,'Je caloriedoel heb je al berekend in de Academie. Kies: "Ik weet mijn calorieën al".',T);
await caption(4,'Vul je doel in, bijvoorbeeld 1800.',T);await type('#kcal','1800');await w(300);
await point('label:has(#km-calc)');await say(5,'Weet je het niet meer? Kies "Reken het voor me uit". Vier vragen, één minuut.',T);
await point('#wensen');await say(6,'Vegetarisch, lactosevrij of een allergie? Vink het aan. Die producten komen nooit in je menu.',T);
await point('#morebox summary');await say(7,'Zelf kiezen hoeveel maaltijden en tussendoortjes? Dat staat onder "Meer instellingen". Hoeft niet.',T);await unring();
await click('#next1');await w(400);

// STAP 2
await card(8,'Stap 2','Je favorieten','Kies wat je lekker vindt.');
await type('#q','kwark');await w(400);await click('#prods [data-act=fav] >> nth=0');
await caption(9,'Tik aan wat je lekker vindt. Zoek op alles, van kwark tot kroket: meer dan 2.500 producten.',T2);
await type('#q','kroket');await w(1400);await type('#q','aardbeien');await w(400);await click('#prods [data-act=fav] >> nth=0');await waitBusy();
await type('#q','spruitjes');await w(400);await point('#prods [data-act=never] >> nth=0');await say(10,'Iets wat je echt niet lust? Tik op "Nooit". Dan zie je het niet meer terug.',T2);
await click('#prods [data-act=never] >> nth=0');await p.locator('#q').fill('');await p.locator('#q').dispatchEvent('input');await w(400);
if(await p.locator('[data-act=direct]').first().isVisible()){await point('[data-act=direct]');}
await say(11,'Geen zin om te kiezen? Tik op "Maak direct een weekmenu" en je krijgt een goed basismenu.',T2);await unring();
await click('#barbtn');await w(600);

// STAP 3
await card(12,'Stap 3','Je weekmenu','Elke dag op jouw caloriedoel.');
await point('#mealsview .meal >> nth=0');await say(13,'Hier is je week. Elke dag past bij je doel, met porties in grammen én in gewone maten.',T3);
await point('#meters');await say(14,'Bovenaan zie je per dag je calorieën en je eiwit.',T3);
await point('#mealsview [data-act=swap] >> nth=0');await caption(15,'Niet lekker? Tik op "Ruil" en kies iets anders. De rest van je dag past zich aan.',T3);
await click('#mealsview [data-act=swap] >> nth=0');await w(900);{const y=p.locator('#alts [data-act=alt]:has-text("yoghurt")');await click((await y.count())?'#alts [data-act=alt]:has-text("yoghurt") >> nth=0':'#alts [data-act=alt] >> nth=0');}await w(500);await p.evaluate(()=>{['vo-cap','vo-cur'].forEach(i=>document.body.appendChild(document.getElementById(i)))});await waitBusy();
await point('#mealsview [data-act=qty][data-v="1"] >> nth=0');await caption(16,'Portie te groot of te klein? Gebruik − en +.',T3);
await click('#mealsview [data-act=qty][data-v="1"] >> nth=0');await w(500);await waitBusy();
await point('#mealsview [data-act=lock] >> nth=1');await caption(17,'Een maaltijd die je top vindt, kun je bewaren.',T3);await click('#mealsview [data-act=lock] >> nth=1');await waitBusy();
const rec=p.locator('#mealsview details:has(summary:text("Bereiding")) >> nth=0');if(await rec.count()){await rec.evaluate(e=>e.open=true);await point('#mealsview details:has(summary:text("Bereiding")) >> nth=0');}
await say(18,'Per maaltijd staat kort hoe je hem klaarmaakt.',T3);
await point('#s3 [data-act=pdf] >> nth=0');await say(19,'Download je weekmenu als PDF. Op pagina 1 staat je hele week: handig voor op de koelkast.',T3);await unring();
await click('#s3 [data-act=go][data-v="4"]');await w(500);

// STAP 4
await card(20,'Stap 4','Je boodschappen','Alles voor de week, per afdeling.');
await point('#shop');await say(21,'Al je boodschappen voor de week, per afdeling van de supermarkt.',T4);
await click('#shop [data-act=have] >> nth=1');await say(22,'Heb je iets al in huis? Vink het af.',T4);
await point('#s4 [data-act=pdf][data-v=lijst]');await say(23,'Download de lijst als PDF, of kopieer hem naar je telefoon.',T4);await unring();
await click('#steps button[data-v="1"]');await w(500);await point('#kcal');await say(24,'Verandert je doel? Pas het aan bij stap 1, en je menu past zich aan.',T);await unring();

// OUTRO
await card(25,'Academie Overgewicht','Maak deze week je eerste weekmenu','En laat in de community weten hoe het ging. Succes!',6000);
await p.evaluate(()=>document.getElementById('vo-card').classList.add('on'));await w(1500);
await waitBusy();await w(800);require('fs').writeFileSync(OUT+'cues.json',JSON.stringify(CUES));console.log('errors',errs,'cues',CUES.length,'duur',((Date.now()-T0)/1000).toFixed(1));
await ctx.close();await b.close();
})();

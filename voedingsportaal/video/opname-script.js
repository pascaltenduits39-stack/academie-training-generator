const {chromium}=require('playwright');
const OUT='/tmp/claude-0/s/890060306891/scratchpad/video2/';
const U='file:///home/user/academie-training-generator/voedingsportaal/index.html';
const OVERLAY=`(()=>{if(window.__vo)return;window.__vo=1;const st=document.createElement('style');st.textContent=\`
#vo-cap{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);max-width:980px;width:calc(100% - 80px);background:rgba(14,30,23,.94);color:#fff;font:500 25px/1.4 Inter,system-ui,sans-serif;padding:16px 26px 18px;border-radius:16px;z-index:99999;box-shadow:0 10px 40px rgba(0,0,0,.35);opacity:0;transition:opacity .35s;text-wrap:balance}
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
const ctx=await b.newContext({viewport:{width:1280,height:720},recordVideo:{dir:OUT,size:{width:1280,height:720}}});
const p=await ctx.newPage();const T0=Date.now();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(U);await p.evaluate(()=>localStorage.clear());await p.reload();
await p.evaluate(OVERLAY);
const w=ms=>p.waitForTimeout(ms);

const mark=n=>console.log('MARK',n,((Date.now()-T0)/1000).toFixed(1));
const DUR=[8.829388, 7.627755, 1.959184, 6.112653, 6.269388, 5.799184, 6.112653, 8.124082, 2.925714, 6.844082, 5.250612, 5.485714, 5.955918, 8.045714, 5.067755, 2.690612, 6.60898, 4.440816, 5.485714, 7.810612, 4.675918, 5.877551, 4.754286, 2.35102, 1.959184, 5.485714, 4.675918, 2.690612, 3.160816, 4.284082, 6.530612, 4.04898, 2.194286, 2.35102, 2.76898, 6.034286, 1.959184, 5.32898, 4.284082, 6.922449, 3.239184, 5.250612, 3.63102, 4.440816, 7.157551, 3.082449, 5.407347, 5.955918, 4.989388];const CUES=[];let busy=0;
async function waitBusy(){const d=busy-Date.now();if(d>0)await w(d);}
async function speak(i){await waitBusy();CUES.push([i,(Date.now()-T0)/1000]);busy=Date.now()+DUR[i]*1000+450;}
async function setCap(t,tag){await p.evaluate(([t,tag])=>{const h=document.querySelector('dialog[open]')||document.body;['vo-cap','vo-cur'].forEach(i=>{const e=document.getElementById(i);if(e.parentNode!==h)h.appendChild(e)});const c=document.getElementById('vo-cap');c.innerHTML=(tag?`<b>${tag}</b><br>`:'')+t;c.classList.add('on')},[t,tag||'']);}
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

// INTRO
await card(0,'Demo','Weekmenu naar winkelmand','Van je caloriedoel naar een gevulde boodschappenmand.<br>Zo werkt het, stap voor stap.',4500);
await point('#steps');await say(1,'Het portaal werkt in vier stappen: je doel, je favoriete producten, je weekmenu en je boodschappen.');await unring();

// STAP 1
await card(2,'Stap 1','Jouw doel','Hoeveel mag je per dag eten?');
await point('#calcbox summary');await say(3,'Weet je niet hoeveel calorieën je per dag mag eten? Geen probleem. De calculator rekent het voor je uit.','Stap 1 · Jouw doel');
await caption(4,'Vul in: vrouw of man, je leeftijd, je lengte en je gewicht van nu.','Stap 1 · Jouw doel');
await click('label:has(#sxv)');await type('#c-age','42');await type('#c-cm','168');await type('#c-kg','94');await w(600);
await point('#c-pal');await say(5,'Kies hoe actief je bent op een gewone dag. Wandelen, je werk en sporten tellen allemaal mee.','Stap 1 · Jouw doel');
await p.selectOption('#c-pal','1.375');await w(500);
await click('label:has(#cd-af)');await point('#tempobox');await say(6,'Wil je afvallen? Kies dan hoe snel. "Normaal" is voor de meeste mensen goed vol te houden.','Stap 1 · Jouw doel');
await point('#calcout .big');await say(7,'Je ziet meteen drie getallen: wat je lichaam in rust verbruikt, wat je op een hele dag verbruikt, en je caloriedoel om af te vallen.','Stap 1 · Jouw doel',500);
await caption(8,'Met één klik wordt dit jouw caloriedoel.','Stap 1 · Jouw doel');await click('[data-act=usecalc]');await w(1500);
if(await p.locator('[data-act=usegoalkg]').count()){await point('[data-act=usegoalkg]');await say(9,'Je eiwitdoel rekenen we uit op je streefgewicht. Zo blijft het haalbaar. Neem de suggestie over met één klik.','Stap 1 · Jouw doel');await click('[data-act=usegoalkg]');}
await point('#mainmeals');await say(10,'Kies welke maaltijden je eet. Sla je het ontbijt altijd over? Zet het dan gewoon uit.','Stap 1 · Jouw doel');
await click('label:has(#s2r)');await say(11,'En kies hoeveel tussendoortjes je wilt. Twijfel je wat bij je past? Overleg het met je coach.','Stap 1 · Jouw doel');
await click('label:has(#a14)');await say(12,'Hoeveel sport je? Dat bepaalt hoeveel eiwit je nodig hebt. Hoe meer je sport, hoe meer eiwit.','Stap 1 · Jouw doel');
await point('#wensen');await say(13,'Vegetarisch, lactosevrij of glutenvrij? Vink het aan. Producten die niet passen, zie je dan nergens meer.','Stap 1 · Jouw doel');
await point('#macros');await say(14,'Hier staan je dagdoelen. Je weekmenu wordt straks precies hierop uitgerekend.','Stap 1 · Jouw doel');await unring();
await click('#s1 [data-act=go][data-v="2"]');

// STAP 2
await card(15,'Stap 2','Kies wat je lekker vindt','Alleen jouw favorieten komen in je menu.');
await point('#q');await say(16,'Nu kies je wat je lekker vindt. Alleen die producten komen in je weekmenu. Je eet dus nooit iets wat je niet lust.','Stap 2 · Favorieten');
await type('#q','kwark');await w(500);await caption(17,'Zoek een product en tik het aan. Een vinkje betekent: gekozen.','Stap 2 · Favorieten');await click('#prods .pmain');await w(1500);
await type('#q','deuner');await w(400);await say(18,'Typ het gewoon zoals je het zegt. Ook met een tikfout vindt het systeem het juiste product.','Stap 2 · Favorieten');
await click('#prods .pmain');await p.locator('#q').fill('');await p.evaluate(()=>document.getElementById('q').dispatchEvent(new Event('input')));await w(600);
await point('#cats');await say(19,'Geen inspiratie? Per soort staan de beste keuzes bovenaan: weinig bewerkt, veel eiwit en veel vezels.','Stap 2 · Favorieten');
await click('#cats [data-v=p]');await click('#prods .pmain >> nth=1');await click('#prods .pmain >> nth=3');
await click('#cats [data-v=k]');await click('#prods .pmain >> nth=0');
await click('#cats [data-v=g]');await click('#prods .pmain >> nth=0');await click('#prods .pmain >> nth=2');
await point('#prods .pnever >> nth=4');await say(20,'Iets wat je echt niet lust? Tik op "Nooit". Dan komt het nooit in je menu.','Stap 2 · Favorieten');await click('#prods .pnever >> nth=4');
await point('[data-act=autopick]');await say(21,'Weinig tijd? Met "Kies een basis voor mij" vullen we je keuzes in één keer slim aan.','Stap 2 · Favorieten');await click('[data-act=autopick]');await w(800);
await point('#addbox summary');await say(22,'Staat jouw product er niet bij? Voeg het zelf toe met de voedingswaarden van de verpakking.','Stap 2 · Favorieten');await unring();
await point('#barbtn');await say(23,'Klaar met kiezen? Maak je weekmenu.','Stap 2 · Favorieten');await click('#barbtn');await w(800);

// STAP 3
await card(24,'Stap 3','Je weekmenu','Alle porties zijn al voor je uitgerekend.');
await point('#mealsview .meal');await say(25,'Je weekmenu staat klaar. Alle porties zijn uitgerekend, zodat je precies op je doel uitkomt.','Stap 3 · Weekmenu');
await point('#meters');await say(26,'Hier zie je per dag hoeveel calorieën, eiwit en vezels je binnenkrijgt.','Stap 3 · Weekmenu');
const det=p.locator('#mealsview details summary');if(await det.count()){await click('#mealsview details summary');await say(27,'Bij elke maaltijd staat hoe je het klaarmaakt.','Stap 3 · Weekmenu');}
await point('#mealsview [data-act=swap] >> nth=0');await say(28,'Geen zin in iets? Tik op "Swap" en kies iets anders.','Stap 3 · Weekmenu');
mark('swap');await click('#mealsview [data-act=swap] >> nth=0');await w(800);await say(29,'Je ziet meteen hoeveel je ervan mag eten, zodat je calorieën gelijk blijven.','Stap 3 · Weekmenu');await click('#alts .alt >> nth=1');await p.evaluate(()=>{['vo-cap','vo-cur'].forEach(i=>document.body.appendChild(document.getElementById(i)))});await w(900);
await point('#daywarn');await say(30,'Na elke wijziging controleert het systeem of je dag nog klopt. Zo niet, dan past één klik de porties aan.','Stap 3 · Weekmenu');
if(await p.locator('#daywarn [data-act=fix]').count())await click('#daywarn [data-act=fix]');
await point('#mealsview [data-act=lock] >> nth=1');await say(31,'Vind je een maaltijd perfect? Zet hem vast. Dan blijft hij staan.','Stap 3 · Weekmenu');await click('#mealsview [data-act=lock] >> nth=1');
await point('#mealsview [data-act=regen-meal] >> nth=0');await say(32,'Of laat een andere maaltijd voorstellen.','Stap 3 · Weekmenu');await click('#mealsview [data-act=regen-meal] >> nth=0');await w(800);
await click('#days [data-act=day][data-v="2"]');await say(33,'Tik op een andere dag om die te bekijken.','Stap 3 · Weekmenu');
await click('[data-act=view][data-v=week]');await w(500);await p.evaluate(()=>scrollTo({top:document.getElementById('weekview').offsetTop-80,behavior:'smooth'}));await say(34,'Of bekijk de hele week in één overzicht.','Stap 3 · Weekmenu',600);
await point('#mee');await say(35,'Kook je ook voor je gezin? Vul in hoeveel mensen mee-eten. De boodschappen rekenen dat mee.','Stap 3 · Weekmenu');await unring();
await click('#s3 [data-act=go][data-v="4"]');

// STAP 4
await card(36,'Stap 4','Boodschappen','In één keer naar je online mandje.');
await point('#shop');await say(37,'Hier staan al je boodschappen voor de hele week, per afdeling en in hele verpakkingen.','Stap 4 · Boodschappen');
await click('#shop .li input >> nth=1');await say(38,'Heb je iets al in huis? Vink het af, dan gaat het niet mee in je mandje.','Stap 4 · Boodschappen');
await point('[data-act=picnic]');await say(39,'Dan het mooiste: met één knop gaat alles naar je online supermarkt. In deze demo bootsen we dat na.','Stap 4 · Boodschappen');
mark('picnic');await click('[data-act=picnic]');await caption(40,'De producten worden één voor één in je mandje gezet…','Stap 4 · Boodschappen');await w(6500);
await click('#pdlg [data-act=close]');await p.evaluate(()=>{['vo-cap','vo-cur'].forEach(i=>document.body.appendChild(document.getElementById(i)))});
await point('[data-act=copy]');await say(41,'Doe je liever zelf boodschappen? Kopieer de lijst en neem hem mee naar je eigen supermarkt.','Stap 4 · Boodschappen');await unring();

mark('coach');// COACH
await card(42,'Voor coaches','Alles klaarzetten voor je klant','Jij bepaalt het plan, je klant kiest wat hij lekker vindt.');
await click('[data-act=role][data-v=coach]');await say(43,'Ben je coach? In de coachmodus zet je alles klaar voor je klanten.','Coachmodus');
await click('[data-act=tpl][data-v=basis]');await say(44,'Kies een sjabloon. Stel het caloriedoel in en bepaal wat je klant zelf mag aanpassen.','Coachmodus');
await type('#ce-q','kip');await w(500);await click('#setlist [data-act=ce-rec] >> nth=0');await say(45,'Raad producten aan, of sluit ze juist uit.','Coachmodus');
await point('#ce-code');await say(46,'Je klant krijgt een koppelcode. Daarmee ziet hij precies het plan dat jij hebt klaargezet.','Coachmodus');
await click('[data-act=openas]');await w(600);await p.evaluate(()=>scrollTo({top:0,behavior:'smooth'}));await say(47,'Zo ziet je klant het: met jouw naam, jouw notitie en de instellingen die jij hebt vastgezet.','Coachmodus',600);

// OUTRO
await card(48,'Weekmenu naar winkelmand','Van doel naar volle mand<br>in ongeveer 2 minuten','Prototype · voedingswaarden zijn gemiddelden · geen medisch advies',5500);
await p.evaluate(()=>document.getElementById('vo-card').classList.add('on'));await w(1500);
await waitBusy();await w(800);require('fs').writeFileSync(OUT+'cues.json',JSON.stringify(CUES));console.log('errors',errs,'cues',CUES.length);
await ctx.close();await b.close();
})();

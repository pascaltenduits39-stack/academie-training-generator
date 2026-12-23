/* Draai met: node tests/engine.test.js */
require('../js/products.js');
require('../js/nevo.js');
const VP = require('../js/engine.js');
const E = VP.engine, P = VP.P;
let fail = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { fail++; console.log('FOUT:', msg); } };

let rnd = 7; const r = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(r() * a.length)];
const stats = { days: 0, kcOk: 0, pOk: 0, fib: 0, fatOk: 0, fibHigh: 0, vast: 0, vastDays: 0, vastKc: 0 };
const N = +process.argv[2] || 1500;

for (let t = 0; t < N; t++) {
  const wensen = {}; E.WENSEN.forEach(([k]) => wensen[k] = r() < .2);
  const prof = { kcal: 1300 + Math.round(r() * 1700 / 50) * 50, kg: 55 + Math.round(r() * 45), act: pick(['1.2', '1.4', '1.6', '2.1']),
    struct: { o: r() > .1, l: r() > .1, d: r() > .05, s: Math.floor(r() * 4) }, wensen, fav: [], nooit: [], aanbevolen: [], variatie: pick(['laag', 'normaal', 'hoog', 'vast']), restjes: r() < .4, mee: Math.floor(r() * 3) };
  if (r() < .3) prof.nooit = [pick(VP.products).id, pick(VP.products).id];
  prof.fav = E.autopick(prof);
  if (r() < .5) prof.fav = prof.fav.filter(() => r() < .6);
  /* een deel van de klanten kiest ook 'gewone' producten: patat, frikandel, pizza, hagelslag, chips */
  /* 'Geen favorieten, maak direct een weekmenu' */
  if (r() < .1) prof.fav = [];
  if (r() < .3 && prof.fav.length) prof.fav.push(...['friet', 'frik', 'pizza', 'hagel', 'chips', 'doner', 'wbrood', 'mayo'].filter(id => E.allowed(P[id], prof) && r() < .5));
  const tg = E.targets(prof);
  if (tg.proteinPct > 40) continue; // onrealistisch profiel, UI waarschuwt hiervoor
  const menu = E.buildWeek(prof, t);
  ok(menu.length === 7, 'zeven dagen');
  menu.forEach((day, d) => {
    ok(day.length === E.mealCount(prof), 'aantal maaltijden');
    day.forEach(m => m.items.forEach(it => {
      ok(E.allowed(P[it.id], prof), `verboden product ${it.id} bij ${JSON.stringify(prof.wensen)} nooit=${prof.nooit}`);
      ok(it.g > 0 && Number.isFinite(it.g), 'portie > 0 ' + it.id);
    }));
    const l = day.find(m => m.type === 'Lunch'), din = menu[d - 1] && menu[d - 1].find(m => m.type === 'Diner');
    if (prof.restjes && d > 0 && l && din && !l.locked) {
      ok(l.style === 'rest' && l.items.map(i => i.id).join() === din.items.map(i => i.id).join(), 'restje = diner van gisteren');
    }
    const s = E.dayStatus(day, prof);
    stats.days++; if (!s.kcOff) stats.kcOk++; if (!s.pLow) stats.pOk++; stats.fib += s.x.f;
    if (Math.abs(s.x.v - tg.fat) <= tg.fat * .2) stats.fatOk++; if (s.fibHigh) stats.fibHigh++;
  });
  // variatie 'vast': elke dag dezelfde maaltijden (zelfde producten en porties), behalve diner en restjeslunch
  const same = (a, b) => JSON.stringify(a.items.map(i => [i.id, i.g])) === JSON.stringify(b.items.map(i => [i.id, i.g]));
  const vastOk = mn => mn.every((day, d) => day.every((m, i) => m.type === 'Diner' || m.style === 'rest' || mn[0][i].style === 'rest' || m.locked || mn[0][i].locked || same(m, mn[0][i])));
  if (prof.variatie === 'vast') { stats.vast++; ok(vastOk(menu), 'vast: zelfde maaltijden behalve diner'); }
  // boodschappen: totaal grammen = som van het menu (+ mee-eters bij diner)
  const sum = menu.flat().reduce((a, m) => a + m.items.reduce((b, i) => b + i.g * (m.type === 'Diner' ? 1 + prof.mee : 1), 0), 0);
  const shop = E.shopping(menu, prof);
  ok(Math.abs(shop.reduce((a, x) => a + x.g, 0) - sum) < 1, 'boodschappen tellen op');
  ok(shop.every(x => x.packs * x.x.pk >= x.g * 0.95), 'genoeg verpakkingen');
  // recepten
  menu.flat().forEach(m => { const rc = E.recipe(m, menu); ok(rc.title && !/undefined/.test(rc.title + rc.steps.join()), 'recept ' + rc.title); });
  // vastzetten blijft staan bij nieuw menu
  menu[2][0].locked = true; const keep = JSON.stringify(menu[2][0].items);
  const again = E.buildWeek(prof, t + 99, menu);
  ok(JSON.stringify(again[2][0].items) === keep, 'vastgezette maaltijd blijft');
  // swap en herstel
  const m0 = again[3][again[3].length - 1], it0 = m0.items[0];
  const alt = VP.products.find(x => x.c === P[it0.id].c && x.id !== it0.id && E.allowed(x, prof));
  if (alt) { E.swapItem(again, 3, again[3].length - 1, 0, alt.id, 'k', prof); E.fixDay(again, 3, prof); ok(again[3][again[3].length - 1].items[0].id === alt.id, 'swap blijft na herstel'); }
  // vast: een swap in een niet-diner geldt voor de hele week (behalve vastgezette maaltijden)
  if (prof.variatie === 'vast') {
    const mi = again[1].findIndex(m => m.type !== 'Diner' && m.style !== 'rest');
    if (mi >= 0) {
      const y = VP.products.find(x => x.c === P[again[1][mi].items[0].id].c && x.id !== again[1][mi].items[0].id && E.allowed(x, prof));
      if (y) { E.swapItem(again, 1, mi, 0, y.id, 'k', prof); ok(again.every(day => day[mi].locked || day[mi].style === 'rest' || day[mi].items[0].id === y.id), 'vast: swap geldt voor elke dag'); }
      ok(vastOk(again), 'vast na swap');
      const after = again.map(day => E.dayStatus(day, prof));
      after.forEach(s => { stats.vastDays++; if (!s.kcOff) stats.vastKc++; });
    }
  }
}
const pct = x => Math.round(x / stats.days * 100) + '%';
console.log(`${n} controles, ${fail} fout`);
console.log(`dagen binnen 5% van caloriedoel: ${pct(stats.kcOk)} · eiwit ≥ 90% van doel: ${pct(stats.pOk)} · gemiddeld ${Math.round(stats.fib / stats.days)} g vezels per dag`);
console.log(`vet binnen 20% van doel: ${pct(stats.fatOk)} · dagen boven vezelgrens: ${pct(stats.fibHigh)}`);
console.log(`variatie 'vast': ${stats.vast} weken · na een swap ${Math.round(stats.vastKc / (stats.vastDays || 1) * 100)}% van de dagen binnen 5% van het caloriedoel`);

/* ---------- NEVO: alleen in het menu als favoriet, en menu's met NEVO-favorieten blijven kloppen ---------- */
{
  const nv = VP.products.filter(x => x.nv && x.r);
  let nvOk = 0, nvDays = 0, nvUsed = 0, leak = 0;
  for (let t = 0; t < 400; t++) {
    const prof = { kcal: 1400 + (t % 20) * 75, kg: 60 + (t % 9) * 5, act: ['1.2', '1.4', '1.6', '2.1'][t % 4], struct: { o: true, l: true, d: true, s: t % 3 },
      wensen: t % 5 === 0 ? { veg: true } : t % 7 === 0 ? { lf: true, gf: true } : {}, nooit: [], aanbevolen: [], variatie: ['normaal', 'laag', 'hoog', 'vast'][t % 4], restjes: t % 6 === 0, mee: 0 };
    if (E.targets(prof).proteinPct > 40) continue;
    const picks = []; for (let i = 0; i < 6; i++) picks.push(nv[(t * 37 + i * 101) % nv.length].id);
    prof.fav = [...E.autopick(prof).slice(0, 8), ...picks].filter(id => E.allowed(P[id], prof));
    const menu = E.buildWeek(prof, t);
    menu.flat().forEach(m => m.items.forEach(i => {
      ok(E.allowed(P[i.id], prof), 'NEVO: product past bij voedingswensen');
      if (P[i.id].nv) { nvUsed++; if (!prof.fav.includes(i.id)) leak++; }
      ok(i.g > 0 && isFinite(i.g), 'NEVO: portie > 0');
    }));
    menu.forEach(day => { const s = E.dayStatus(day, prof); nvDays++; if (!s.kcOff) nvOk++; });
    /* zonder favorieten mag er geen NEVO-product in het menu komen */
    const bare = E.buildWeek({ ...prof, fav: [] }, t);
    bare.flat().forEach(m => m.items.forEach(i => { if (P[i.id].nv) leak++; }));
  }
  ok(leak === 0, 'NEVO alleen als favoriet');
  console.log(`${n} controles na NEVO-test, ${fail} fout`);
  console.log(`NEVO-favorieten: ${nvUsed} keer gebruikt, ${leak} ongewenst · dagen binnen 5% kcal: ${Math.round(nvOk / nvDays * 100)}%`);
}

/* ---------- hoeveelheid zelf instellen (setAmount) ---------- */
{
  let adj = 0, kept = 0, near = 0, days = 0;
  for (let t = 0; t < 300; t++) {
    const prof = { kcal: 1500 + (t % 9) * 150, kg: 60 + t % 40, act: ['1.2', '1.6', '2.1'][t % 3], struct: { o: true, l: true, d: true, s: t % 4 },
      wensen: {}, nooit: [], aanbevolen: [], variatie: ['normaal', 'vast', 'laag'][t % 3], restjes: t % 2 === 0, mee: 0 };
    prof.fav = E.autopick(prof);
    const menu = E.buildWeek(prof, t);
    const d = t % 7, mi = t % menu[d].length, ii = t % menu[d][mi].items.length, it = menu[d][mi].items[ii];
    const x = P[it.id], step = E.amountStep(x, it.g), want = it.g + step * (t % 2 ? 1 : -1) * (1 + t % 3);
    const got = E.setAmount(menu, d, mi, ii, want, prof);
    adj++;
    const now = menu[d][mi].items[ii];
    ok(now.id === it.id && now.fix === true, 'setAmount: zelfde product en vastgezet');
    ok(now.g === got && got >= step && (!x.u || got % x.u === 0), 'setAmount: hele stuks en minimaal één stap');
    if (now.g === got) kept++;
    /* andere dagen en maaltijden: nog steeds alleen toegestane producten en positieve porties */
    menu.flat().forEach(m => m.items.forEach(i => ok(i.g > 0 && Number.isFinite(i.g), 'setAmount: porties positief')));
    /* de dag stuurt bij: binnen 8% van het doel als de wijziging klein is (de maaltijd past in de dag) */
    const s = E.dayStatus(menu[d], prof); days++;
    if (Math.abs(s.dk) <= E.targets(prof).kc * .08) near++;
    /* nog een keer opnieuw rekenen laat de vaste hoeveelheid staan */
    E.fixDay(menu, d, prof);
    ok(menu[d][mi].items[ii].g === got, 'fixDay houdt zelf ingestelde hoeveelheid');
  }
  console.log(`hoeveelheid zelf instellen: ${adj} keer · vast gebleven ${kept} · dag binnen 8% van doel: ${Math.round(near / days * 100)}%`);
}

/* ---------- bekende allergie- en wensvlaggen (regressie) ---------- */
{
  const must = [[/^Slavink/, 'X'], [/^Knakworst(?!.*runder)/, 'X'], [/^Magere rookworst/, 'X'], [/^Gelatine$/, 'X'], [/^Sat[eé]saus/, 'N'], [/^Sat[eé]saus/, 'P'],
    [/^Sojasaus/, 'G'], [/^Sojasaus/, 'Y'], [/^Schuddebuikjes/, 'G'], [/^Lactosevrije kwark/, 'Z'], [/^Garnalen/, 'K'], [/^Garnalen/, 'F'],
    [/^Eieren$/, 'E'], [/^Kippenei/, 'E'], [/^Mayonaise/, 'E'], [/^Pindakaas/, 'P'], [/^Tofu/, 'Y'], [/^Erwtensoep/, 'G'], [/^Kipfilet$/, 'V']];
  const never = [[/^Kalfsfricandeau/, 'X'], [/^Waterijs/, 'M'], [/^Knackebrod glutenvrij/, 'F'], [/^Varkensoester/, 'K'], [/^Sojadrink/, 'Z']];
  for (const [re, f] of must) { const l = VP.products.filter(x => re.test(x.n)); ok(l.length > 0, 'vlagtest: product bestaat ' + re); l.forEach(x => ok(x.fl.includes(f), `vlag ${f} ontbreekt bij ${x.n}`)); }
  for (const [re, f] of never) VP.products.filter(x => re.test(x.n)).forEach(x => ok(!x.fl.includes(f), `vlag ${f} onterecht bij ${x.n}`));
  /* lactose (M) zonder melkeiwit (Z) mag niet bestaan */
  VP.products.forEach(x => ok(!x.fl.includes('M') || x.fl.includes('Z'), 'M zonder Z bij ' + x.n));
  console.log('vlagtest klaar');
}
/* bewaarde maaltijden blijven staan als het aantal tussendoortjes of maaltijden verandert */
{
  let kept = 0, tot = 0;
  for (let t = 0; t < 200; t++) {
    const p = { kcal: 1500 + (t % 10) * 100, kg: 80, act: '1.4', struct: { o: true, l: true, d: true, s: t % 4 }, wensen: {}, fav: [], nooit: [], aanbevolen: [], variatie: 'normaal', restjes: false, mee: 0 };
    const m = E.buildWeek(p, t), d = t % 7, di = m[d].findIndex(x => x.type === 'Diner'); m[d][di].locked = true;
    const items = JSON.stringify(m[d][di].items);
    p.struct.s = (t + 1 + (t % 3)) % 4; p.struct.o = t % 5 !== 0;
    const m2 = E.buildWeek(p, t + 1, m), nd = m2[d].find(x => x.type === 'Diner');
    tot++; if (nd.locked && JSON.stringify(nd.items) === items) kept++;
  }
  ok(kept === tot, `bewaard diner kwijt na structuurwijziging (${kept}/${tot})`);
  /* vlaggen: rijst is niet bewerkt, bloemkool is glutenvrij */
  ['Witte rijst rauw', 'Zilvervliesrijst rauw', 'Bloemkool rauw', 'Bloemkool gekookt'].forEach(n => {
    const x = VP.products.find(y => y.n === n); ok(x && !x.fl.includes('B') && !x.fl.includes('G'), 'vlag fout bij ' + n);
  });
  console.log(`bewaarde maaltijd bij structuurwijziging: ${kept}/${tot}`);
}
process.exit(fail ? 1 : 0);

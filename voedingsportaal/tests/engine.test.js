/* Draai met: node tests/engine.test.js */
require('../js/products.js');
const VP = require('../js/engine.js');
const E = VP.engine, P = VP.P;
let fail = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { fail++; console.log('FOUT:', msg); } };

let rnd = 7; const r = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(r() * a.length)];
const stats = { days: 0, kcOk: 0, pOk: 0, fib: 0, fatOk: 0, fibHigh: 0 };
const N = +process.argv[2] || 1500;

for (let t = 0; t < N; t++) {
  const wensen = {}; E.WENSEN.forEach(([k]) => wensen[k] = r() < .2);
  const prof = { kcal: 1300 + Math.round(r() * 1700 / 50) * 50, kg: 55 + Math.round(r() * 45), act: pick(['1.2', '1.4', '1.6', '2.1']),
    struct: { o: r() > .1, l: r() > .1, d: r() > .05, s: Math.floor(r() * 4) }, wensen, fav: [], nooit: [], aanbevolen: [], variatie: pick(['laag', 'normaal', 'hoog']), restjes: r() < .4, mee: Math.floor(r() * 3) };
  if (r() < .3) prof.nooit = [pick(VP.products).id, pick(VP.products).id];
  prof.fav = E.autopick(prof);
  if (r() < .5) prof.fav = prof.fav.filter(() => r() < .6);
  /* een deel van de klanten kiest ook 'gewone' producten: patat, frikandel, pizza, hagelslag, chips */
  if (r() < .3) prof.fav.push(...['friet', 'frik', 'pizza', 'hagel', 'chips', 'doner', 'wbrood', 'mayo'].filter(id => E.allowed(P[id], prof) && r() < .5));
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
}
const pct = x => Math.round(x / stats.days * 100) + '%';
console.log(`${n} controles, ${fail} fout`);
console.log(`dagen binnen 5% van caloriedoel: ${pct(stats.kcOk)} · eiwit ≥ 90% van doel: ${pct(stats.pOk)} · gemiddeld ${Math.round(stats.fib / stats.days)} g vezels per dag`);
console.log(`vet binnen 20% van doel: ${pct(stats.fatOk)} · dagen boven vezelgrens: ${pct(stats.fibHigh)}`);
process.exit(fail ? 1 : 0);

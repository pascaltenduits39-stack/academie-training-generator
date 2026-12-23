/* Portie-audit: elk product één keer als favoriet, en kijken welke hoeveelheden het menu kiest.
   Gebruik: node tests/porties.audit.js  (toont producten waarvan de portie onrealistisch groot of klein is) */
require('../js/products.js');
require('../js/nevo.js');
const VP = require('../js/engine.js'); const E = VP.engine, P = VP.P;
const rows = [];
const kinds = [{ kcal: 1500, kg: 65, act: '1.4' }, { kcal: 2400, kg: 85, act: '2.1' }];
for (const x of VP.products.filter(y => y.r)) {
  let max = 0, min = 1e9, seen = 0;
  for (const k of kinds) {
    const prof = { ...k, struct: { o: true, l: true, d: true, s: 2 }, wensen: {}, nooit: [], aanbevolen: [], variatie: 'normaal', restjes: false, mee: 0 };
    prof.fav = [x.id, ...E.autopick(prof).filter(id => P[id].c !== x.c).slice(0, 10)];
    for (let salt = 0; salt < 3; salt++) E.buildWeek(prof, salt).flat().forEach(m => m.items.forEach(i => { if (i.id === x.id) { seen++; max = Math.max(max, i.g); min = Math.min(min, i.g); } }));
  }
  if (!seen) continue;
  const por = E.portion(x);
  rows.push({ x, por, max, min, ratio: max / por.g, kcMax: Math.round(max * x.kc / 100) });
}
const big = rows.filter(r => r.ratio > (r.x.c === 'g' || r.x.c === 'p' || r.x.c === 'k' && !E.hardCap(r.x) ? 3.2 : 2.05)).sort((a, b) => b.ratio - a.ratio);
console.log(`${rows.length} producten in een menu gezien · ${big.length} met een grote portie`);
big.slice(0, +process.argv[2] || 40).forEach(r => console.log(`${r.ratio.toFixed(1)}×  ${r.x.n.slice(0, 48).padEnd(48)} max ${r.max} g (${r.kcMax} kcal) · portie ${r.por.t} ${r.por.g} g · cat ${r.x.c}/${r.x.r}${r.x.nv ? ' NEVO' : ''}`));
module.exports = { rows, big };

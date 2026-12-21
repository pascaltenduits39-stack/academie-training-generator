/* Voedingsportaal – menu-engine
 *
 * Pure functies zonder DOM: dezelfde code draait in de browser en in node (tests),
 * en kan later ongewijzigd naar een server.
 *
 * Profiel (klant):
 *  { kcal, kg, act, meals, wensen:{veg,lf,gf,nf,nopork,nofish}, fav:[], nooit:[],
 *    aanbevolen:[] (van de coach), variatie:'laag'|'normaal'|'hoog', restjes:bool, mee:number }
 *
 * Menu: 7 dagen × maaltijden. Maaltijd:
 *  { type, style:'bowl'|'brood'|'warm'|'diner'|'snack'|'rest', share, locked, items:[{id,g,r}] }
 *  r = 'P' eiwitbron die op het doel wordt geschaald, 'K' koolhydraatbron die meeschaalt, '' vaste portie
 */
(function (root) {
  const VP = root.VP;
  const P = VP.P;
  const ALL = VP.products;

  const DAYS = ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag', 'Zondag'];
  const SHARES = {
    3: [['Ontbijt', .3], ['Lunch', .3], ['Diner', .4]],
    4: [['Ontbijt', .25], ['Lunch', .3], ['Tussendoor', .1], ['Diner', .35]],
    5: [['Ontbijt', .22], ['Tussendoor', .09], ['Lunch', .27], ['Tussendoor', .09], ['Diner', .33]]
  };
  const ACT = { '1.2': 'Niet sportief', '1.4': 'Licht actief', '1.6': 'Sport regelmatig', '2.1': 'Krachtsport' };
  const WENSEN = [['veg', 'Vegetarisch', 'V'], ['lf', 'Lactosevrij', 'M'], ['gf', 'Glutenvrij', 'G'],
    ['nf', 'Notenvrij', 'N'], ['nopork', 'Geen varkensvlees', 'X'], ['nofish', 'Geen vis', 'F']];
  const FIBER_GOAL = 30; // Gezondheidsraad: 30–40 g per dag voor volwassenen

  /* ---------- doelen en filters ---------- */
  function targets(prof) {
    const kc = +prof.kcal || 1800;
    const pr = Math.round((+prof.kg || 80) * (+prof.act || 1.6));
    const fat = Math.round(kc * .3 / 9);
    const carb = Math.max(0, Math.round((kc - pr * 4 - fat * 9) / 4));
    return { kc, pr, fat, carb, fib: FIBER_GOAL, proteinPct: Math.round(pr * 4 / kc * 100) };
  }
  function allowed(x, prof) {
    const w = prof.wensen || {};
    for (const [k, , flag] of WENSEN) if (w[k] && x.fl.includes(flag)) return false;
    return !(prof.nooit || []).includes(x.id);
  }
  /* hoger = beter: eiwit en vezels per 100 kcal, onbewerkt krijgt voorrang */
  function score(x) {
    const pk = x.p / x.kc * 100, fk = x.f / x.kc * 100;
    const base = x.c === 'p' ? pk * 3 + fk : x.c === 'k' ? fk * 3 + pk : x.c === 'v' ? fk * 2 + pk : fk * 2 + pk;
    return base - (x.fl.includes('B') ? 4 : 0);
  }
  const preferred = (x, prof) => (prof.fav || []).includes(x.id) || (prof.aanbevolen || []).includes(x.id);
  const pool = (prof, c, role) => ALL.filter(x => x.c === c && x.r.includes(role) && allowed(x, prof));

  function choose(prof, c, role, seed, used) {
    const all = pool(prof, c, role);
    if (!all.length) return null;
    const pref = all.filter(x => preferred(x, prof));
    const src = pref.length ? pref : c === 'x' ? [] : all.sort((a, b) => score(b) - score(a)).slice(0, 5);
    if (!src.length) return null;
    const fresh = src.filter(x => !used.has(x.id));
    const cand = fresh.length ? fresh : src;
    return cand[Math.abs(seed) % cand.length].id;
  }

  /* ---------- porties ---------- */
  const minG = x => x.u ? x.u : 30;
  function maxG(x, mkc) {
    if (x.u) return Math.max(x.u, x.mx || x.u * 4);
    const cap = x.kc > 200 ? mkc * .55 / (x.kc / 100) : x.c === 'p' ? Math.max(x.mx || 300, mkc * .6 / (x.kc / 100)) : 400;
    if (x.mx && x.kc > 200 && x.c === 'p') return Math.min(x.mx * 1.5, cap);
    if (x.mx) return Math.max(minG(x), Math.min(cap, x.mx * 1.6));
    return Math.max(minG(x), Math.min(cap, x.c === 'p' ? 500 : cap));
  }
  function round(x, g) {
    if (x.u) return Math.max(1, Math.round(g / x.u)) * x.u;
    return g >= 100 ? Math.round(g / 10) * 10 : Math.max(5, Math.round(g / 5) * 5);
  }
  function fixedG(x, role, two) {
    if (x.c === 'g') return role === 'b' ? 80 : role === 'l' ? 150 : role === 's' ? 100 : two ? 120 : 200;
    if (x.c === 'f') return x.u || 125;
    return x.dp || 15;
  }
  function totals(items) {
    const t = { kc: 0, p: 0, k: 0, v: 0, f: 0 };
    items.forEach(it => { const x = P[it.id]; const m = it.g / 100; t.kc += x.kc * m; t.p += x.p * m; t.k += x.k * m; t.v += x.v * m; t.f += x.f * m; });
    return t;
  }

  /* Los de porties op: eiwitbron (P) en koolhydraatbron (K) zo dat de maaltijd
     tegelijk op calorie- en eiwitdoel uitkomt (2×2 stelsel), binnen realistische grenzen. */
  function solve(meal, T, Pt) {
    const fixed = meal.items.filter(i => !i.r);
    const Pi = meal.items.find(i => i.r === 'P'), Ki = meal.items.find(i => i.r === 'K');
    fixed.forEach(i => { const x = P[i.id]; if (x.c === 'v') i.g = x.dp || 15; });
    const F = totals(fixed);
    const clamp = (x, g) => Math.min(maxG(x, T), Math.max(minG(x), g));
    if (Pi && Ki) {
      const a = P[Pi.id], b = P[Ki.id];
      const a1 = a.p / 100, b1 = b.p / 100, c1 = Pt - F.p, a2 = a.kc / 100, b2 = b.kc / 100, c2 = T - F.kc;
      const det = a1 * b2 - b1 * a2;
      let gp = det ? (c1 * b2 - b1 * c2) / det : NaN, gk = det ? (a1 * c2 - c1 * a2) / det : NaN;
      if (!(gp >= minG(a) && gp <= maxG(a, T) && gk >= minG(b) && gk <= maxG(b, T))) {
        gp = clamp(a, (c1 - b1 * minG(b)) / (a1 || 1));
        gk = clamp(b, (c2 - a2 * gp) / b2);
      }
      Pi.g = round(a, gp); Ki.g = round(b, gk);
    } else if (Pi) { const a = P[Pi.id]; Pi.g = round(a, clamp(a, (T - F.kc) / (a.kc / 100))); }
    else if (Ki) { const b = P[Ki.id]; Ki.g = round(b, clamp(b, (T - F.kc) / (b.kc / 100))); }
    /* restverschil opvangen met de vetbron: tussen de helft en drie keer de standaardportie */
    const fat = fixed.find(i => P[i.id].c === 'v');
    const diff = T - totals(meal.items).kc;
    if (fat && Math.abs(diff) > T * .03) {
      const x = P[fat.id], d = x.dp || 15;
      fat.g = round(x, Math.min(d * 3, Math.max(d * .5, fat.g + diff / (x.kc / 100))));
    }
  }
  /* verdeel wat een maaltijd niet haalt over de andere (niet vastgezette) maaltijden van die dag */
  function balance(day, prof) {
    const t = targets(prof);
    const free = day.filter(m => !m.locked);
    if (!free.length) return;
    const freeShare = free.reduce((a, m) => a + m.share, 0);
    free.forEach(m => solve(m, t.kc * m.share, t.pr * m.share));
    for (let pass = 0; pass < 4; pass++) {
      const all = totals(day.flatMap(m => m.items)), rk = t.kc - all.kc, rp = t.pr - all.p;
      if (Math.abs(rk) < t.kc * .02 && rp < t.pr * .04) break;
      free.forEach(m => { const mt = totals(m.items), w = m.share / freeShare; solve(m, mt.kc + rk * w, mt.p + Math.max(0, rp) * w); });
    }
  }

  /* ---------- maaltijden samenstellen ---------- */
  function seedFor(prof, type, d, i, salt) {
    const v = prof.variatie || 'normaal';
    if (v === 'laag') return (type === 'Diner' ? d % 3 : 0) + salt;
    if (v === 'hoog') return d * 5 + i * 3 + salt;
    return d + i + salt;
  }
  const hasPref = (prof, c, role) => pool(prof, c, role).some(x => preferred(x, prof));

  function pickStyle(prof, type, d, salt) {
    const alt = ((prof.variatie === 'laag' ? 0 : d) + salt) % 2 === 0;
    if (type === 'Ontbijt') {
      const bowl = hasPref(prof, 'k', 'o') || hasPref(prof, 'p', 'o'), bread = hasPref(prof, 'k', 'b');
      if (bowl && bread) return alt ? 'bowl' : 'brood';
      if (bread) return 'brood';
      return pool(prof, 'k', 'o').length ? 'bowl' : 'brood';
    }
    if (type === 'Lunch') {
      if (prof.restjes && d > 0) return 'rest';
      const bread = pool(prof, 'k', 'b').length, warm = pool(prof, 'p', 'l').length && pool(prof, 'k', 'l').length;
      if (bread && warm) return alt ? 'brood' : 'warm';
      return bread ? 'brood' : 'warm';
    }
    if (type === 'Diner') return 'diner';
    return alt ? 'snackP' : 'snackV';
  }

  function buildMeal(prof, type, share, d, i, salt, used) {
    const m = { type, share, locked: false, items: [], style: pickStyle(prof, type, d, salt) };
    const s = seedFor(prof, type, d, i, salt);
    const add = (c, role, r, seed, two) => {
      const id = choose(prof, c, role, seed, used);
      if (!id || m.items.some(x => x.id === id)) return null;
      m.items.push({ id, r, g: r ? 0 : fixedG(P[id], role, two) });
      if (c === 'p') used.add(id);
      return id;
    };
    switch (m.style) {
      case 'bowl': add('p', 'o', 'P', s); add('k', 'o', 'K', s * 2 + 1); add('f', 'o', '', s + 2); add('v', 'o', '', s + 3); break;
      case 'brood': add('k', 'b', 'K', s * 2 + 1); add('p', 'b', 'P', s); add('g', 'b', '', s + 2);
        if (hasPref(prof, 'v', 'b')) add('v', 'b', '', s + 3); break;
      case 'warm': add('p', 'l', 'P', s); add('k', 'l', 'K', s * 2 + 1); add('g', 'l', '', s + 2); add('v', 'l', '', s + 3); break;
      case 'diner': {
        add('p', 'd', 'P', s); add('k', 'd', 'K', s * 2 + 1);
        const two = pool(prof, 'g', 'd').filter(x => preferred(x, prof)).length >= 3;
        add('g', 'd', '', s + 2, two); if (two) add('g', 'd', '', s + 5, true);
        add('v', 'd', '', s + 3); add('x', 'd', '', s + 4); break;
      }
      case 'snackP': add('p', 's', 'P', s); add('f', 's', '', s + 1); break;
      case 'snackV': add('f', 's', '', s + 1); add('v', 's', '', s + 3); break;
      case 'rest': break; // gevuld door syncLeftovers
    }
    /* snack zonder eiwitbron? dan wordt het fruit of de noot de schaalbare component */
    if (!m.items.some(x => x.r) && m.items.length) m.items[0].r = 'K';
    return m;
  }

  function syncLeftovers(menu, prof) {
    menu.forEach((day, d) => {
      if (d === 0) return;
      const lunch = day.find(m => m.style === 'rest');
      const dinner = menu[d - 1].find(m => m.type === 'Diner');
      if (!lunch || lunch.locked || !dinner) return;
      lunch.items = dinner.items.map(it => ({ ...it }));
      lunch.from = d - 1;
      balance(day, prof);
    });
  }

  function buildWeek(prof, salt = 0, prev = null) {
    const sh = SHARES[prof.meals] || SHARES[4];
    const menu = DAYS.map((_, d) => {
      const used = new Set();
      const day = sh.map(([type, share], i) => {
        const old = prev && prev[d] && prev[d][i];
        if (old && old.locked && old.type === type) { old.items.forEach(it => P[it.id].c === 'p' && used.add(it.id)); return old; }
        return buildMeal(prof, type, share, d, i, salt, used);
      });
      balance(day, prof);
      return day;
    });
    syncLeftovers(menu, prof);
    return menu;
  }

  function regenerateMeal(menu, d, mi, prof, salt) {
    const day = menu[d], old = day[mi];
    const used = new Set(day.filter((_, i) => i !== mi).flatMap(m => m.items.map(i => i.id)));
    let m = buildMeal(prof, old.type, old.share, d, mi, salt, used);
    if (m.style === 'rest') m = buildMeal({ ...prof, restjes: false }, old.type, old.share, d, mi, salt, used);
    day[mi] = m;
    balance(day, prof);
    syncLeftovers(menu, prof);
  }

  function regenerateDay(menu, d, prof, salt) {
    menu[d].forEach((m, mi) => { if (!m.locked) regenerateMeal(menu, d, mi, prof, salt + mi); });
  }

  function swapItem(menu, d, mi, ii, newId, mode, prof) {
    const it = menu[d][mi].items[ii], x = P[it.id], y = P[newId];
    const g = mode === 'g' ? it.g : x.kc * it.g / 100 / y.kc * 100;
    it.g = round(y, g);
    it.id = newId;
    if ((it.r === 'P' && y.c !== 'p') || (it.r === 'K' && y.c !== 'k')) it.r = '';
    if (menu[d][mi].style === 'rest') menu[d][mi].style = 'warm';
    syncLeftovers(menu, prof);
  }

  /* porties van één dag opnieuw op het doel zetten (na swappen) */
  function fixDay(menu, d, prof) {
    menu[d].forEach(m => {
      if (m.locked) return;
      if (!m.items.some(x => x.r === 'P')) { const c = m.items.find(x => !x.r && P[x.id].c === 'p'); if (c) c.r = 'P'; }
      if (!m.items.some(x => x.r === 'K')) { const c = m.items.find(x => !x.r && P[x.id].c === 'k'); if (c) c.r = 'K'; }
    });
    balance(menu[d], prof);
    syncLeftovers(menu, prof);
  }

  function dayStatus(day, prof) {
    const t = targets(prof), x = totals(day.flatMap(m => m.items)), dk = x.kc - t.kc;
    return { x, dk, kcOff: Math.abs(dk) > t.kc * .05, pLow: x.p < t.pr * .9 };
  }

  /* ---------- boodschappen ---------- */
  function shopping(menu, prof) {
    const need = {};
    const extra = Math.max(0, +prof.mee || 0);
    menu.flat().forEach(m => {
      const mult = m.type === 'Diner' ? 1 + extra : 1;
      m.items.forEach(it => { need[it.id] = (need[it.id] || 0) + it.g * mult; });
    });
    return Object.entries(need).map(([id, g]) => {
      const x = P[id];
      return { id, x, g, packs: Math.max(1, Math.ceil(g / x.pk - 0.05)) };
    }).sort((a, b) => (VP.AISLES.indexOf(a.x.a) - VP.AISLES.indexOf(b.x.a)) || a.x.n.localeCompare(b.x.n));
  }

  /* ---------- receptnaam en bereiding ---------- */
  const low = x => x.n.replace(/\s*\(.*\)/, '').toLowerCase();
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const join = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' en ' + a[a.length - 1] : a[0] || '';
  function prepStep(x, oil) {
    const [m, t] = (x.prep || 'rauw').split(':'), n = low(x);
    switch (m) {
      case 'pan': return `Bak de ${n} in ca. ${t} minuten gaar in een koekenpan${oil ? ' met de olijfolie' : ''}.`;
      case 'oven': return `Leg de ${n} in een ovenschaal en bak ca. ${t} minuten op 200 °C.`;
      case 'kook': return `Kook de ${n} in ca. ${t} minuten gaar.`;
      case 'stoom': return `Stoom of kook de ${n} ca. ${t} minuten beetgaar.`;
      case 'wok': return `Roerbak de ${n} ca. ${t} minuten${oil ? ' in de olijfolie' : ''}.`;
      case 'blik': return `Spoel de ${n} af en laat uitlekken.`;
      case 'rauw': return x.c === 'g' ? `Was en snijd de ${n}.` : x.c === 'f' ? `Snijd de ${n} in stukjes.` : `Schep de ${n} in een kom.`;
      default: return '';
    }
  }
  function recipe(meal, menu) {
    const items = meal.items.map(i => P[i.id]);
    const by = c => items.filter(x => x.c === c);
    const [p] = by('p'), [k] = by('k'), g = by('g'), [f] = by('f'), v = by('v'), x = by('x');
    const oil = v.find(o => o.id === 'olie');
    if (meal.style === 'rest' && meal.from != null && menu) {
      const src = menu[meal.from].find(m => m.type === 'Diner');
      return { title: 'Restje: ' + recipe(src, menu).title, steps: [`Kook dit gerecht op ${DAYS[meal.from].toLowerCase()} dubbel. Warm het restje op of eet het koud.`] };
    }
    if (meal.style === 'snackP' || meal.style === 'snackV' || meal.type === 'Tussendoor') {
      return { title: cap(join(items.map(low))), steps: [] };
    }
    if (meal.style === 'bowl') {
      const title = `Bowl met ${join([p, k, f].filter(Boolean).map(low))}`;
      const st = [];
      const oats = k && /hav|spelt/.test(k.id);
      if (p && /whey|erwtp/.test(p.id)) st.push(`Kook de ${k ? low(k) : 'havermout'} 3 minuten in water en roer het ${low(p)} erdoor.`);
      else {
        if (p) st.push(`Schep de ${low(p)} in een kom.`);
        if (k) st.push(`Roer de ${low(k)} erdoor.${oats ? ' Liever warm? Kook de havermout eerst 3 minuten in water.' : ''}`);
      }
      const top = [f, ...v].filter(Boolean).map(low);
      if (top.length) st.push(`Top af met ${join(top)}.`);
      return { title, steps: st };
    }
    if (meal.style === 'brood') {
      const title = `${k ? k.n.replace(/\s*\(.*\)/, '') : 'Brood'} met ${join([p, ...g, ...v].filter(Boolean).map(low))}`;
      const st = [];
      if (p && /^pan/.test(p.prep)) st.push(prepStep(p, false));
      if (p && p.prep === 'blik') st.push(prepStep(p));
      if (g.length) st.push(`Was en snijd de ${join(g.map(low))}.`);
      st.push(`Beleg de ${k ? low(k) : 'boterham'} met ${join([p, ...g, ...v].filter(Boolean).map(i => 'de ' + low(i)))}.`);
      return { title, steps: st };
    }
    /* warme lunch of diner */
    const raw = g.length && g.every(y => y.prep === 'rauw');
    const title = raw && meal.style === 'warm'
      ? `Salade met ${join([p, k].filter(Boolean).map(low))}`
      : `${p ? p.n.replace(/\s*\(.*\)/, '') : cap(low(k || items[0]))} met ${join([k, ...g].filter(Boolean).map(low))}`;
    const st = [];
    if (k && k.prep !== 'koud') st.push(prepStep(k, false));
    if (p) st.push(prepStep(p, !!oil));
    g.forEach(y => st.push(prepStep(y, !!oil && !(p && /^pan|^wok/.test(p.prep)))));
    x.forEach(y => st.push(`Voeg de ${low(y)} toe en laat even meewarmen.`));
    v.filter(o => o.id !== 'olie').forEach(o => st.push(`Maak af met de ${low(o)}.`));
    if (oil && !(p && /^pan|^wok/.test(p.prep)) && !g.some(y => /^wok/.test(y.prep))) st.push('Besprenkel met de olijfolie.');
    st.push('Breng op smaak met peper en kruiden naar keuze.');
    return { title, steps: st.filter(Boolean) };
  }

  /* ---------- hulp bij favorieten ---------- */
  function coverage(prof) {
    const miss = [];
    if (!hasPref(prof, 'p', 'o') && !hasPref(prof, 'p', 'b')) miss.push('een eiwitbron voor het ontbijt');
    if (!hasPref(prof, 'p', 'd')) miss.push('een eiwitbron voor het diner');
    if (!hasPref(prof, 'k', 'd')) miss.push('een koolhydraatbron voor het diner');
    if (!hasPref(prof, 'g', 'd')) miss.push('groente voor het diner');
    return miss;
  }
  function autopick(prof) {
    const top = (c, n) => ALL.filter(x => x.c === c && allowed(x, prof) && !x.fl.includes('B')).sort((a, b) => score(b) - score(a)).slice(0, n).map(x => x.id);
    const w = prof.wensen || {};
    const basics = [w.lf ? 'lvk' : 'kwark', w.gf ? 'gfhav' : 'hav', w.gf ? 'gfbr' : 'vbrood', 'ei', 'rijst', 'aard', 'olie', 'tom', 'brocc', 'ban'];
    const add = [...top('p', 6), ...top('k', 3), ...top('v', 3), ...top('g', 5), ...top('f', 3), ...basics];
    return [...new Set([...(prof.fav || []), ...add])].filter(id => P[id] && allowed(P[id], prof));
  }

  VP.engine = {
    DAYS, SHARES, ACT, WENSEN, FIBER_GOAL,
    targets, allowed, score, totals, solve, balance, round,
    buildWeek, regenerateMeal, regenerateDay, swapItem, fixDay, syncLeftovers,
    dayStatus, shopping, recipe, coverage, autopick
  };
  if (typeof module !== 'undefined') module.exports = VP;
})(typeof globalThis !== 'undefined' ? globalThis : window);

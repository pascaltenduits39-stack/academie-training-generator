/* Voedingsportaal – menu-engine
 *
 * Pure functies zonder DOM: dezelfde code draait in de browser en in node (tests),
 * en kan later ongewijzigd naar een server.
 *
 * Profiel (klant):
 *  { kcal, kg (streefgewicht), act, struct:{o,l,d:bool, s:0–3}, wensen:{veg,lf,gf,nf,nopork,nofish}, fav:[], nooit:[],
 *    aanbevolen:[] (van de coach), variatie:'laag'|'normaal'|'hoog'|'vast' (vast = elke dag hetzelfde, behalve het diner), restjes:bool, mee:number }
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
  const FIBER_MAX = 60;  // daarboven kans op buikklachten bij wie het niet gewend is
  const fiberMax = prof => Math.max(FIBER_MAX, Math.round((+prof.kcal || 1800) / 1000 * 25));

  /* ---------- maaltijdstructuur: hoofdmaaltijden aan/uit en 0–3 tussendoortjes ---------- */
  const BASE_SHARE = { Ontbijt: .25, Lunch: .30, Diner: .35, Tussendoor: .10 };
  function struct(prof) {
    if (prof.struct) return prof.struct;
    const m = +prof.meals || 4; // oude profielen: 3, 4 of 5 eetmomenten
    return { o: true, l: true, d: true, s: Math.max(0, Math.min(3, m - 3)) };
  }
  function structure(prof) {
    const st = struct(prof), s = Math.max(0, Math.min(3, +st.s || 0));
    const list = [];
    if (st.o !== false) list.push('Ontbijt');
    if (s >= 2) list.push('Tussendoor');
    if (st.l !== false) list.push('Lunch');
    if (s >= 1) list.push('Tussendoor');
    if (st.d !== false || list.length === 0) list.push('Diner');
    if (s >= 3) list.push('Tussendoor');
    const sum = list.reduce((a, t) => a + BASE_SHARE[t], 0);
    return list.map(t => [t, BASE_SHARE[t] / sum]);
  }
  const mealCount = prof => structure(prof).length;

  /* ---------- energiebehoefte (TDEE) ----------
     Mifflin-St Jeor (1990) voor de ruststofwisseling (BMR) × PAL-factor voor de dag.
     Bij afvallen een tekort in procenten, nooit onder een veilige ondergrens. */
  const PAL = [
    [1.2, 'Zittend werk, weinig beweging'],
    [1.375, 'Licht actief: 1–3× per week sport of veel wandelen'],
    [1.55, 'Gemiddeld actief: 3–5× per week sport'],
    [1.725, 'Zeer actief: 6–7× per week sport of zwaar werk'],
    [1.9, 'Extreem actief: topsport of zwaar lichamelijk werk + sport']
  ];
  const TEMPO = { rustig: .10, normaal: .20, snel: .25 };
  function tdee(o) {
    const kg = +o.kg, cm = +o.cm, age = +o.age, pal = +o.pal || 1.375;
    if (!(kg > 30 && cm > 120 && age >= 16)) return null;
    const bmr = 10 * kg + 6.25 * cm - 5 * age + (o.sex === 'v' ? -161 : 5);
    const total = bmr * pal;
    const floor = Math.max(o.sex === 'v' ? 1200 : 1500, Math.round(bmr * 0.9 / 50) * 50);
    let goal = total, note = '';
    if (o.doel === 'af') {
      const cut = Math.min(total * (TEMPO[o.tempo] || .2), 1000);
      goal = total - cut;
      if (goal < floor) { goal = floor; note = 'Afgerond naar de veilige ondergrens; overleg een lager doel altijd met je coach.'; }
    } else if (o.doel === 'aan') goal = total * 1.1;
    const bmi = kg / Math.pow(cm / 100, 2);
    return { bmr: Math.round(bmr), tdee: Math.round(total), kcal: Math.round(goal / 50) * 50, floor, note,
      bmi: Math.round(bmi * 10) / 10, weekKg: o.doel === 'af' ? Math.round((total - goal) * 7 / 7700 * 100) / 100 : 0 };
  }

  /* ---------- huishoudmaat: wat is 1 normale portie van dit product? ----------
     Stukproducten (u) zijn 1 stuk; de rest volgt uit de naam, daarna uit de categorie.
     Bronnen: gangbare portiegroottes (Voedingscentrum, verpakkingen), afgerond. */
  /* [categorieën, zoekpatroon in de naam, eenheid, gram per eenheid, normale portie in eenheden, rol, afdeling]
     Categorie eerst, zodat "sardines in olie" geen eetlepel olie wordt. Eén eenheid = één maat uit de keuken. */
  const PORTIE = [
    // vetten, smeersels, sauzen en zoet beleg
    ['v', /olie\b|olie /, 'eetlepel', 10], ['v', /roomboter|^boter|margarine|halvarine|braadboter|bak en braad/, 'smeer', 5],
    ['vt', /pindakaas|notenpasta|amandelpasta|pasta noten|tahin|pasta sesam/, 'smeer', 15],
    ['v', /hummus|salade/, 'smeer', 20], ['v', /pitten|zaad|zaden|chia|sesam/, 'eetlepel', 10], ['v', /avocado/, 'avocado', 150, .5],
    ['v', /olijven/, 'handje', 30], ['v', /feta|geitenkaas|kaas/, 'portie', 30], ['vk', /chocolade|candybar/, 'blokje', 6, 4],
    ['v', /noten|pinda|amandel|cashew|walno|hazelno|pecan|pistach|macadamia|studentenhaver|kokos/, 'handje', 25],
    ['x', /oregano|basilicum|tijm|rozemarijn|peterselie|dille|bieslook|koriander|kaneel|kerrie|komijn|nootmuskaat|paprikapoeder|peper|kruiden|specerij|zout\b|bouillonblok|gember gemalen/, 'theelepel', 2],
    ['x', /parmezaan|strooikaas/, 'eetlepel', 5], ['x', /kokosmelk|santen|passata|tomatenblokjes|tomaten gezeefd/, 'portie', 100],
    ['x', /saus|soep/, 'portie', 50],
    ['t', /honing|stroop/, 'theelepel', 10],
    // zuivel en drinken
    ['pk', /kwark|yoghurt|skyr|vla\b|vla |pudding|toetje|kefir|dessert|pap\b|huttenk|cottage/, 'schaaltje', 150],
    ['p', /vloeibaar eiwit|eiwit vloeibaar/, 'schaaltje', 150],
    ['p', /eiwitpoeder|wei eiwit|erwteneiwit|whey/, 'schep', 30], ['p', /mozzarella/, 'bol', 125],
    ['pk', /melk|drink|drank|shake|smoothie|sap\b|sap |limonade|frisdrank|cola|ranja|ice tea/, 'glas', 200],
    // beleg
    ['p', /smeerkaas|roomkaas|spread/, 'smeer', 15, 1, 'b'],
    ['p', /^kaas|kaas |kaas$|edammer|goudse|leerdammer|gouda|brie|camembert/, 'plak', 20, 1, 'b'],
    ['p', /filet americain|leverworst|pate|smeerworst|salade/, 'smeer', 20, 1, 'b'],
    ['p', /gerookte|zalm|makreel|haring|forel|paling|tonijn|sardine|ansjovis/, 'portie', 60, 1, 'b'],
    ['p', /./, 'plak', 15, 1, 'b'],
    // eiwitbronnen
    ['p', /soep/, 'kom', 250],
    ['p', /peulvrucht|bonen|linzen|kikkererwten|kapucijners|erwten/, 'portie', 150],
    ['p', /blik|in olie|in olijfolie|in water|in tomatensaus|gerookte/, 'portie', 80],
    ['p', /tofu|tempeh|seitan|vegetarisch|vegaburger|quorn|falafel|mycoprote|plantaardig/, 'portie', 100],
    ['p', /hamburger|burger|schnitzel|slavink|gehaktbal|speklap|kotelet|karbonade|rookworst|braadworst|worst\b|worst /, 'stuk', 100],
    ['p', /sate|omelet|fondue|witlof met|ovenschotel|stamppot|lasagne|bolognese|chili|curry|goulash|ragout/, 'portie', 250],
    // koolhydraten
    ['k', /./, 'portie', 300, 1, 'ld', 'Kant-en-klaar'],
    ['k', /havermout|vlokken|muesli|granola|cornflakes|cruesli|ontbijtgranen|graanontbijt|krispies|all bran|brinta|frosties|coco pops/, 'portie', 40],
    ['k', /frites|friet|patat|aardappelschijfjes|aardappelpartjes|partjes/, 'portie', 150],
    ['k', /aardappelpuree|puree|stamppot|hutspot/, 'portie', 250], ['k', /aardappel|aardpeer|krieltjes|kriel\b|gnocchi|cassave|yam\b|taro/, 'portie', 200],
    ['k', /mais|pomtajer/, 'portie', 150],
    ['k', /(rijst|pasta|spaghetti|macaroni|penne|couscous|quinoa|bulgur|noedels|mie\b|mihoen|tortellini|ravioli|tagliatelle|fusilli|boekweit|gierst|gerst).*(gekookt|bereid)/, 'portie', 180],
    ['k', /^(rijst|pasta|spaghetti|macaroni|penne|couscous|quinoa|bulgur|noedels|mie|boekweit|gierst|gerst|witte rijst|zilvervlies|basmati|volkoren pasta|volkorenpasta|witte pasta|volkoren noedels|volkoren couscous|linzenpasta|glutenvrije pasta|rijstnoedels)/, 'portie', 75, 1, '', '', ', ongekookt'],
    ['k', /pizza/, 'pizza', 350, .5],
    ['k', /wrap|tortilla op basis/, 'wrap', 60],
    ['k', /chips|popcorn|zoutjes|nibb|wokkels|kroepoek|borrelnoot|japanse mix|tortilla/, 'handje', 25],
    ['k', /snoep|drop|winegum|zuurtjes|spekkie|marshmallow|fruitgom|toffee|pepermunt/, 'handje', 20],
    ['k', /ijs\b|ijs |roomijs|sorbet/, 'bolletje', 50, 2],
    ['k', /bier|pils/, 'glas', 250], ['k', /wijn|champagne|prosecco/, 'glas', 125],
    ['k', /soep/, 'kom', 250],
    ['k', /poffertjes/, 'portie', 100],
    ['k', /bonen|linzen|peulvrucht|kikkererwten/, 'portie', 150],
    ['k', /macaroni met|nasi|bami|lasagne|stamppot|hutspot|chili|maaltijd|sushi|pannenkoek/, 'portie', 300],
    // groente en fruit
    ['g', /soep/, 'kom', 250], ['g', /^sla|slamix|ijsberg|rucola|veldsla|andijvie rauw|spinazie rauw|kropsla/, 'kom', 50],
    ['g', /cherrytoma|snoeptoma|radijs/, 'handje', 100], ['g', /^tomaat|^tomaten|tomaat rauw/, 'tomaat', 100],
    ['g', /^paprika|paprika rauw/, 'paprika', 150], ['g', /komkommer/, 'komkommer', 400, .25], ['g', /knoflook/, 'teentje', 5], ['g', /^ui\b|^ui |rode ui/, 'ui', 80],
    ['f', /rozijnen|krenten|gedroogd|cranberry gedroogd|goji/, 'handje', 25],
    ['f', /aardbei|bessen|frambo|braam|bramen|bosvrucht|rood fruit|kersen|druiven|granaatappel|cranberry/, 'schaaltje', 125],
    ['f', /meloen|ananas|mango|papaja/, 'portie', 150], ['f', /appelmoes|compote|op siroop|op eigen sap/, 'schaaltje', 125]
  ];
  const CAT_PORTIE = { p: ['portie', 120], k: ['portie', 75], v: ['eetlepel', 15], g: ['portie', 150], f: ['portie', 125], x: ['eetlepel', 15], t: ['smeer', 15] };
  /* meervouden; 'smeer' wordt geschreven als "voor 1 snee" (smeersel en beleg voor zoveel boterhammen) */
  const MV = { eetlepel: 'eetlepels', theelepel: 'theelepels', snee: 'sneden', avocado: "avocado's", handje: 'handjes', portie: 'porties', blokje: 'blokjes',
    schaaltje: 'schaaltjes', schep: 'scheppen', bol: 'bollen', glas: 'glazen', glaasje: 'glaasjes', plak: 'plakken', kom: 'kommen', stuk: 'stuks',
    pizza: "pizza's", wrap: 'wraps', bolletje: 'bolletjes', tomaat: 'tomaten', paprika: "paprika's", komkommer: 'komkommers', teentje: 'teentjes', ui: 'uien',
    ei: 'eieren', reep: 'repen', appel: 'appels', peer: 'peren', perzik: 'perziken', kiwi: "kiwi's", pruim: 'pruimen', abrikoos: 'abrikozen', vijg: 'vijgen',
    kaki: "kaki's", dadel: 'dadels', passievrucht: 'passievruchten', mispel: 'mispels', banaan: 'bananen', mandarijn: 'mandarijnen', sinaasappel: 'sinaasappels',
    'soufflé': 'soufflés', croissant: 'croissants', bonbon: 'bonbons', pannenkoek: 'pannenkoeken', 'crêpe': "crêpes", wafel: 'wafels', kroket: 'kroketten', frikandel: 'frikandellen', punt: 'punten',
    cracker: 'crackers', 'knäcke': "knäckes", beschuit: 'beschuiten', rijstwafel: 'rijstwafels', pita: "pita's", broodje: 'broodjes', bakje: 'bakjes',
    zakje: 'zakjes', flesje: 'flesjes', beker: 'bekers', blik: 'blikken', pak: 'pakken', koek: 'koeken', stuk: 'stuks' };
  /* meervoud van een eenheid; onbekend woord: regels voor -je, -el, -er, klinker, anders null */
  function plural(w) {
    if (MV[w]) return MV[w];
    if (/(je|el|er|em|en|ie)$/.test(w)) return w + 's';
    if (/[aiouy]$/.test(w)) return w + "'s";
    return null;
  }
  const FR = { .25: '¼', .5: '½', .75: '¾' };
  /* aantal als keukentaal: ¼, ½, 1, 1½, 2 … */
  const roundQ = n => n < 1 ? Math.round(n * 4) / 4 : Math.round(n * 2) / 2;
  function count(n) {
    const q = roundQ(n), w = Math.floor(q), r = +(q - w).toFixed(2);
    return q === 0 ? '' : (w ? String(w) : '') + (FR[r] || '');
  }
  function unitText(n, unit, suffix) {
    const c = count(n); if (!c) return '';
    const word = roundQ(n) >= 2 ? (plural(unit) || unit) : unit;  // 1½ eetlepel, 2 eetlepels
    return (unit === 'smeer' ? `voor ${c} ${roundQ(n) >= 2 ? 'sneden' : 'snee'}` : `${c} ${word}`) + (suffix || '');
  }
  const portieCache = new Map();
  /* normale portie van een product: { unit, ug (gram per eenheid), n (eenheden), g (gram), t (tekst) } */
  function portion(x) {
    let r = portieCache.get(x.id);
    if (r) return r;
    if (x.u) r = { unit: x.un || 'stuk', ug: x.u, n: 1, suffix: '' };
    else {
      const n = norm(x.n);
      const hit = PORTIE.find(([c, re, , , , role, aisle]) => c.includes(x.c) && re.test(n) && (!role || [...role].some(q => x.r.includes(q)) && (role !== 'b' || !/[ld]/.test(x.r))) && (!aisle || x.a === aisle));
      const [unit, ug, cnt = 1, , , suffix = ''] = hit ? hit.slice(2) : x.c === 'g' && x.r === 's' ? ['handje', 100] : CAT_PORTIE[x.c] || ['portie', 100];
      r = { unit, ug, n: cnt, suffix };
    }
    r.g = Math.round(r.ug * r.n); r.t = unitText(r.n, r.unit, r.suffix);
    portieCache.set(x.id, r);
    return r;
  }
  /* hoeveelheid in keukentaal, of '' als dat geen zinnige maat oplevert */
  function measure(x, g) {
    const p = portion(x), n = g / p.ug;
    if (n < .24 || n > 12 || p.unit === 'portie') return '';
    const t = unitText(n, p.unit, p.suffix);
    return Math.abs(roundQ(n) / n - 1) > .08 ? '± ' + t : t;  // niet precies: "± 4 plakken"
  }

  /* ---------- zoeken: hoofdletters, accenten, synoniemen en kleine typfouten ---------- */
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ');
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        best = Math.min(best, cur[j]);
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  const idx = new Map();
  function words(x) {
    let w = idx.get(x);
    if (!w) { w = [...new Set(norm(x.n + ' ' + (x.al || '')).split(/\s+/).filter(Boolean))]; idx.set(x, w); }
    return w;
  }
  /* geeft per product een score terug (hoger = beter) of 0 als het niet past */
  function matchScore(x, q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return 1;
    const name = norm(x.n), w = words(x);
    let total = 0;
    for (const t of terms) {
      let best = 0;
      if (name.startsWith(t)) best = t.length >= 3 ? 95 : 80;
      for (const v of w) {
        if (v === t) best = Math.max(best, 100);
        else if (v.startsWith(t)) best = Math.max(best, 70);
        else if (t.length >= 4 && v.includes(t)) best = Math.max(best, 50);
        else if (t.length >= 4 && v.length >= 4) {
          const max = t.length >= 7 ? 2 : 1;
          const d = lev(t, v.slice(0, Math.max(v.length, t.length)), max);
          const dp = v.length > t.length ? lev(t, v.slice(0, t.length), max) : max + 1;
          const dd = Math.min(d, dp);
          if (dd <= max) best = Math.max(best, 40 - dd * 10);
        }
      }
      if (!best) return 0;
      total += best;
    }
    return total / terms.length;
  }
  function search(q, list) {
    /* bij een gelijke match gaat de samengestelde basislijst voor op NEVO */
    return (list || ALL).map(x => { const s = matchScore(x, q); return [x, s > 0 ? s - (x.nv ? 4 : 0) : 0]; }).filter(([, s]) => s > 0)
      .sort((a, b) => b[1] - a[1] || (a[0].nv || 0) - (b[0].nv || 0) || score(b[0]) - score(a[0])).map(([x]) => x);
  }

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
    const base = x.c === 'p' ? pk * 3 + fk : x.c === 'k' ? Math.min(fk, 3) * 3 + pk : x.c === 'v' ? Math.min(fk, 2) * 2 + pk : Math.min(fk, 4) * 2 + pk;
    return base - (x.fl.includes('B') ? 4 : 0);
  }
  const preferred = (x, prof) => (prof.fav || []).includes(x.id) || (prof.aanbevolen || []).includes(x.id);
  /* NEVO-producten (nv) alleen als de gebruiker ze zelf kiest; de basis komt uit de samengestelde lijst */
  const pool = (prof, c, role) => ALL.filter(x => x.c === c && x.r.includes(role) && allowed(x, prof) && (!x.nv || preferred(x, prof)));

  function choose(prof, c, role, seed, used) {
    const all = pool(prof, c, role);
    if (!all.length) return null;
    const pref = all.filter(x => preferred(x, prof));
    const src = pref.length ? pref : (c === 'x' || c === 't') ? [] : all.sort((a, b) => score(b) - score(a)).slice(0, 5);
    if (!src.length) return null;
    const fresh = src.filter(x => !used.has(x.id));
    const cand = fresh.length ? fresh : src;
    return cand[Math.abs(seed) % cand.length].id;
  }

  /* ---------- porties ---------- */
  const minG = x => x.u ? x.u : 30;
  /* lekkernijen, bewerkte producten en dranken: nooit meer dan hun maximum (1 donut, 1 punt taart, 1 glas) */
  const hardCap = x => !!x.mx && (x.fl.includes('B') || x.un === 'glas' || x.un === 'glaasje' || (x.c === 'k' && x.r === 's'));
  function maxG(x, mkc) {
    if (hardCap(x)) return x.u ? Math.max(x.u, x.mx) : Math.max(minG(x), x.mx);
    /* fruit vult soms een tussendoortje aan: hoogstens 2 stuks of 2 schaaltjes (gedroogd: 3 handjes) */
    if (x.c === 'f') return x.u ? Math.max(x.u * 2, x.u >= 40 ? 0 : x.u * 6) : Math.max(minG(x), x.dp ? x.dp * 3 : 250);
    if (x.u) return Math.max(x.u, x.c === 'k' ? Math.min(x.u * (x.u >= 30 ? 5 : 4), Math.max(x.mx || x.u * 4, mkc * .5 / (x.kc / 100))) : x.mx || x.u * 4);
    const cap = x.kc > 200 ? mkc * .55 / (x.kc / 100) : x.c === 'p' ? Math.max(x.mx || 300, mkc * .6 / (x.kc / 100)) : x.c === 'k' ? Math.min(600, Math.max(400, mkc * .5 / (x.kc / 100))) : 400;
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
    if (x.c === 'f') return x.dp || (x.u >= 40 ? x.u : x.u ? x.u * 3 : 125);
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
    /* i.fix: hoeveelheid die de gebruiker zelf heeft ingesteld; die blijft staan en de rest past zich aan */
    const fixed = meal.items.filter(i => !i.r || i.fix);
    const Pi = meal.items.find(i => i.r === 'P' && !i.fix), Ki = meal.items.find(i => i.r === 'K' && !i.fix);
    const fs = meal.fs || 1;
    fixed.forEach(i => { const x = P[i.id]; if (x.c === 'v' && !i.fix) i.g = round(x, (x.dp || 15) * fs); });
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
    const fat = fixed.find(i => P[i.id].c === 'v' && !i.fix);
    const diff = T - totals(meal.items).kc;
    if (fat && Math.abs(diff) > T * .03) {
      const x = P[fat.id], d = x.dp || 15;
      fat.g = round(x, Math.min(d * 3 * fs, Math.max(d * .5, fat.g + diff / (x.kc / 100))));
    }
  }
  /* verdeel wat een maaltijd niet haalt over de andere (niet vastgezette) maaltijden van die dag */
  function balance(day, prof) {
    const t = targets(prof);
    /* m.copy: bij variatie 'vast' een kopie van de vaste maaltijd; die porties blijven gelijk, de rest vult aan */
    const free = day.filter(m => !m.locked && !m.copy);
    if (!free.length) return;
    const freeShare = free.reduce((a, m) => a + m.share, 0);
    const run = () => {
      free.forEach(m => solve(m, t.kc * m.share, t.pr * m.share));
      for (let pass = 0; pass < 4; pass++) {
        const all = totals(day.flatMap(m => m.items)), rk = t.kc - all.kc, rp = t.pr - all.p;
        if (Math.abs(rk) < t.kc * .02 && rp < t.pr * .04) break;
        free.forEach(m => { const mt = totals(m.items), w = m.share / freeShare; solve(m, mt.kc + rk * w, mt.p + Math.max(0, rp) * w); });
      }
    };
    free.forEach(m => { m.fs = 1; });
    /* vezels: boven de bovengrens worden de groente- en fruitporties kleiner (min. 60%) */
    const fib0 = totals(day.flatMap(m => m.items)).f, fmax = fiberMax(prof);
    if (fib0 > fmax) {
      const k = Math.max(.6, fmax / fib0);
      free.forEach(m => m.items.forEach(i => { const x = P[i.id]; if (!i.r && !i.fix && (x.c === 'g' || x.c === 'f') && !x.u) i.g = round(x, i.g * k); }));
    }
    run();
    /* vet bijsturen: te veel vet → kleinere vetporties (koolhydraten vullen aan), te weinig → grotere */
    const before = totals(day.flatMap(m => m.items)), fat = before.v;
    if (fat > t.fat * 1.2 || fat < t.fat * .8) {
      free.forEach(m => { m.fs = fat > t.fat ? .5 : 1.8; });
      run();
      /* calorieën gaan voor: kost de vetsturing het caloriedoel, dan terug naar de gewone porties */
      const after = totals(day.flatMap(m => m.items));
      if (Math.abs(after.kc - t.kc) > t.kc * .05 && Math.abs(after.kc - t.kc) > Math.abs(before.kc - t.kc)) {
        free.forEach(m => { m.fs = 1; }); run();
      }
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
      if (prof.restjes && d > 0 && struct(prof).d !== false) return 'rest';
      const bread = pool(prof, 'k', 'b').length, warm = pool(prof, 'p', 'l').length && pool(prof, 'k', 'l').length;
      if (bread && warm) return alt ? 'brood' : 'warm';
      return bread ? 'brood' : 'warm';
    }
    if (type === 'Diner') return 'diner';
    const opts = ['snackP', 'snackV'];
    if (hasPref(prof, 'k', 's')) opts.push('snackK');
    return opts[Math.abs((prof.variatie === 'laag' ? 0 : d) + salt) % opts.length];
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
        if (hasPref(prof, 'v', 'b')) add('v', 'b', '', s + 3);
        if (hasPref(prof, 't', 'b') && s % 2 === 0) add('t', 'b', '', s + 4); break;
      case 'warm': add('p', 'l', 'P', s); add('k', 'l', 'K', s * 2 + 1); add('g', 'l', '', s + 2); add('v', 'l', '', s + 3); break;
      case 'diner': {
        add('p', 'd', 'P', s); add('k', 'd', 'K', s * 2 + 1);
        const two = pool(prof, 'g', 'd').filter(x => preferred(x, prof)).length >= 3;
        add('g', 'd', '', s + 2, two); if (two) add('g', 'd', '', s + 5, true);
        add('v', 'd', '', s + 3); add('x', 'd', '', s + 4); break;
      }
      case 'snackP': add('p', 's', 'P', s); add('f', 's', '', s + 1); break;
      case 'snackV': add('f', 's', '', s + 1); add('v', 's', '', s + 3); break;
      case 'snackK': add('k', 's', 'K', s); if (hasPref(prof, 'p', 's')) add('p', 's', 'P', s + 1); break;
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

  /* variatie 'vast': alle maaltijden behalve het diner (en een restjeslunch) zijn elke dag gelijk aan die van de voorbeelddag */
  const vast = prof => prof.variatie === 'vast';
  const keepsOwn = m => m.type === 'Diner' || m.style === 'rest';
  const copyMeal = m => ({ ...m, items: m.items.map(it => ({ ...it })), locked: false, copy: true, from: undefined });
  function syncVast(menu, src, prof) {
    if (!vast(prof)) { menu.flat().forEach(m => { delete m.copy; }); return; }
    const base = menu[src];
    /* de gedeelde maaltijden liggen vanaf nu vast, ook op de voorbeelddag: alleen diner en restjeslunch vullen per dag aan */
    base.forEach(m => { if (!m.locked && !keepsOwn(m)) m.copy = true; else delete m.copy; });
    menu.forEach((day, d) => {
      if (d === src) return;
      day.forEach((m, i) => {
        const b = base[i];
        if (!b || m.locked || keepsOwn(m) || keepsOwn(b) || b.type !== m.type) { delete m.copy; return; }
        day[i] = copyMeal(b);
      });
      balance(day, prof);
    });
    syncLeftovers(menu, prof);
  }

  function buildWeek(prof, salt = 0, prev = null) {
    const sh = structure(prof);
    const menu = DAYS.map((_, d) => {
      const used = new Set();
      const day = sh.map(([type, share], i) => {
        const old = prev && prev[d] && prev[d][i];
        if (old && old.locked && old.type === type) { old.items.forEach(it => P[it.id].c === 'p' && used.add(it.id)); return old; }
        return buildMeal(prof, type, share, d, i, salt, used);
      });
      if (!vast(prof) || d === 0) balance(day, prof);
      return day;
    });
    if (vast(prof)) syncVast(menu, 0, prof); else { menu.flat().forEach(m => { delete m.copy; }); syncLeftovers(menu, prof); }
    return menu;
  }

  function regenerateMeal(menu, d, mi, prof, salt) {
    const day = menu[d], old = day[mi];
    const used = new Set(day.filter((_, i) => i !== mi).flatMap(m => m.items.map(i => i.id)));
    let m = buildMeal(prof, old.type, old.share, d, mi, salt, used);
    if (m.style === 'rest') m = buildMeal({ ...prof, restjes: false }, old.type, old.share, d, mi, salt, used);
    day[mi] = m;
    balance(day, prof);
    if (vast(prof) && !keepsOwn(m)) syncVast(menu, d, prof); else syncLeftovers(menu, prof);
  }

  function regenerateDay(menu, d, prof, salt) {
    menu[d].forEach((m, mi) => { if (!m.locked) regenerateMeal(menu, d, mi, prof, salt + mi); });
  }

  function swapItem(menu, d, mi, ii, newId, mode, prof) {
    const it = menu[d][mi].items[ii], x = P[it.id], y = P[newId];
    const g = mode === 'g' ? it.g : x.kc * it.g / 100 / y.kc * 100;
    it.g = round(y, g);
    it.id = newId;
    delete it.fix;
    if ((it.r === 'P' && y.c !== 'p') || (it.r === 'K' && y.c !== 'k')) it.r = '';
    if (menu[d][mi].style === 'rest') menu[d][mi].style = 'warm';
    if (vast(prof) && !keepsOwn(menu[d][mi])) { delete menu[d][mi].copy; syncVast(menu, d, prof); } else syncLeftovers(menu, prof);
  }

  /* stap voor de − en + knoppen: 1 stuk, 1 keukenmaat (plak, eetlepel, schaaltje) of 10–25 g */
  function amountStep(x, g) {
    if (x.u) return x.u;
    const p = portion(x);
    if (p.unit !== 'portie' && p.ug >= 5) return p.ug;
    return g >= 200 ? 25 : 10;
  }
  /* hoeveelheid van één product zelf instellen (bijv. 1 donut erbij); de andere maaltijden van die dag sturen bij */
  function setAmount(menu, d, mi, ii, g, prof) {
    const m = menu[d][mi], it = m.items[ii], x = P[it.id], step = amountStep(x, it.g);
    it.g = Math.max(step, x.u ? Math.round(g / x.u) * x.u : Math.round(g / step) * step || step);
    it.fix = true;
    delete m.copy;
    if (m.style === 'rest') { m.style = 'warm'; delete m.from; }  // zelf aangepast: geen restjes meer van gisteren
    /* balance zet eerst deze maaltijd op haar doel (de andere producten erin vullen aan), daarna de rest van de dag */
    balance(menu[d], prof);
    if (vast(prof) && !keepsOwn(m)) syncVast(menu, d, prof); else syncLeftovers(menu, prof);
    return it.g;
  }

  /* porties van één dag opnieuw op het doel zetten (na swappen) */
  function fixDay(menu, d, prof) {
    menu[d].forEach(m => {
      if (m.locked) return;
      if (!m.items.some(x => x.r === 'P')) { const c = m.items.find(x => !x.r && P[x.id].c === 'p'); if (c) c.r = 'P'; }
      if (!m.items.some(x => x.r === 'K')) { const c = m.items.find(x => !x.r && P[x.id].c === 'k'); if (c) c.r = 'K'; }
    });
    menu[d].forEach(m => { delete m.copy; });
    balance(menu[d], prof);
    if (vast(prof)) syncVast(menu, d, prof); else syncLeftovers(menu, prof);
  }

  function dayStatus(day, prof) {
    const t = targets(prof), x = totals(day.flatMap(m => m.items)), dk = x.kc - t.kc;
    return { x, dk, kcOff: Math.abs(dk) > t.kc * .05, pLow: x.p < t.pr * .9, fibHigh: x.f > fiberMax(prof) };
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
    if (meal.style === 'rest' && meal.from != null && menu && menu[meal.from].some(m => m.type === 'Diner')) {
      const src = menu[meal.from].find(m => m.type === 'Diner');
      return { title: 'Restje: ' + recipe(src, menu).title, steps: [`Kook dit gerecht op ${DAYS[meal.from].toLowerCase()} dubbel. Warm het restje op of eet het koud.`] };
    }
    if (/^snack/.test(meal.style) || meal.type === 'Tussendoor') {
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
    const top = (c, n) => ALL.filter(x => x.c === c && !x.nv && allowed(x, prof) && !x.fl.includes('B')).sort((a, b) => score(b) - score(a)).slice(0, n).map(x => x.id);
    const w = prof.wensen || {};
    const basics = [w.lf ? 'lvk' : 'kwark', w.gf ? 'gfhav' : 'hav', w.gf ? 'gfbr' : 'vbrood', 'ei', 'rijst', 'aard', 'olie', 'tom', 'brocc', 'ban'];
    const add = [...top('p', 6), ...top('k', 3), ...top('v', 3), ...top('g', 5), ...top('f', 3), ...basics];
    return [...new Set([...(prof.fav || []), ...add])].filter(id => P[id] && allowed(P[id], prof));
  }

  VP.engine = {
    DAYS, SHARES, ACT, WENSEN, FIBER_GOAL, FIBER_MAX, fiberMax, PAL, TEMPO,
    struct, structure, mealCount, tdee, search, matchScore, norm, portion, measure, hardCap, amountStep, setAmount, plural,
    targets, allowed, score, totals, solve, balance, round,
    buildWeek, syncVast, regenerateMeal, regenerateDay, swapItem, fixDay, syncLeftovers,
    dayStatus, shopping, recipe, coverage, autopick
  };
  if (typeof module !== 'undefined') module.exports = VP;
})(typeof globalThis !== 'undefined' ? globalThis : window);

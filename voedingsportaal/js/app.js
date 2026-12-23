/* Voedingsportaal – interface (klant- en coachmodus)
 * Alle rekenwerk zit in engine.js; dit bestand regelt alleen staat, weergave en invoer.
 */
(function () {
  const VP = window.VP, E = VP.engine, P = VP.P, ALL = VP.products;
  const MAXHITS = 60;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => Math.round(n).toLocaleString('nl-NL');
  const nl = n => String(n).replace('.', ',');
  const CATCOL = { p: 'var(--p)', k: 'var(--k)', v: 'var(--v)', g: 'var(--g)', f: 'var(--f)', x: 'var(--x)', t: 'var(--t)' };
  /* Academie-editie: zonder winkelmand en coachmodus, met PDF-downloads. Eigen opslag, zodat beide versies elkaar niet raken. */
  const ACAD = document.documentElement.dataset.editie === 'academie';
  const MERK = ACAD ? 'Academie Overgewicht' : 'Mijn coachpraktijk';
  const KEY = ACAD ? 'vp2-academie' : 'vp2';
  const PL = { ei: ['ei', 'eieren'], snee: ['snee', 'sneetjes'], wrap: ['wrap', 'wraps'], pita: ['pita', "pita's"], cracker: ['cracker', 'crackers'], 'knäcke': ['knäcke', 'knäckes'], wafel: ['wafel', 'wafels'], stuk: ['stuk', 'stuks'] };

  /* ---------- sjablonen voor coaches ---------- */
  const TEMPLATES = [
    { id: 'basis', naam: 'Afvallen basis', tekst: '3 maaltijden + 1 tussendoortje, licht actief, veel eiwit en vezels', set: { struct: { o: true, l: true, d: true, s: 1 }, act: '1.4', variatie: 'normaal', restjes: false },
      aanbevolen: ['kwark', 'skyr', 'hav', 'vbrood', 'ei', 'kip', 'kab', 'tofu', 'lin', 'rijst', 'aard', 'brocc', 'sper', 'spin', 'tom', 'kom', 'ban', 'blauw', 'aman', 'olie'] },
    { id: 'kracht', naam: 'Krachtsport', tekst: '3 maaltijden + 2 tussendoortjes, 2,0–2,2 g eiwit per kg', set: { struct: { o: true, l: true, d: true, s: 2 }, act: '2.1', variatie: 'normaal' },
      aanbevolen: ['skyr', 'kwark', 'hut', 'hav', 'vbrood', 'ei', 'kip', 'kalk', 'geh', 'zalm', 'rijst', 'quin', 'zoet', 'brocc', 'papr', 'ban', 'pkaas', 'olie', 'whey', 'blauw'] },
    { id: 'vega', naam: 'Vegetarisch afvallen', tekst: 'Geen vlees of vis, peulvruchten en zuivel', set: { struct: { o: true, l: true, d: true, s: 1 }, act: '1.4', wensen: { veg: true } },
      aanbevolen: ['skyr', 'soy', 'hav', 'ei', 'tofu', 'tem', 'lin', 'kik', 'eda', 'quin', 'rijst', 'brocc', 'spin', 'papr', 'chia', 'wal', 'olie', 'kom', 'tom', 'blauw'] },
    { id: 'prep', naam: 'Meal prep', tekst: 'Weinig variatie, diner van gisteren als lunch', set: { struct: { o: true, l: true, d: true, s: 0 }, variatie: 'laag', restjes: true },
      aanbevolen: ['kwark', 'hav', 'kip', 'rijst', 'brocc', 'ban', 'olie', 'ei', 'vbrood', 'tom', 'kalk', 'zoet'] }
  ];

  function newProfile(o) {
    return Object.assign({ id: 'k' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), naam: 'Nieuwe klant', kcal: 0, kg: 0, act: '1.4', struct: { o: true, l: true, d: true, s: 1 },
      calc: { sex: '', age: '', cm: '', kg: '', pal: '1.375', doel: 'af', tempo: 'normaal' },
      wensen: {}, fav: [], nooit: [], aanbevolen: [], variatie: 'normaal', restjes: false, mee: 0,
      locks: { doel: false, meals: false, wensen: false }, viaCoach: false, notitie: '', menu: null, have: {}, undo: null, salt: 0 }, o);
  }
  function applyTemplate(p, tid) {
    const t = TEMPLATES.find(x => x.id === tid); if (!t) return;
    const s = JSON.parse(JSON.stringify(t.set));
    if (s.wensen) { p.wensen = Object.assign({}, p.wensen, s.wensen); delete s.wensen; }
    Object.assign(p, s);
    p.aanbevolen = t.aanbevolen.filter(id => P[id]);
    p.template = tid; p.menu = null;
  }
  function freshState() {
    const me = newProfile({ id: 'me', naam: 'Ik (zonder coach)' });
    const a = newProfile({ id: 'c-sanne', naam: 'Sanne (voorbeeld)', kcal: 1600, kg: 72, viaCoach: true, wensen: { lf: true }, locks: { doel: true, meals: true, wensen: false }, notitie: 'Mooi bezig! Deze week focus op eiwit bij het ontbijt.' });
    applyTemplate(a, 'basis');
    const b = newProfile({ id: 'c-mark', naam: 'Mark (voorbeeld)', kcal: 2300, kg: 85, viaCoach: true, locks: { doel: true, meals: false, wensen: false } });
    applyTemplate(b, 'kracht');
    const c = newProfile({ id: 'c-yasmin', naam: 'Yasmin (voorbeeld)', kcal: 1700, kg: 65, viaCoach: true, wensen: { nopork: true }, mee: 2, locks: { doel: true, meals: true, wensen: true } });
    applyTemplate(c, 'prep'); c.act = '1.6';
    if (ACAD) return { v: 2, role: 'klant', custom: [], brand: { naam: MERK, kleur: '#ef5b3f' }, profiles: { me }, order: ['me'], active: 'me', coachSel: null,
      ui: { step: 1, cat: 'p', q: '', day: 0, view: 'dag', cq: '' } };
    return { v: 2, role: 'klant', custom: [], brand: { naam: MERK, kleur: '#ef5b3f' },
      profiles: { me, [a.id]: a, [b.id]: b, [c.id]: c }, order: ['me', a.id, b.id, c.id], active: 'me', coachSel: a.id,
      ui: { step: 1, cat: 'p', q: '', day: 0, view: 'dag', cq: '' } };
  }

  let S = freshState();
  const prof = () => S.profiles[S.active] || S.profiles.me;
  const mealTxt = p => { const st = E.struct(p), n = ['o', 'l', 'd'].filter(k => st[k] !== false).length; return `${n} maaltijd${n === 1 ? '' : 'en'} + ${st.s} tussendoor`; };
  const clients = () => S.order.filter(id => id !== 'me' && S.profiles[id]).map(id => S.profiles[id]);

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { /* opslag vol: oudste ongedaan-maak-stappen weg en nog één keer proberen */
      try { Object.values(S.profiles).forEach(p => { p.undos = (p.undos || []).slice(-3); }); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e2) { /* geen opslag beschikbaar */ }
    }
  }
  const menuOk = m => Array.isArray(m) && m.flat().every(x => x && x.items && x.items.every(i => P[i.id]));
  function load(d) {
    let src = d && d.v === 2 ? d : null;
    if (!src) try { src = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (src && src.v === 2 && src.profiles && src.profiles.me) {
      S = Object.assign(freshState(), src);
      if (ACAD) { S.role = 'klant'; S.active = 'me'; S.brand = { naam: MERK, kleur: '#ef5b3f' }; }
      (S.custom || []).forEach(o => VP.addProduct(o));
      Object.values(S.profiles).forEach(p => {
        if (!p.struct) p.struct = E.struct(p); /* oude profielen hadden 3, 4 of 5 eetmomenten */
        if (!p.calc) p.calc = newProfile({}).calc;
        p.fav = p.fav.filter(id => P[id]); p.aanbevolen = p.aanbevolen.filter(id => P[id]);
        if (p.menu && !menuOk(p.menu)) p.menu = null;
        p.undos = (p.undos || []).filter(u => { try { return menuOk(JSON.parse(u)); } catch (e) { return false; } }); p.undo = p.undos.length > 0;
      });
      return;
    }
    /* oude demo (v1): doel en favorieten overnemen */
    try {
      const old = JSON.parse(localStorage.getItem('vp-state') || 'null');
      if (old && old.goal) {
        const me = S.profiles.me, g = old.goal;
        Object.assign(me, { kcal: g.kcal, kg: g.kg, act: g.act, struct: E.struct({ meals: g.meals }), wensen: { veg: g.veg, lf: g.lf, gf: g.gf }, fav: (old.fav || []).filter(id => P[id]) });
      }
    } catch (e) { }
  }

  /* ---------- merk ---------- */
  function applyBrand() {
    const k = /^#[0-9a-f]{6}$/i.test(S.brand.kleur) ? S.brand.kleur : '#ef5b3f';
    if (!ACAD) document.documentElement.style.setProperty('--acc', k);
    $('brandname').textContent = S.brand.naam || MERK;
  }

  /* ---------- header ---------- */
  function renderHeader() {
    const coach = S.role === 'coach';
    document.querySelectorAll('[data-act=role]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.role));
    $('profsel').innerHTML = S.order.filter(id => S.profiles[id]).map(id => `<option value="${esc(id)}" ${id === S.active ? 'selected' : ''}>${esc(S.profiles[id].naam)}</option>`).join('');
    $('profsel').hidden = $('proflabel').hidden = coach;
    $('steps').hidden = coach;
    $('title').textContent = coach ? 'Coachomgeving' : ACAD ? 'Jouw weekmenu' : 'Weekmenu naar winkelmand';
    $('lead').textContent = ACAD ? 'Van je caloriedoel naar een weekmenu en een boodschappenlijst, afgestemd op jouw doel en op wat jij lekker vindt. Beide download je als PDF.'
      : coach ? 'Zet per klant het doel, de eetmomenten en de producten klaar. Je klant maakt daarna zelf in 2 minuten een weekmenu en bestelt de boodschappen.'
      : (prof().viaCoach ? `Je plan van ${S.brand.naam}. Van je doel naar een weekmenu en een gevulde boodschappenmand, in ongeveer 2 minuten.` : 'Van je caloriedoel naar een weekmenu en een gevulde boodschappenmand, in ongeveer 2 minuten.');
  }

  /* ================= KLANT ================= */
  /* favorieten zijn optioneel: zonder favorieten kiest de engine de beste basisproducten */
  /* het caloriedoel moet ingevuld en veilig zijn (ook via de coach: de engine rekent nooit onder KCAL_MIN) */
  const kcalOk = p => +p.kcal >= E.KCAL_MIN && +p.kcal <= E.KCAL_MAX;
  function canGo(s) { return s <= 1 || kcalOk(prof()); }
  const nFav = p => p.fav.length + p.aanbevolen.length;
  /* "1.600", "1600 kcal", "1600kcal", "1,6k" → 1600; '' → 0 */
  function parseKcal(v) {
    let t = String(v || '').toLowerCase().replace(/kcal|calorie[eë]n|cal|\s/g, '');
    if (/^\d{1,2}[.,]\d{3}$/.test(t)) t = t.replace(/[.,]/, '');  // duizendtal-punt
    if (/^\d+([.,]\d+)?k$/.test(t)) return Math.round(parseFloat(t.replace(',', '.')) * 1000);
    const n = parseFloat(t.replace(',', '.'));
    return Number.isFinite(n) ? Math.round(n) : 0;
  }
  const parseKg = v => { const n = parseFloat(String(v || '').replace(/kg|\s/gi, '').replace(',', '.')); return Number.isFinite(n) ? Math.round(n * 10) / 10 : 0; };
  function go(s) {
    if (!canGo(s)) { S.ui.step = 1; render(); showKcalMsg(true); $('kcal').focus(); return; }
    const p = prof();
    if (s >= 3 && p.menu && p.stale) { snapshotUndo(); p.menu = E.buildWeek(p, p.salt, p.menu); p.stale = false; S.flash = 'Je menu is aangepast aan je nieuwe keuzes. Bewaarde maaltijden zijn gebleven.'; }
    if (s >= 3 && !p.menu) { p.menu = E.buildWeek(p, p.salt); p.stale = false; p.undo = null; p.undos = []; S.ui.day = 0; }
    const moved = S.ui.step !== s;
    S.ui.step = s;
    render();
    /* terugknop van de browser of telefoon gaat een stap terug (#stap-2 enz.) */
    try { if (location.hash !== '#stap-' + s) location.hash = 'stap-' + s; } catch (e) { /* in een frame mag dit soms niet */ }
    if (document.readyState === 'complete') scrollTo({ top: 0 });
    if (moved) { const h = $('s' + s).querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  }
  const STEPNAME = ['', 'Jouw doel', 'Favorieten', 'Weekmenu', 'Boodschappen'];
  addEventListener('hashchange', () => {
    if (S.role === 'coach') return;
    const m = /^#stap-([1-4])$/.exec(location.hash), s = m ? +m[1] : location.hash === '' ? 1 : 0;
    if (s && s !== S.ui.step) go(s);
  });

  /* stap 1 */
  function bindGoal() {
    const p = prof(), L = p.viaCoach ? p.locks : {};
    $('kcal').value = p.kcal ? p.kcal : ''; $('kg').value = p.kg ? String(p.kg).replace('.', ',') : '';
    const a = { '1.2': 'a12', '1.4': 'a14', '1.6': 'a16', '2.1': 'a21' }[p.act]; if (a) $(a).checked = true;
    const st = E.struct(p);
    $('mo').checked = st.o !== false; $('ml').checked = st.l !== false; $('md').checked = st.d !== false;
    $(['s0', 's1r', 's2r', 's3r'][+st.s || 0]).checked = true;
    const geen = !E.WENSEN.some(([k]) => p.wensen[k]);
    $('wensen').innerHTML = `<label class="geen"><input type="checkbox" id="w-geen" ${geen ? 'checked' : ''} ${L.wensen ? 'disabled' : ''}> Geen voedingswensen of allergieën</label>` +
      ['w', 'a'].map(g => `<span class="chiphead">${g === 'w' ? 'Wensen' : 'Allergie voor'}</span>` + E.WENSEN.filter(w => w[3] === g).map(([k, n]) => `<label><input type="checkbox" id="w-${k}" ${p.wensen[k] ? 'checked' : ''} ${L.wensen ? 'disabled' : ''}> ${n}</label>`).join('')).join('');
    ['kcal', 'kg', 'a12', 'a14', 'a16', 'a21'].forEach(i => $(i).disabled = !!L.doel);
    ['mo', 'ml', 'md', 's0', 's1r', 's2r', 's3r'].forEach(i => $(i).disabled = !!L.meals);
    if (!p.kmode) p.kmode = ACAD || p.viaCoach || p.calc.sex ? 'weet' : 'calc';
    $(p.kmode === 'calc' ? 'km-calc' : 'km-weet').checked = true;
    $('kcalkeuze').hidden = !!L.doel;
    showCalc();
    if (ACAD) $('mealhint').textContent = 'Twijfel je wat bij je past? Stel je vraag in de community.';
    bindCalc();
    $('lock-doel').hidden = !L.doel; $('lock-meals').hidden = !L.meals; $('lock-wensen').hidden = !L.wensen;
    $('coachnote').innerHTML = p.viaCoach ? `<div class="note"><b>Van je coach (${esc(S.brand.naam)})</b>${p.notitie ? `<p>${esc(p.notitie)}</p>` : '<p>Je coach heeft je plan klaargezet. Kies hierna je favorieten.</p>'}</div>` : '';
    $('codebox').hidden = p.viaCoach;
    renderMacros();
  }
  function readGoal() {
    const p = prof();
    p.kcal = parseKcal($('kcal').value); p.kg = parseKg($('kg').value);
    const kgRaw = $('kg').value.trim(), kgBad = kgRaw !== '' && (!p.kg || p.kg < 35 || p.kg > 250);
    if (kgBad) p.kg = 0;
    $('kgmsg').textContent = kgBad ? 'Vul een gewicht in tussen 35 en 250 kg, bijvoorbeeld 72,5. Leeg laten mag ook.' : '';
    $('kg').setAttribute('aria-invalid', kgBad ? 'true' : 'false');
    showKcalMsg(false);
    p.act = (document.querySelector('input[name=act]:checked') || {}).value || p.act;
    p.struct = { o: $('mo').checked, l: $('ml').checked, d: $('md').checked, s: +((document.querySelector('input[name=snacks]:checked') || {}).value || 0) };
    if (!p.struct.o && !p.struct.l && !p.struct.d) { p.struct.d = true; $('md').checked = true; }
    E.WENSEN.forEach(([k]) => { const el = $('w-' + k); if (el) p.wensen[k] = el.checked; });
    p.fav = p.fav.filter(id => E.allowed(P[id], p));
    markStale(p); renderMacros(); renderBar(); save();
  }
  /* doel of keuzes veranderd: het menu wordt bij stap 3 opnieuw opgebouwd (vastgezette maaltijden blijven) */
  function markStale(p) { if (p.menu) p.stale = true; }
  function showKcalMsg(strict) {
    const p = prof(), k = +p.kcal, el = $('kcalmsg');
    let t = '';
    if (!k) t = strict ? 'Vul eerst je caloriedoel in. Weet je het niet? Kies hierboven "Reken het voor me uit".' : '';
    else if (k < E.KCAL_MIN) t = `${fmt(k)} kcal is te weinig om gezond af te vallen. Kies minimaal ${fmt(E.KCAL_MIN)} kcal, of overleg met je coach of diëtist.`;
    else if (k > E.KCAL_MAX) t = `${fmt(k)} kcal is meer dan we hier aanraden. Kies hoogstens ${fmt(E.KCAL_MAX)} kcal, of overleg met je coach.`;
    el.classList.toggle('err', !!t);
    el.innerHTML = t ? esc(t) : 'Weet je dit niet? <button class="linkbtn" data-act="opencalc">Laat het uitrekenen</button>.';
    $('kcal').setAttribute('aria-invalid', t ? 'true' : 'false');
    $('next1msg').textContent = !kcalOk(p) && strict ? 'Vul eerst je caloriedoel in.' : '';
  }
  /* keuze bovenaan stap 1: doel al bekend, of eerst berekenen */
  function showCalc() {
    const p = prof(), L = p.viaCoach ? p.locks : {};
    $('calcbox').hidden = !!L.doel || p.kmode !== 'calc';
    if (p.kmode === 'calc') $('calcbox').open = true;
  }
  /* TDEE-calculator: vult het caloriedoel, dat daarna het menu en de boodschappenlijst stuurt */
  function bindCalc() {
    const c = prof().calc;
    $('c-pal').innerHTML = E.PAL.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
    $('c-pal').value = String(c.pal);
    $('c-age').value = c.age; $('c-cm').value = c.cm; $('c-kg').value = c.kg;
    if (c.sex) $(c.sex === 'v' ? 'sxv' : 'sxm').checked = true;
    $({ af: 'cd-af', on: 'cd-on', aan: 'cd-aan' }[c.doel] || 'cd-af').checked = true;
    $({ rustig: 'tp-r', normaal: 'tp-n', snel: 'tp-s' }[c.tempo] || 'tp-n').checked = true;
    renderCalc();
  }
  function readCalc() {
    const c = prof().calc, v = n => (document.querySelector(`input[name=${n}]:checked`) || {}).value;
    Object.assign(c, { sex: v('sex') || '', age: $('c-age').value, cm: $('c-cm').value, kg: $('c-kg').value, pal: $('c-pal').value, doel: v('cdoel') || 'af', tempo: v('tempo') || 'normaal' });
    save(); renderCalc();
  }
  /* streefgewicht voor de eiwitberekening: bij BMI 35+ eerst 10% lichter (haalbaar), daarboven BMI 25; nooit zwaarder dan nu */
  function goalKgFor(c) {
    const kg = +String(c.kg).replace(',', '.'), h = +c.cm / 100; if (!(kg > 30 && h > 1.2)) return 0;
    const bmi = kg / (h * h);
    if (bmi < 25) return Math.round(kg);
    return bmi >= 35 ? Math.round(kg * .9) : Math.max(Math.round(25 * h * h), Math.round(kg * .85));
  }
  function renderCalc() {
    const c = prof().calc, r = c.sex ? E.tdee(c) : null;
    $('tempobox').hidden = c.doel !== 'af';
    if (!r) { $('calcout').innerHTML = `<p class="hint">Vul ${c.sex ? '' : 'geslacht, '}leeftijd, lengte en gewicht in, dan zie je direct je caloriedoel.</p>`; return; }
    const goalKg = goalKgFor(c);
    const doelTxt = r.blocked ? '' : c.doel === 'af' ? (r.weekKg > 0 ? `Zo val je ongeveer ${r.weekKg.toLocaleString('nl-NL')} kg per week af.` : '') : c.doel === 'aan' ? 'Zo kom je rustig aan.' : 'Zo blijf je op gewicht.';
    $('calcout').innerHTML = `<div class="big"><div><small>Je lichaam gebruikt per dag</small><strong>${fmt(r.tdee)} kcal</strong></div><div><small>Jouw doel</small><strong>${fmt(r.kcal)} kcal</strong></div></div>
      <p class="hint">${doelTxt} ${r.note ? esc(r.note) : ''}</p>
      ${c.doel === 'af' && !r.blocked && goalKg && goalKg < +String(c.kg).replace(',', '.') ? `<p class="hint">Een goed eerste streefgewicht is ${goalKg} kg. Dat vullen we voor je in.</p>` : ''}
      <div class="row f"><button class="pri" data-act="usecalc">Gebruik ${fmt(r.kcal)} kcal</button></div>
      <p class="hint">Dit is een schatting. Weeg je na 2 tot 3 weken.${c.doel === 'af' && r.weekKg > 0 && r.kcal - 150 >= r.floor ? ' Val je niet af? Haal er dan 100 tot 150 kcal af.' : c.doel === 'aan' ? ' Kom je niet aan? Doe er dan 100 tot 150 kcal bij.' : ''}</p>`;
  }
  function renderMacros() {
    const t = E.targets(prof());
    $('macros').innerHTML = [['Calorieën', fmt(t.kc) + ' kcal'], ['Eiwit', t.pr + ' g'], ['Koolhydraten', t.carb + ' g'], ['Vet', t.fat + ' g'], ['Vezels', 'min. ' + t.fib + ' g']]
      .map(([a, b]) => `<div><small>${a}</small><strong>${b}</strong></div>`).join('');
    $('macronote').textContent = (t.prCapped ? `Eiwit is begrensd op ${t.pr} g: meer past niet goed binnen je calorieën. ` : '') +
      (addedText(prof()) ? ' ' + addedText(prof()) : '');
  }

  /* stap 2 */
  function renderCats() {
    const p = prof(), tabs = (p.aanbevolen.length ? [['coach', 'Van je coach']] : []).concat(VP.CATS);
    if (S.ui.cat === 'coach' && !p.aanbevolen.length) S.ui.cat = 'p';
    $('cats').innerHTML = tabs.map(([c, n]) => {
      const cnt = c === 'coach' ? 0 : p.fav.filter(id => P[id].c === c).length;
      return `<button role="tab" data-act="cat" data-v="${c}" aria-selected="${S.ui.cat === c && !S.ui.q}">${c !== 'coach' ? `<span class="dot" style="background:${CATCOL[c]}"></span>` : ''}${n}${cnt ? ` (${cnt})` : ''}</button>`;
    }).join('');
  }
  /* normale portie: "1 stuk (60 g) = 215 kcal · 3 g eiwit" — eerst wat mensen echt eten, daarna per 100 g */
  function portieLine(x) {
    const q = E.portion(x);
    return `<span class="por">${esc(q.t)} (${fmt(q.g)} g) · <strong>${fmt(x.kc * q.g / 100)} kcal</strong> · ${(Math.round(x.p * q.g / 10) / 10).toLocaleString('nl-NL')} g eiwit</span>`;
  }
  function prodCard(x, p, topSet) {
    const on = p.fav.includes(x.id), never = p.nooit.includes(x.id), coach = p.aanbevolen.includes(x.id);
    const tags = [!x.fl.includes('B') ? '<span class="tag t1">Onbewerkt</span>' : '<span class="tag">Bewerkt</span>',
      x.p / x.kc * 100 >= 10 ? '<span class="tag t2">Veel eiwit</span>' : '', x.f >= 6 ? '<span class="tag t1">Veel vezels</span>' : '',
      topSet.has(x.id) ? '<span class="tag t2">Topkeuze</span>' : '', coach ? '<span class="tag">Coach</span>' : '',
      !x.r ? '<span class="tag">Alleen opzoeken, niet in menu</span>' : ''].join('');
    if (!x.r) return `<div class="prod info"><div class="pmain"><b><span class="dot" style="background:${CATCOL[x.c]}"></span>${esc(x.n)}</b><small>${portieLine(x)}per 100 g: ${x.kc} kcal · ${nl(x.p)} g eiwit · ${nl(x.k)} g koolh. · ${nl(x.v)} g vet</small>${tags}</div></div>`;
    return `<div class="prod${on ? ' on' : ''}${never ? ' never' : ''}"><button class="pmain" data-act="fav" data-id="${x.id}" aria-pressed="${on}"><span class="tick"></span><b><span class="dot" style="background:${CATCOL[x.c]}"></span>${esc(x.n)}</b><small>${portieLine(x)}per 100 g: ${x.kc} kcal · ${nl(x.p)} g eiwit · ${nl(x.f)} g vezels</small>${tags}</button><button class="pnever" data-act="never" data-id="${x.id}" aria-pressed="${never}" aria-label="${esc(x.n)} nooit in mijn menu">Nooit</button></div>`;
  }
  function renderProds() {
    const p = prof(), q = S.ui.q.trim();
    const dn = document.querySelector('#s2 .direct'); if (dn) dn.hidden = nFav(p) >= 3;
    let list = ALL.filter(x => !(p.wensen && E.WENSEN.some(([k, , f]) => p.wensen[k] && x.fl.includes(f))));
    let more = 0, blockNote = '';
    if (q) {
      list = E.search(q, list);
      /* is het beste resultaat in de hele database iets dat niet bij de wensen past (zalm voor een vegetariër)?
         zeg dat, en laat geen "bijna-woorden" zien (palmolie, salmiak) */
      const best = E.search(q, ALL)[0];
      const why = best && E.WENSEN.filter(([k, , f]) => p.wensen && p.wensen[k] && best.fl.includes(f)).map(w => w[1].toLowerCase());
      if (why && why.length && E.matchScore(best, q) >= 70) {
        blockNote = `<p class="note" role="status">${esc(best.n)} past niet bij je voedingswensen (${esc(why.join(', '))}), dus die laten we weg.</p>`;
        list = list.filter(x => E.matchScore(x, q) >= 50);
      }
      more = Math.max(0, list.length - MAXHITS); list = list.slice(0, MAXHITS);
    }
    else if (S.ui.cat === 'coach') list = list.filter(x => p.aanbevolen.includes(x.id));
    else list = list.filter(x => x.c === S.ui.cat && (!x.nv || p.fav.includes(x.id) || p.nooit.includes(x.id))).sort((a, b) => E.score(b) - E.score(a));
    const top = new Set(q || S.ui.cat === 'coach' ? [] : list.filter(x => !p.nooit.includes(x.id)).slice(0, 4).map(x => x.id));
    $('dbhint').textContent = `Zoek in ${fmt(ALL.length)} producten: onze basislijst plus het Nederlands Voedingsstoffenbestand (NEVO), zoals patat, kroket of donut.`;
    $('prods').innerHTML = blockNote + (list.length ? list.map(x => prodCard(x, p, top)).join('') + (more ? `<p class="hint">Nog ${more} resultaten. Maak je zoekwoord specifieker, bijvoorbeeld "kwark mager".</p>` : '')
      : `<p class="hint">Niets gevonden${q ? ` voor "${esc(q)}"` : ''}. Probeer een ander woord, of <button class="linkbtn" data-act="openadd">voeg het product zelf toe</button>. Past het niet bij je voedingswensen, dan verbergen we het.</p>`);
    const miss = E.coverage(p);
    $('cover').innerHTML = (p.fav.length || p.aanbevolen.length) && miss.length ? `<p class="hint">Nog niet gekozen: ${miss.join(', ')}. Dat vullen we aan met de beste suggesties.</p>` : '';
    renderCats(); renderBar();
  }
  function renderBar() {
    /* stappenbalk altijd bijwerken: zodra het doel geldig is, gaan stap 2–4 open */
    document.querySelectorAll('#steps button').forEach(b => b.disabled = !canGo(+b.dataset.v));
    const show = S.role === 'klant' && S.ui.step === 2;
    $('bar').hidden = !show; if (!show) return;
    const p = prof(), n = p.fav.length;
    const base = p.aanbevolen.length ? ` + ${p.aanbevolen.length} van je coach` : '';
    $('bartext').textContent = n || p.aanbevolen.length ? `${n} favorieten${base}` : 'Nog geen favorieten: we kiezen de basis voor je';
    $('barbtn').textContent = n || p.aanbevolen.length ? 'Maak mijn weekmenu' : 'Maak direct een weekmenu';
  }

  /* stap 3 */
  function amount(it) {
    const x = P[it.id];
    if (!x.u) { const m = E.measure(x, it.g); return `${fmt(it.g)} g${m ? ` (${m})` : ''}`; }
    const n = it.g / x.u, un = x.un || 'stuk', w = PL[un] || [un, E.plural(un)];
    return `${n}${n === 1 ? ' ' + w[0] : w[1] ? ' ' + w[1] : '× ' + w[0]} (${fmt(it.g)} g)`;
  }
  /* boodschappenregel: stukproducten in stuks ("6 eieren"), de rest in verpakkingen ("2× kipfilet, 300 g") */
  function shopText(r) {
    const x = r.x, pk = x.pk >= 1000 ? (x.pk / 1000).toLocaleString('nl-NL') + ' kg' : x.pk + ' g';
    const un = x.un || 'stuk';
    if (x.u >= 20 && (un === 'ei' || (un === 'stuk' && (x.c === 'f' || x.c === 'g')))) {
      const n = Math.ceil(r.g / x.u - .05), name = x.n.replace(/\s*\(.*\)/, '').toLowerCase();
      const word = un === 'ei' ? (n === 1 ? 'ei' : 'eieren') : n === 1 ? name : E.plural(name);
      return { main: `${n} ${word}`, sub: `ongeveer ${fmt(r.g)} g` };
    }
    return { main: `${r.packs}× ${x.n}`, sub: `verpakking ${pk} · je gebruikt ${fmt(r.g)} g` };
  }
  function renderDays() {
    const p = prof();
    $('days').innerHTML = E.DAYS.map((n, d) => {
      const s = E.dayStatus(p.menu[d], p);
      return `<button role="tab" data-act="day" data-v="${d}" aria-selected="${S.ui.day === d && S.ui.view === 'dag'}">${n.slice(0, 2)}<small>${fmt(s.x.kc)} kcal</small><span class="flag${s.kcOff || s.pLow ? ' w' : ''}" aria-label="${s.kcOff || s.pLow ? 'let op' : 'op doel'}"></span></button>`;
    }).join('');
  }
  function meterRow(lbl, v, goal, unit, overWarn, min) {
    const pct = Math.min(100, v / goal * 100);
    return `<div><span><span>${lbl}</span><strong>${fmt(v)}${min ? '' : ' / ' + fmt(goal)} ${unit}</strong></span><div class="meter"><i class="${overWarn && v > goal * 1.05 ? 'over' : ''}" style="width:${pct}%"></i></div>${min ? `<small class="hint">doel minimaal ${goal} ${unit}</small>` : ''}</div>`;
  }
  /* wat de engine heeft toegevoegd omdat het doel anders niet haalbaar is met normale porties */
  function addedText(p) {
    const a = E.effStruct(p).added, parts = [];
    if (a.s) parts.push(a.s === 1 ? '1 tussendoortje' : a.s + ' tussendoortjes');
    if (a.l) parts.push('een lunch');
    if (a.o) parts.push('een ontbijt');
    if (!parts.length) return '';
    return `Om ${fmt(E.targets(p).kc)} kcal met normale porties te halen, staat er ${parts.join(' en ')} extra in je menu.`;
  }
  function renderMenu() {
    const p = prof(), t = E.targets(p), d = S.ui.day;
    $('variatie').value = p.variatie; $('mee').value = p.mee; $('restjes').checked = !!p.restjes;
    const add = addedText(p);
    $('directnote').innerHTML = (add ? `<div class="note" style="margin-bottom:14px"><p>${esc(add)} Wil je dat niet? Kies een lager doel of overleg met je coach.</p></div>` : '') + (nFav(p) < 3 ? `<div class="note" style="margin-bottom:14px"><b>${nFav(p) ? 'Gemaakt met je favorieten, aangevuld met onze basis' : 'Gemaakt met onze basisproducten'}</b><p>Dit menu past bij je doel en je voedingswensen. Kies je favoriete producten voor een menu met meer van wat jij lekker vindt.</p><button class="ghost" data-act="back2">Kies mijn favorieten</button></div>` : '');
    $('undo').disabled = !(p.undos && p.undos.length);
    if (S.flash) { const f = S.flash; S.flash = ''; setTimeout(() => toast(f), 50); }
    $('vdag').setAttribute('aria-pressed', S.ui.view === 'dag'); $('vweek').setAttribute('aria-pressed', S.ui.view === 'week');
    $('dayview').hidden = S.ui.view !== 'dag'; $('weekview').hidden = S.ui.view !== 'week';
    renderDays();
    if (S.ui.view === 'week') return renderWeek();
    const s = E.dayStatus(p.menu[d], p), x = s.x;
    const open = $('meters').querySelector('details[open]') ? ' open' : '';
    $('meters').innerHTML = meterRow('Calorieën ' + E.DAYS[d].toLowerCase(), x.kc, t.kc, 'kcal', true) + meterRow('Eiwit', x.p, t.pr, 'g', false) +
      `<details class="mmore"${open}><summary>Meer cijfers (koolhydraten, vet, vezels)</summary>` +
      meterRow('Koolhydraten', x.k, t.carb, 'g', false) + meterRow('Vet', x.v, t.fat, 'g', true) + meterRow('Vezels', x.f, t.fib, 'g', false, true) + '</details>';
    const w = [];
    if (s.kcOff) w.push(`Je zit ${fmt(Math.abs(s.dk))} kcal ${s.dk > 0 ? 'boven' : 'onder'} je doel.`);
    if (s.pLow) w.push(`Je haalt ${fmt(t.pr - x.p)} g eiwit te weinig.`);
    if (s.fibHigh) w.push(`Met ${fmt(x.f)} g vezels is dit veel. Ben je dat niet gewend, bouw het dan rustig op en drink genoeg water.`);
    $('daywarn').innerHTML = w.length ? `<div class="warn"><span>${w.join(' ')}</span><button data-act="fix">Porties aanpassen</button></div>` : '<div class="okmsg">Deze dag past bij je doel.</div>';
    $('mealsview').innerHTML = p.menu[d].map((m, mi) => {
      const mt = E.totals(m.items), rc = E.recipe(m, p.menu);
      return `<article class="meal${m.locked ? ' locked' : ''}"><small class="type">${m.type} · ${fmt(mt.kc)} kcal · ${fmt(mt.p)} g eiwit</small><h3>${esc(rc.title)}</h3>
      ${m.items.map((it, ii) => { const y = P[it.id], dis = m.locked ? 'disabled' : '', at = `data-m="${mi}" data-i="${ii}"`;
        return `<div class="item"><div><b><span class="dot" style="background:${CATCOL[y.c]}"></span>${esc(y.n)}</b><small>${amount(it)} · ${fmt(y.kc * it.g / 100)} kcal · ${fmt(y.p * it.g / 100)} g eiwit</small>${it.fix ? `<small class="fixed">Door jou ingesteld · <button class="linkbtn" data-act="qtyreset" ${at} ${dis}>terugzetten</button></small>` : ''}</div>
        <div class="iact"><span class="qty" role="group" aria-label="Hoeveelheid ${esc(y.n)}"><button class="small" data-act="qty" ${at} data-v="-1" aria-label="Minder ${esc(y.n)}" ${dis || (it.g <= E.amountStep(y, it.g) ? 'disabled' : '')}>−</button><button class="small" data-act="qty" ${at} data-v="1" aria-label="Meer ${esc(y.n)}" ${dis}>+</button></span><button class="small" data-act="swap" ${at} ${dis}>Ruil</button></div></div>`; }).join('')}
      ${rc.steps.length ? `<details><summary>Bereiding</summary><ol>${rc.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details>` : ''}
      <div class="mact"><button class="small" data-act="lock" data-m="${mi}" aria-pressed="${!!m.locked}">${m.locked ? 'Bewaard ✓' : 'Bewaren'}</button><button class="small ghost" data-act="regen-meal" data-m="${mi}" ${m.locked ? 'disabled' : ''}>Andere maaltijd</button></div></article>`;
    }).join('');
  }
  function renderWeek() {
    const p = prof();
    $('weekview').innerHTML = p.menu.map((day, d) => {
      const s = E.dayStatus(day, p);
      return `<article><div class="row between"><h3>${E.DAYS[d]}</h3><button class="small ghost" data-act="day" data-v="${d}">Open</button></div><small class="hint">${fmt(s.x.kc)} kcal · ${fmt(s.x.p)} g eiwit · ${fmt(s.x.f)} g vezels${s.kcOff || s.pLow ? ' · let op' : ''}</small>
      <ul>${day.map(m => `<li><small>${m.type}${m.locked ? ' · vastgezet' : ''}</small>${esc(E.recipe(m, p.menu).title)}</li>`).join('')}</ul></article>`;
    }).join('');
  }
  /* meerdere stappen terug (hoogstens 15) */
  function snapshotUndo() { const p = prof(); p.undos = (p.undos || []).concat(JSON.stringify(p.menu)).slice(-15); p.undo = true; }
  function undo() { const p = prof(); if (!(p.undos || []).length) return; let m; try { m = JSON.parse(p.undos.pop()); } catch (e) { m = null; } if (!menuOk(m)) { p.undo = p.undos.length > 0; toast('Dit kan niet meer worden teruggezet.', false); return; } p.menu = m; p.undo = p.undos.length > 0; renderMenu(); save(); toast('Laatste wijziging is teruggezet.', false); }
  /* korte melding onderin, met "Ongedaan maken" */
  let toastT = 0;
  function toast(msg, withUndo = true) {
    const el = $('toast'); if (!el) return;
    el.innerHTML = `<span>${esc(msg)}</span>${withUndo && prof().undos && prof().undos.length ? '<button class="small" data-act="undo">Ongedaan maken</button>' : ''}`;
    el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 6000);
  }

  /* swap */
  let SW = null;
  function openSwap(mi, ii) {
    SW = { mi, ii };
    const it = prof().menu[S.ui.day][mi].items[ii];
    const m = prof().menu[S.ui.day][mi];
    $('swaptitle').textContent = 'Wat wil je in plaats van ' + P[it.id].n.toLowerCase() + '?';
    $('sq').value = ''; $('swapnever').checked = false;
    $('swapdel').hidden = m.items.length < 2;
    renderAlts(); $('swap').showModal();
    if (matchMedia('(pointer:fine)').matches) $('sq').focus(); else $('swap').querySelector('h3').focus();
  }
  function renderAlts() {
    const p = prof(), it = p.menu[S.ui.day][SW.mi].items[SW.ii], x = P[it.id], q = $('sq').value.trim(), mode = $('smk').checked ? 'k' : 'g';
    const kc = x.kc * it.g / 100;
    const role = E.mealRole(p.menu[S.ui.day][SW.mi]);
    const base = ALL.filter(y => E.allowed(y, p) && y.id !== x.id);
    const fits = y => y.c === x.c && (y.r.includes(role) || x.c === 'g' || x.c === 'x');
    const list = q ? E.search(q, base.filter(y => y.r)).slice(0, MAXHITS) : base.filter(y => fits(y) && (!y.nv || p.fav.includes(y.id)))
      .sort((a, b) => ((p.fav.includes(b.id) || p.aanbevolen.includes(b.id)) - (p.fav.includes(a.id) || p.aanbevolen.includes(a.id))) || E.score(b) - E.score(a));
    $('alts').innerHTML = (q ? '' : '<p class="hint" style="margin:0">Producten die bij deze maaltijd passen. Zoek hierboven als je iets anders wilt.</p>') + (list.map(y => {
      const g = E.round(y, mode === 'k' ? kc / y.kc * 100 : it.g);
      return `<button class="alt" data-act="alt" data-id="${y.id}"><span><b>${esc(y.n)}</b><small>${fmt(g)} g · ${fmt(y.kc * g / 100)} kcal · ${fmt(y.p * g / 100)} g eiwit${p.fav.includes(y.id) ? ' · favoriet' : ''}${p.aanbevolen.includes(y.id) ? ' · coach' : ''}</small></span><span>Kies</span></button>`;
    }).join('') || '<p class="hint">Niets gevonden.</p>');
  }
  function doSwap(id) {
    const p = prof(), it = p.menu[S.ui.day][SW.mi].items[SW.ii];
    snapshotUndo();
    const oldId = it.id, never = $('swapnever').checked;
    if (never && !p.nooit.includes(oldId)) { p.nooit.push(oldId); p.fav = p.fav.filter(f => f !== oldId); }
    E.swapItem(p.menu, S.ui.day, SW.mi, SW.ii, id, $('smk').checked ? 'k' : 'g', p);
    const more = never ? E.replaceEverywhere(p.menu, oldId, id, p) : 0;
    $('swap').close(); save(); renderMenu();
    toast(`${P[oldId].n} is vervangen door ${P[id].n.toLowerCase()}${more ? ` (ook op ${more} andere plek${more > 1 ? 'ken' : ''} in je week)` : ''}.`);
  }
  function doRemove() {
    const p = prof(), it = p.menu[S.ui.day][SW.mi].items[SW.ii], n = P[it.id].n;
    snapshotUndo();
    if (!E.removeItem(p.menu, S.ui.day, SW.mi, SW.ii, p)) return;
    $('swap').close(); save(); renderMenu();
    toast(`${n} is weggelaten. De rest van je dag is aangevuld.`);
  }

  /* stap 4 */
  function renderShop() {
    const p = prof(), L = E.shopping(p.menu, p), by = {};
    L.forEach(r => (by[r.x.a] = by[r.x.a] || []).push(r));
    const n = L.filter(r => !p.have[r.id]).length;
    $('bsum').textContent = `${n} producten ${ACAD ? 'op je lijst' : 'gaan mee in de mand'}${L.length - n ? `, ${L.length - n} heb je al in huis` : ''}.` +
      (p.mee > 0 ? ` Inclusief het diner voor ${p.mee} mee-eter${p.mee > 1 ? 's' : ''}.` : '') + (ACAD ? '' : ' Met de knop hieronder kies je je supermarkt; afrekenen en een bezorgmoment kiezen doe je daarna in de app van die winkel.');
    $('shop').innerHTML = VP.AISLES.filter(a => by[a]).map(a => `<div class="panel"><h3>${esc(a)}</h3>${by[a].map(r => {
      const h = !!p.have[r.id], tx = shopText(r);
      const s = encodeURIComponent(r.x.n.replace(/\s*\(.*\)/, ''));
      return `<div class="li${h ? ' have' : ''}"><input type="checkbox" id="h-${r.id}" data-act="have" data-id="${r.id}" ${h ? 'checked' : ''}><label for="h-${r.id}" style="margin:0;font-weight:400"><b style="font-weight:600">${esc(tx.main)}</b><small>${esc(tx.sub)}</small></label>${ACAD ? '<span></span>' : `<span><a href="https://www.ah.nl/zoeken?query=${s}">AH</a> · <a href="https://www.jumbo.com/zoeken/?searchTerms=${s}">Jumbo</a></span>`}</div>`;
    }).join('')}</div>`).join('');
  }
  function listText() {
    const p = prof();
    return `Boodschappen weekmenu (${S.brand.naam})\n` + E.shopping(p.menu, p).filter(r => !p.have[r.id]).map(r => '- ' + shopText(r).main).join('\n');
  }
  /* PDF: weekmenu (met boodschappenlijst achteraan) of alleen de lijst. jsPDF laden we pas bij de eerste klik. */
  const laad = src => new Promise((ok, nee) => { const el = document.createElement('script'); el.src = src; el.onload = ok; el.onerror = nee; document.head.appendChild(el); });
  let pdfKlaar = null;
  function pdfData(p) {
    const t = E.targets(p), L = E.shopping(p.menu, p).filter(r => !p.have[r.id]), by = {};
    L.forEach(r => (by[r.x.a] = by[r.x.a] || []).push(r));
    const datum = new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
    return {
      merk: S.brand.naam || MERK,
      doel: `Doel ${fmt(t.kc)} kcal en ${t.pr} g eiwit per dag`,
      dagen: p.menu.map((day, d) => {
        const s = E.dayStatus(day, p);
        return { naam: E.DAYS[d], sub: `Deze dag: ${fmt(s.x.kc)} kcal · ${fmt(s.x.p)} g eiwit · ${fmt(s.x.f)} g vezels`,
          maaltijden: day.map(m => { const mt = E.totals(m.items), rc = E.recipe(m, p.menu);
            return { kop: `${m.type.toUpperCase()} · ${fmt(mt.kc)} kcal · ${fmt(mt.p)} g eiwit`, titel: rc.title, items: m.items.map(it => `${P[it.id].n}: ${amount(it)}`), stappen: rc.steps }; }) };
      }),
      lijstSub: `${L.length} producten voor 7 dagen${p.mee > 0 ? `, inclusief het diner voor ${p.mee} mee-eter${p.mee > 1 ? 's' : ''}` : ''}`,
      lijst: VP.AISLES.filter(a => by[a]).map(a => ({ afdeling: a, items: by[a].map(r => { const tx = shopText(r); return { tekst: tx.main, sub: tx.sub }; }) })),
      voet: `${S.brand.naam || MERK} · gemaakt op ${datum} · gemiddelde waarden, geen medisch advies · bron o.a. NEVO 2025 (RIVM)`
    };
  }
  function pdf(wat, b) {
    const p = prof(); if (!p.menu) return;
    const oud = b.textContent; b.disabled = true; b.textContent = 'PDF maken...';
    pdfKlaar = pdfKlaar || laad('js/vendor/jspdf.umd.min.js').then(() => laad('js/pdf.js'));
    const naam = wat === 'lijst' ? 'boodschappenlijst.pdf' : 'weekmenu.pdf';
    /* binnen claude.ai mag een pagina zelf niets downloaden: daar loopt het via de downloads-capability */
    const dl = window.claude && window.claude.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
    pdfKlaar.then(() => dl).then(d => {
      const doc = VP.pdf.maak(window.jspdf.jsPDF, pdfData(p), wat);
      if (!d) { doc.save(naam); return; }
      return d.save({ filename: naam, data: doc.output('blob') });
    }).then(() => { b.textContent = 'Gedownload'; })
      .catch(e => { if (!e || !e.code) pdfKlaar = null; b.textContent = e && e.code === 'declined' ? 'Niet opgeslagen' : 'Downloaden lukt niet, probeer opnieuw'; })
      .finally(() => setTimeout(() => { b.disabled = false; b.textContent = oud; }, 2200));
  }
  /* Winkelmand-flow (demo): kies supermarkt → producten koppelen aan verpakkingen → mandje vullen → afrekenen in de winkel-app.
     Echte koppeling volgt via een partner (Picnic, of AH en Jumbo via een receptkoppeling); zie docs/SUPERMARKT-ROUTE.md en docs/PJOTTER-BACKEND.md. */
  const STORES = [
    { id: 'picnic', naam: 'Picnic', sub: 'Gratis thuisbezorgd, kies daarna je bezorgmoment', app: 'de Picnic-app', moment: 'een bezorgmoment' },
    { id: 'ah', naam: 'Albert Heijn', sub: 'Bezorgen of ophalen bij een AH-punt', app: 'de AH-app', moment: 'een bezorg- of ophaalmoment' },
    { id: 'jumbo', naam: 'Jumbo', sub: 'Bezorgen of ophalen bij een Jumbo', app: 'de Jumbo-app', moment: 'een bezorg- of ophaalmoment' }
  ];
  let PK = null;
  function picnic() {
    PK = { stap: 0, store: null };
    drawBasket(); $('pdlg').showModal(); $('ptitle').focus();
  }
  function drawBasket() {
    const p = prof(), L = E.shopping(p.menu, p).filter(r => !p.have[r.id]);
    const st = STORES.find(x => x.id === PK.store);
    if (PK.stap === 0) {
      $('pbody').innerHTML = `<p>Bij welke supermarkt doe je je boodschappen? Je ${L.length} producten gaan in één keer in je mandje.</p>
        <div class="stores">${STORES.map(x => `<button data-act="pstore" data-v="${x.id}"><b>${x.naam}</b><small>${x.sub}</small></button>`).join('')}</div>`;
      return;
    }
    if (PK.stap === 1) {
      const packs = L.reduce((a, r) => a + r.packs, 0);
      $('pbody').innerHTML = `<p><b>Zo komt het in je mandje bij ${st.naam}.</b> We rekenen je hoeveelheden om naar wat de winkel verkoopt.</p>
        <div class="match">${L.map(r => { const pk = r.x.pk >= 1000 ? (r.x.pk / 1000).toLocaleString('nl-NL') + ' kg' : r.x.pk + ' g';
          return `<div><span>${esc(r.x.n.replace(/\s*\(.*\)/, ''))}<small>je gebruikt ${fmt(r.g)} g → verpakking van ${pk}</small></span><b>${r.packs}×</b></div>`; }).join('')}</div>
        <p class="hint">${packs} verpakkingen. Wat je al in huis hebt, staat er niet tussen. Welk merk het precies wordt, kies je straks zelf in ${st.app}.</p>
        <div class="row"><button class="pri" data-act="pfill">Zet in mijn mandje bij ${st.naam}</button><button class="ghost" data-act="pback">Andere supermarkt</button></div>`;
      return;
    }
    const steps = [`Verbinden met ${st.naam}`, `${L.length} producten opzoeken in het assortiment`, `${L.reduce((a, r) => a + r.packs, 0)} verpakkingen in je mandje zetten`, `Klaar: open ${st.app}, kies ${st.moment} en reken af`];
    const k = PK.stap - 2;
    $('pbody').innerHTML = `<ol class="progress">${steps.map((s, i) => `<li class="${i < k ? 'done' : i === k ? 'now' : ''}">${s}${i < k ? ' (klaar)' : ''}</li>`).join('')}</ol>` +
      (k >= steps.length - 1 ? `<div class="okmsg">Zo staan je weekboodschappen straks in één keer in je mandje bij ${st.naam}.</div><p class="hint">Demo: er is nog niets naar ${esc(st.naam)} gestuurd. De echte koppeling volgt via een samenwerking met de supermarkt. Gebruik tot die tijd "Kopieer lijst" of de PDF.</p><div class="row" style="margin-top:12px"><button class="pri" data-act="close">Klaar</button></div>` : '');
    if (k < steps.length - 1) setTimeout(() => { if (PK && PK.stap === k + 2 && $('pdlg').open) { PK.stap++; drawBasket(); } }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 750);
  }

  /* ================= COACH ================= */
  function code(p) {
    const o = { coach: S.brand.naam, naam: p.naam.replace(/\s*\(voorbeeld\)/, ''), kcal: p.kcal, kg: p.kg, act: p.act, struct: E.struct(p), wensen: p.wensen, aanbevolen: p.aanbevolen, nooit: p.nooit, variatie: p.variatie, restjes: p.restjes, mee: p.mee, locks: p.locks, notitie: p.notitie };
    return 'VP1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  }
  function importCode(str) {
    const s = String(str || '').trim();
    if (!s.startsWith('VP1.')) throw new Error('code');
    const o = JSON.parse(decodeURIComponent(escape(atob(s.slice(4)))));
    const p = newProfile({ naam: String(o.naam || 'Mijn plan').slice(0, 60) + ' (via coach)', viaCoach: true });
    ['kcal', 'kg'].forEach(k => { if (Number.isFinite(+o[k])) p[k] = +o[k]; });
    if (E.ACT[o.act]) p.act = o.act;
    if (o.struct) p.struct = { o: o.struct.o !== false, l: o.struct.l !== false, d: o.struct.d !== false, s: Math.max(0, Math.min(3, +o.struct.s || 0)) };
    else if (o.meals) p.struct = E.struct({ meals: o.meals });
    E.WENSEN.forEach(([k]) => p.wensen[k] = !!(o.wensen && o.wensen[k]));
    p.aanbevolen = (o.aanbevolen || []).filter(id => P[id]); p.nooit = (o.nooit || []).filter(id => P[id]);
    if (['laag', 'normaal', 'hoog'].includes(o.variatie)) p.variatie = o.variatie;
    p.restjes = !!o.restjes; p.mee = Math.max(0, Math.min(6, +o.mee || 0));
    p.locks = { doel: !!(o.locks && o.locks.doel), meals: !!(o.locks && o.locks.meals), wensen: !!(o.locks && o.locks.wensen) };
    p.notitie = String(o.notitie || '').slice(0, 500);
    S.profiles[p.id] = p; S.order.push(p.id); S.active = p.id;
    return p;
  }

  function renderCoach() {
    $('brand-naam').value = S.brand.naam; $('brand-kleur').value = S.brand.kleur;
    const cs = clients();
    const withMenu = cs.filter(c => c.menu).length;
    $('coachkpi').innerHTML = [['Klanten', cs.length], ['Met weekmenu', withMenu], ['Sjablonen', TEMPLATES.length]].map(([a, b]) => `<div><small>${a}</small><strong>${b}</strong></div>`).join('');
    if (!S.profiles[S.coachSel] || S.coachSel === 'me') S.coachSel = cs[0] ? cs[0].id : null;
    renderClientList();
    renderEditor();
  }
  function renderClientList() {
    $('clients').innerHTML = clients().map(c => {
      const t = E.targets(c), w = E.WENSEN.filter(([k]) => c.wensen[k]).map(([, n]) => n);
      return `<button class="client" data-act="selclient" data-id="${esc(c.id)}" aria-pressed="${c.id === S.coachSel}"><b>${esc(c.naam)}</b><small>${fmt(t.kc)} kcal · ${t.pr} g eiwit · ${mealTxt(c)}${w.length ? ' · ' + esc(w.join(', ')) : ''}</small><br><small>${c.menu ? 'Weekmenu gemaakt' : 'Nog geen weekmenu'}${c.template ? ' · ' + esc((TEMPLATES.find(x => x.id === c.template) || {}).naam || '') : ''}</small></button>`;
    }).join('') || '<p class="hint">Nog geen klanten.</p>';
  }
  function renderEditor() {
    const c = S.profiles[S.coachSel];
    if (!c) { $('editor').innerHTML = '<p class="hint">Maak een klant aan om te beginnen.</p>'; return; }
    const t = E.targets(c);
    const sel = (id, opts, v) => `<select id="${id}">${opts.map(([a, b]) => `<option value="${a}" ${String(v) === String(a) ? 'selected' : ''}>${b}</option>`).join('')}</select>`;
    let week = '';
    if (c.menu) {
      const st = c.menu.map(d => E.dayStatus(d, c)), mx = Math.max(t.kc * 1.1, ...st.map(s => s.x.kc));
      week = `<div class="f"><label>Weekmenu van ${esc(c.naam)}</label><div class="minibars">${st.map(s => `<i class="${s.kcOff || s.pLow ? 'w' : ''}" style="height:${s.x.kc / mx * 100}%" title="${fmt(s.x.kc)} kcal"></i>`).join('')}</div><div class="minilabels">${E.DAYS.map(d => `<span>${d.slice(0, 2)}</span>`).join('')}</div><p class="hint">Gemiddeld ${fmt(st.reduce((a, s) => a + s.x.kc, 0) / 7)} kcal en ${fmt(st.reduce((a, s) => a + s.x.p, 0) / 7)} g eiwit per dag.</p></div>`;
    }
    $('editor').innerHTML = `
      <div class="row between"><h2 style="font-size:26px">${esc(c.naam)}</h2><div class="row"><button class="pri small" data-act="openas">Open als klant</button></div></div>
      <label class="f">Start met een sjabloon</label>
      <div class="tpl">${TEMPLATES.map(x => `<button data-act="tpl" data-v="${x.id}" aria-pressed="${c.template === x.id}"><b>${x.naam}</b><small>${x.tekst}</small></button>`).join('')}</div>
      <div class="grid2" style="margin-top:6px">
        <div>
          <label for="ce-naam" class="f">Naam</label><input id="ce-naam" value="${esc(c.naam)}" autocomplete="off">
          <label for="ce-kcal" class="f">Caloriedoel</label><input id="ce-kcal" type="number" value="${c.kcal}" min="${E.KCAL_MIN}" max="${E.KCAL_MAX}" step="50">
          <label for="ce-kg" class="f">Streefgewicht (kg, voor het eiwitdoel)</label><input id="ce-kg" type="number" value="${c.kg}">
          <label for="ce-act" class="f">Beweegniveau</label>${sel('ce-act', Object.entries(E.ACT).map(([k, v]) => [k, `${v} (${k.replace('.', ',')} g/kg)`]), c.act)}
          <label class="f">Hoofdmaaltijden</label>
          <div class="row chips"><label><input type="checkbox" id="ce-o" ${E.struct(c).o !== false ? 'checked' : ''}> Ontbijt</label><label><input type="checkbox" id="ce-l" ${E.struct(c).l !== false ? 'checked' : ''}> Lunch</label><label><input type="checkbox" id="ce-d" ${E.struct(c).d !== false ? 'checked' : ''}> Diner</label></div>
          <label for="ce-s" class="f">Tussendoortjes</label>${sel('ce-s', [['0', 'Geen'], ['1', '1 (middag)'], ['2', '2 (ochtend en middag)'], ['3', '3 (ook avond)']], String(E.struct(c).s))}
          <p class="hint">${fmt(t.kc)} kcal · ${t.pr} g eiwit (${t.proteinPct}%) · ${t.carb} g koolhydraten · ${t.fat} g vet${t.proteinPct > 40 ? ' · eiwit erg hoog, reken met streefgewicht' : ''}</p>
        </div>
        <div>
          <label class="f">Voedingswensen</label>
          <div class="row chips">${E.WENSEN.map(([k, n]) => `<label><input type="checkbox" data-ce="wens" data-v="${k}" ${c.wensen[k] ? 'checked' : ''}> ${n}</label>`).join('')}</div>
          <label for="ce-var" class="f">Variatie</label>${sel('ce-var', [['laag', 'Weinig, makkelijk voorkoken'], ['normaal', 'Normaal'], ['hoog', 'Veel afwisseling']], c.variatie)}
          <div class="row chips f"><label><input type="checkbox" id="ce-rest" ${c.restjes ? 'checked' : ''}> Diner als lunch volgende dag</label></div>
          <label for="ce-mee" class="f">Mee-eters bij diner</label><input id="ce-mee" type="number" min="0" max="6" value="${c.mee}">
          <label class="f">Wat mag de klant zelf aanpassen?</label>
          <div class="row chips">
            <label><input type="checkbox" data-ce="lock" data-v="doel" ${c.locks.doel ? 'checked' : ''}> Doel vast</label>
            <label><input type="checkbox" data-ce="lock" data-v="meals" ${c.locks.meals ? 'checked' : ''}> Maaltijden vast</label>
            <label><input type="checkbox" data-ce="lock" data-v="wensen" ${c.locks.wensen ? 'checked' : ''}> Wensen vast</label>
          </div>
        </div>
      </div>
      <label for="ce-note" class="f">Notitie voor je klant</label><textarea id="ce-note" maxlength="500">${esc(c.notitie)}</textarea>
      <label class="f">Producten: aanbevolen en uitgesloten</label>
      <p class="hint">${c.aanbevolen.length} aanbevolen · ${c.nooit.length} nooit. Aanbevolen producten vormen de basis van het menu; de klant kan eigen favorieten toevoegen.</p>
      <input id="ce-q" type="search" placeholder="Zoek product om toe te voegen" value="${esc(S.ui.cq)}" autocomplete="off" aria-label="Zoek product voor klant">
      <div class="setlist" id="setlist"></div>
      ${week}
      <label class="f">Koppelcode voor je klant</label>
      <p class="hint">In de echte versie krijgt je klant een uitnodigingslink. In deze demo kopieer je de code en plakt de klant hem bij stap 1.</p>
      <div class="row"><input id="ce-code" readonly value="${esc(code(c))}" style="flex:1 1 220px" aria-label="Koppelcode"><button class="small" data-act="copycode">Kopieer</button></div>
      <div class="row f"><button class="ghost small" data-act="delclient" id="delbtn">Klant verwijderen</button></div>`;
    renderSetList();
  }
  function renderSetList() {
    const c = S.profiles[S.coachSel]; if (!c) return;
    const q = S.ui.cq.trim();
    const list = q ? E.search(q) : ALL.filter(x => c.aanbevolen.includes(x.id) || c.nooit.includes(x.id));
    $('setlist').innerHTML = list.slice(0, 60).map(x => `<div class="setrow"><span><span class="dot" style="background:${CATCOL[x.c]}"></span>${esc(x.n)}${E.allowed(x, { wensen: c.wensen }) ? '' : ' <small class="hint">(past niet bij wensen)</small>'}</span><button class="small" data-act="ce-rec" data-id="${x.id}" aria-pressed="${c.aanbevolen.includes(x.id)}">Aanbevolen</button><button class="small" data-act="ce-never" data-id="${x.id}" aria-pressed="${c.nooit.includes(x.id)}">Nooit</button></div>`).join('')
      || '<p class="hint">Zoek een product, of kies hierboven een sjabloon.</p>';
  }
  function readEditor() {
    const c = S.profiles[S.coachSel]; if (!c) return;
    c.naam = $('ce-naam').value.slice(0, 60) || 'Klant';
    c.kcal = E.clampKcal(+$('ce-kcal').value || c.kcal); c.kg = +$('ce-kg').value || c.kg;
    c.act = $('ce-act').value; c.variatie = $('ce-var').value;
    c.struct = { o: $('ce-o').checked, l: $('ce-l').checked, d: $('ce-d').checked || (!$('ce-o').checked && !$('ce-l').checked), s: +$('ce-s').value };
    c.restjes = $('ce-rest').checked; c.mee = Math.max(0, Math.min(6, +$('ce-mee').value || 0));
    c.notitie = $('ce-note').value.slice(0, 500);
    document.querySelectorAll('[data-ce=wens]').forEach(el => c.wensen[el.dataset.v] = el.checked);
    document.querySelectorAll('[data-ce=lock]').forEach(el => c.locks[el.dataset.v] = el.checked);
    c.menu = null; c.undo = null;
    $('ce-code').value = code(c);
    renderClientList(); save();
  }

  /* ================= render ================= */
  function render() {
    applyBrand(); renderHeader();
    const coach = S.role === 'coach';
    $('coach').hidden = !coach;
    [1, 2, 3, 4].forEach(i => $('s' + i).hidden = coach || i !== S.ui.step);
    if (coach) { renderCoach(); renderBar(); save(); return; }
    document.querySelectorAll('#steps button').forEach(b => { const i = +b.dataset.v; b.setAttribute('aria-current', i === S.ui.step ? 'step' : 'false'); b.disabled = !canGo(i); });
    document.title = `${STEPNAME[S.ui.step]} · ${ACAD ? 'Jouw weekmenu' : 'Weekmenu naar winkelmand'}`;
    if (S.ui.step === 1) bindGoal();
    if (S.ui.step === 2) { $('q').value = S.ui.q; renderProds(); }
    if (S.ui.step >= 3 && !prof().menu) { const p = prof(); p.menu = E.buildWeek(p, p.salt); }
    if (S.ui.step === 3) renderMenu();
    if (S.ui.step === 4) renderShop();
    renderBar(); save();
  }

  const clip = t => { try { return navigator.clipboard.writeText(t); } catch (e) { return Promise.reject(e); } };

  /* ================= invoer ================= */
  /* na een klik wordt vaak een lijst opnieuw getekend: zet de focus terug op dezelfde knop (toetsenbord en schermlezer) */
  const FOCUS_KEYS = ['act', 'v', 'id', 'm', 'i', 'd'];
  function refocus(b) {
    if (!b || document.body.contains(b) || document.activeElement && document.activeElement !== document.body) return;
    const sel = '[data-act]' + FOCUS_KEYS.filter(k => b.dataset[k] !== undefined).map(k => `[data-${k}="${CSS.escape(b.dataset[k])}"]`).join('');
    const n = document.querySelector(sel); if (n && !n.disabled && n.offsetParent) n.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && e.detail === 0 || b && b.matches(':focus-visible')) setTimeout(() => refocus(b), 0); }, true);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const p = prof(), a = b.dataset.act, v = b.dataset.v, id = b.dataset.id;
    switch (a) {
      case 'role': S.role = v; if (v === 'coach' && S.active !== 'me') S.coachSel = S.active; render(); break;
      case 'go': go(+v); break;
      case 'tomenu': go(3); break;
      case 'direct': markStale(p); p.direct = true; go(3); break;
      case 'back2': go(2); break;
      case 'cat': S.ui.cat = v; S.ui.q = ''; $('q').value = ''; renderProds(); break;
      case 'fav': p.fav = p.fav.includes(id) ? p.fav.filter(x => x !== id) : [...p.fav, id]; p.nooit = p.nooit.filter(x => x !== id); markStale(p); renderProds(); save(); break;
      case 'never': p.nooit = p.nooit.includes(id) ? p.nooit.filter(x => x !== id) : [...p.nooit, id]; p.fav = p.fav.filter(x => x !== id); markStale(p); renderProds(); save(); break;
      case 'autopick': p.fav = E.autopick(p); markStale(p); renderProds(); save(); break;
      case 'opencalc': p.kmode = 'calc'; $('km-calc').checked = true; showCalc(); save(); $('calcbox').open = true; $('calcbox').scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
      case 'usecalc': { const r = E.tdee(p.calc); if (!r) break; p.kcal = r.kcal; $('kcal').value = r.kcal;
        if (!p.kg) { const g = goalKgFor(p.calc); if (g) { p.kg = g; $('kg').value = String(g).replace('.', ','); } }
        markStale(p); renderMacros(); showKcalMsg(false); save();
        $('kcal').closest('.panel').scrollIntoView({ behavior: 'smooth', block: 'start' }); $('kcal').focus({ preventScroll: true }); break; }
      case 'usegoalkg': p.kg = +b.dataset.v; $('kg').value = p.kg; markStale(p); renderMacros(); renderCalc(); save(); break;
      case 'openadd': $('addbox').open = true; $('np-n').value = S.ui.q; $('addbox').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('np-n').focus({ preventScroll: true }); break;
      case 'npkj': $('np-kc').value = Math.round(+$('np-kc').value / 4.184); $('np-msg').textContent = 'Omgezet naar kcal. Klik nu op Toevoegen.'; break;
      case 'addprod': {
        const num = i => Math.max(0, +String($(i).value).replace(',', '.') || 0);
        const n = $('np-n').value.trim(), c = $('np-c').value, kc = num('np-kc'), pr = num('np-p'), k = num('np-k'), v = num('np-v'), fi = num('np-f');
        if (!n || !kc) { $('np-msg').textContent = 'Vul minimaal een naam en de kcal per 100 g in.'; break; }
        if (pr + k + v > 100) { $('np-msg').textContent = 'Eiwit, koolhydraten en vet samen kunnen niet meer dan 100 g zijn.'; break; }
        /* kcal en macro's moeten ongeveer kloppen (4-4-9, vezels 2). Veel te hoog? Dan is vaak kJ ingevuld. */
        const calc = pr * 4 + k * 4 + v * 9 + fi * 2;
        if (calc > 0 && !b.dataset.force) {
          const ratio = kc / calc;
          if (ratio > 3.4 && ratio < 5) { $('np-msg').innerHTML = `Je vulde ${fmt(kc)} in. Dat lijkt kJ (kilojoule). In kcal is dat ongeveer ${fmt(kc / 4.184)}. <button class="linkbtn" data-act="npkj">Zet om naar ${fmt(kc / 4.184)} kcal</button>`; break; }
          if (ratio < .75 || ratio > 1.35) { $('np-msg').innerHTML = `De kcal (${fmt(kc)}) passen niet goed bij eiwit, koolhydraten en vet (samen ongeveer ${fmt(calc)} kcal). Kijk het etiket nog eens na. <button class="linkbtn" data-act="addprod" data-force="1">Toch toevoegen</button>`; break; }
        }
        const u = Math.round(num('np-u')), un = $('np-un').value.trim().toLowerCase().replace(/[^a-zà-ÿ' -]/g, '').slice(0, 16) || 'stuk';
        if (u && (u < 2 || u > 1000)) { $('np-msg').textContent = 'Vul bij "1 stuk weegt" een gewicht tussen 2 en 1000 g in, of laat het leeg.'; break; }
        /* per stuk (eiwitreep, shake, koek): dat is een tussendoortje, geen broodbeleg of avondeten */
        const roles = u && (c === 'p' || c === 'k') && !/brood|wrap|pita|bol\b|broodje/i.test(n) ? 's' : { p: 'bld', k: 'bld', v: 'bd', g: 'ld', f: 'os', x: 'd', t: 'b' }[c];
        let fl = 'B' + [...document.querySelectorAll('#np-al input:checked')].map(x => x.value).join('');
        if (/[XF]/.test(fl) && !fl.includes('V')) fl += 'V';
        if (fl.includes('P') && !fl.includes('N')) fl += 'N';
        if (fl.includes('M')) fl += 'Z';
        const o = { id: 'eigen-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n: n.slice(0, 50), c, r: roles, kc, p: pr, k, v, f: fi, pk: 500, a: 'Eigen producten', fl, dp: c === 'v' || c === 'x' || c === 't' ? 15 : 0, mx: c === 'p' ? 250 : 0, prep: 'koud', al: '', u: u || 0, un: u ? un : '' };
        /* per stuk: hoogstens 3 stuks per eetmoment (bij lichte stukjes, zoals een cracker, meer) */
        if (u) o.mx = u >= 30 ? u * 3 : u * 8;
        S.custom = (S.custom || []).concat(o); VP.addProduct(o);
        p.fav.push(o.id); markStale(p);
        ['np-n', 'np-kc', 'np-p', 'np-k', 'np-v', 'np-f', 'np-u', 'np-un'].forEach(i => $(i).value = '');
        document.querySelectorAll('#np-al input').forEach(x => { x.checked = false; });
        if (!E.allowed(VP.P[o.id], p)) { p.fav = p.fav.filter(f => f !== o.id); $('np-msg').textContent = `${o.n} is opgeslagen, maar past niet bij je voedingswensen. Daarom komt het niet in je menu.`; renderProds(); save(); break; }
        $('np-msg').textContent = `${o.n} staat nu in je favorieten.`; S.ui.q = o.n; $('q').value = o.n; renderProds(); save(); break;
      }
      case 'import':
        try { importCode($('code').value); $('code').value = ''; S.ui.step = 1; render(); }
        catch (err) { $('codemsg').textContent = 'Deze code werkt niet. Vraag je coach om een nieuwe.'; }
        break;
      case 'day': S.ui.day = +v; S.ui.view = 'dag'; renderMenu(); save(); break;
      case 'view': S.ui.view = v; renderMenu(); save(); break;
      case 'swap': openSwap(+b.dataset.m, +b.dataset.i); break;
      case 'qty': { /* hoeveelheid zelf instellen: 1 stuk of 1 keukenmaat erbij of eraf; de rest van de dag stuurt bij */
        const mi = +b.dataset.m, ii = +b.dataset.i, it = p.menu[S.ui.day][mi].items[ii], y = P[it.id];
        snapshotUndo();
        E.setAmount(p.menu, S.ui.day, mi, ii, it.g + E.amountStep(y, it.g) * +v, p);
        const now = p.menu[S.ui.day][mi].items[ii];
        renderMenu(); save();
        $('qtymsg').textContent = `${y.n}: ${amount(now)}. De andere porties van ${E.DAYS[S.ui.day].toLowerCase()} zijn aangepast.`;
        toast(`${y.n}: ${amount(now)}. De rest van je dag is aangepast.`);
        const nb = document.querySelector(`[data-act="qty"][data-m="${mi}"][data-i="${ii}"][data-v="${v}"]`); if (nb && !nb.disabled) nb.focus();
        break; }
      case 'qtyreset': { snapshotUndo(); delete p.menu[S.ui.day][+b.dataset.m].items[+b.dataset.i].fix; E.fixDay(p.menu, S.ui.day, p); renderMenu(); save(); break; }
      case 'alt': doSwap(id); break;
      case 'lock': { const m = p.menu[S.ui.day][+b.dataset.m]; m.locked = !m.locked; renderMenu(); save(); break; }
      case 'regen-meal': snapshotUndo(); E.regenerateMeal(p.menu, S.ui.day, +b.dataset.m, p, ++p.salt * 7 + 1); renderMenu(); save(); break;
      case 'regen-day': snapshotUndo(); E.regenerateDay(p.menu, S.ui.day, p, ++p.salt * 7 + 3); renderMenu(); save(); break;
      case 'regen-week': snapshotUndo(); p.salt++; p.have = {}; p.menu = E.buildWeek(p, p.salt, p.menu); renderMenu(); save(); toast('Je hebt een nieuw weekmenu. Bewaarde maaltijden zijn gebleven.'); break;
      case 'fix': snapshotUndo(); E.fixDay(p.menu, S.ui.day, p); renderMenu(); save(); break;
      case 'undo': undo(); break;
      case 'swapdel': doRemove(); break;
      case 'have': p.have[id] = b.checked; save(); renderShop(); break;
      case 'picnic': picnic(); break;
      case 'pstore': PK.store = b.dataset.v; PK.stap = 1; drawBasket(); break;
      case 'pback': PK.stap = 0; drawBasket(); break;
      case 'pfill': PK.stap = 2; drawBasket(); break;
      case 'pdf': pdf(v, b); break;
      case 'copy': clip(listText()).then(() => { b.textContent = 'Gekopieerd'; }, () => { b.textContent = 'Kopiëren lukt hier niet'; }).finally(() => setTimeout(() => b.textContent = 'Kopieer lijst', 2000)); break;
      case 'close': b.closest('dialog').close(); break;
      /* coach */
      case 'selclient': S.coachSel = id; S.ui.cq = ''; renderClientList(); renderEditor(); save(); break;
      case 'newclient': { const c = newProfile({ viaCoach: true, locks: { doel: true, meals: false, wensen: false } }); applyTemplate(c, 'basis'); S.profiles[c.id] = c; S.order.push(c.id); S.coachSel = c.id; renderCoach(); save(); $('ce-naam').focus(); $('ce-naam').select(); break; }
      case 'tpl': { const c = S.profiles[S.coachSel]; applyTemplate(c, v); renderEditor(); renderClientList(); save(); break; }
      case 'ce-rec': { const c = S.profiles[S.coachSel]; c.aanbevolen = c.aanbevolen.includes(id) ? c.aanbevolen.filter(x => x !== id) : [...c.aanbevolen, id]; c.nooit = c.nooit.filter(x => x !== id); c.menu = null; renderSetList(); $('ce-code').value = code(c); save(); break; }
      case 'ce-never': { const c = S.profiles[S.coachSel]; c.nooit = c.nooit.includes(id) ? c.nooit.filter(x => x !== id) : [...c.nooit, id]; c.aanbevolen = c.aanbevolen.filter(x => x !== id); c.fav = c.fav.filter(x => x !== id); c.menu = null; renderSetList(); $('ce-code').value = code(c); save(); break; }
      case 'openas': S.active = S.coachSel; S.role = 'klant'; S.ui.step = 1; S.ui.cat = 'coach'; render(); break;
      case 'copycode': clip($('ce-code').value).then(() => { b.textContent = 'Gekopieerd'; }, () => { $('ce-code').select(); b.textContent = 'Selecteer en kopieer'; }).finally(() => setTimeout(() => b.textContent = 'Kopieer', 2000)); break;
      case 'delclient':
        if (b.dataset.sure) { delete S.profiles[S.coachSel]; S.order = S.order.filter(x => x !== S.coachSel); if (S.active === S.coachSel) S.active = 'me'; S.coachSel = null; renderCoach(); save(); }
        else { b.dataset.sure = '1'; b.textContent = 'Zeker weten? Klik nogmaals'; }
        break;
    }
  });

  /* velden stap 1 */
  ['kcal', 'kg'].forEach(i => $(i).addEventListener('input', readGoal));
  $('kcalkeuze').addEventListener('change', e => { const p = prof(); p.kmode = e.target.value; showCalc(); save(); if (p.kmode === 'weet') $('kcal').focus(); });
  document.querySelectorAll('#s1 input[name=act], #s1 input[name=snacks], #mainmeals input').forEach(el => el.addEventListener('change', readGoal));
  /* TDEE-calculator */
  ['c-age', 'c-cm', 'c-kg'].forEach(i => $(i).addEventListener('input', readCalc));
  $('c-pal').addEventListener('change', readCalc);
  document.querySelectorAll('#calcbox input[type=radio]').forEach(el => el.addEventListener('change', readCalc));
  /* eigen product */
  $('np-c').innerHTML = VP.CATS.map(([c, n]) => `<option value="${c}">${n}</option>`).join('');
  $('wensen').addEventListener('change', e => {
    const others = E.WENSEN.map(([k]) => $('w-' + k));
    if (e.target.id === 'w-geen') { if (e.target.checked) others.forEach(el => { el.checked = false; }); else if (!others.some(el => el.checked)) e.target.checked = true; }
    else $('w-geen').checked = !others.some(el => el.checked);
    readGoal();
  });
  $('profsel').addEventListener('change', e => { S.active = e.target.value; S.ui.day = 0; S.ui.cat = prof().aanbevolen.length ? 'coach' : 'p'; if (!canGo(S.ui.step)) S.ui.step = 1; render(); });
  $('q').addEventListener('input', e => { S.ui.q = e.target.value; renderProds(); });
  /* menu-instellingen */
  $('variatie').addEventListener('change', e => { const p = prof(); p.variatie = e.target.value; snapshotUndo(); p.menu = E.buildWeek(p, p.salt, p.menu); renderMenu(); save(); });
  $('restjes').addEventListener('change', e => { const p = prof(); p.restjes = e.target.checked; snapshotUndo(); p.menu = E.buildWeek(p, p.salt, p.menu); renderMenu(); save(); });
  $('mee').addEventListener('change', e => { const v = Math.max(0, Math.min(6, Math.round(+e.target.value || 0))); prof().mee = v; e.target.value = v; save(); });
  /* swap */
  $('sq').addEventListener('input', renderAlts);
  $('swapmode').addEventListener('change', e => { if (e.target.name === 'sm') renderAlts(); });
  /* coach */
  $('brand-naam').addEventListener('input', e => { S.brand.naam = e.target.value.slice(0, 60); applyBrand(); save(); });
  $('brand-kleur').addEventListener('input', e => { S.brand.kleur = e.target.value; applyBrand(); save(); });
  $('editor').addEventListener('input', e => {
    if (e.target.id === 'ce-q') { S.ui.cq = e.target.value; renderSetList(); return; }
    if (e.target.id === 'ce-code') return;
    readEditor();
  });
  $('editor').addEventListener('change', e => { if (e.target.matches('select,input[type=checkbox]')) { readEditor(); renderEditor(); } });

  /* export van de boodschappenlijst (Markdown) */
  addEventListener('claude:export', e => {
    const p = prof(); if (!p.menu) return;
    e.detail.setRows('#shop', E.shopping(p.menu, p).map(r => ({ Product: r.x.n, Aantal: r.packs, 'Nodig (g)': Math.round(r.g), Afdeling: r.x.a, 'In huis': p.have[r.id] ? 'ja' : 'nee' })));
  });

  /* ---------- start ---------- */
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => S);
  const start = d => {
    load(d);
    const p = prof();
    /* oude profielen hadden standaard 1800 kcal ingevuld: die houden we */
    if (S.role !== 'coach' && p.menu && S.ui.step >= 3 && !d) setTimeout(() => toast('Welkom terug. Je weekmenu staat nog klaar. Doel veranderd? Pas het aan bij stap 1.', false), 400);
    if (!canGo(S.ui.step)) S.ui.step = 1;
    render();
  };
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();

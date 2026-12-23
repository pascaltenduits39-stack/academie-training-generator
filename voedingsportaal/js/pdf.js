/* Voedingsportaal – PDF van het weekmenu en de boodschappenlijst.
 * Gebruikt jsPDF (js/vendor/jspdf.umd.min.js, MIT-licentie).
 * maak(jsPDF, data, wat) is los van de pagina, zodat het ook in node te testen is.
 *   data = { merk, titel, doel: 'tekst', dagen: [{ naam, sub, maaltijden: [{ kop, titel, items: [tekst], stappen: [tekst] }] }],
 *            lijst: [{ afdeling, items: [{ tekst, sub }] }], voet }
 *   wat  = 'alles' (weekmenu + lijst) of 'lijst'
 */
(function (root) {
  const VP = root.VP = root.VP || {};
  const GROEN = [19, 78, 58], INKT = [20, 32, 26], GRIJS = [91, 107, 98], LIJN = [219, 229, 222], LICHT = [243, 247, 244];
  /* de standaardletters van PDF kennen alleen Latin-1/WinAnsi; de rest vervangen we */
  const veilig = s => String(s ?? '').replace(/→/g, '->').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...')
    .replace(/[^\x20-\x7e\u00a0-\u00ff\u2013\u2014\u20ac\u00d7\u00b7]/g, '');

  function maak(jsPDF, data, wat) {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297, M = 16, BREED = W - 2 * M, ONDER = H - 18;
    let y = 0, pagina = 0;

    /* thema: 'academie' = zwart met goud (huisstijl Academie Overgewicht), anders groen */
    const TH = data.thema === 'academie' ? { kop: [12, 12, 12], titel: [212, 175, 90], sub: [214, 208, 196], acc: [150, 116, 44], licht: [247, 244, 238] } : { kop: GROEN, titel: [255, 255, 255], sub: [234, 246, 238], acc: GROEN, licht: LICHT };
    const kleur = (c, soort) => soort === 'vul' ? doc.setFillColor(...c) : soort === 'lijn' ? doc.setDrawColor(...c) : doc.setTextColor(...c);
    const letter = (grootte, dik) => { doc.setFont('helvetica', dik ? 'bold' : 'normal'); doc.setFontSize(grootte); };
    const regels = (tekst, breedte) => doc.splitTextToSize(veilig(tekst), breedte);
    const hoogte = (n, grootte, lh) => n * grootte * 0.3528 * (lh || 1.3);

    function voet() {
      letter(8, false); kleur(GRIJS);
      doc.text(veilig(data.voet || ''), M, H - 9);
      doc.text(`${pagina}`, W - M, H - 9, { align: 'right' });
    }
    function nieuwePagina(kop, sub) {
      if (pagina) voet();
      if (pagina) doc.addPage();
      pagina++;
      kleur(TH.kop, 'vul'); doc.rect(0, 0, W, 30, 'F');
      if (data.thema === 'academie') { kleur(TH.titel, 'vul'); doc.rect(0, 30, W, 0.8, 'F'); }
      kleur(TH.sub); letter(9, false); doc.text(veilig(data.merk || ''), M, 10);
      letter(18, true); kleur(TH.titel); doc.text(veilig(kop), M, 20);
      if (sub) { letter(9.5, false); kleur(TH.sub); doc.text(veilig(sub), M, 26); }
      y = 40;
    }
    /* ruimte nodig? anders een vervolgpagina met dezelfde kop */
    function ruimte(nodig, kop) { if (y + nodig > ONDER) nieuwePagina(kop + ' (vervolg)'); }

    /* ---------- weekoverzicht op één A4 (voor op de koelkast) ---------- */
    if (wat !== 'lijst' && (data.dagen || []).length) {
      nieuwePagina('Je week in één oogopslag', data.doel || '');
      const dagen = data.dagen, beschikbaar = ONDER - y;
      const regelsPer = dagen.map(d => d.maaltijden.map(m => { letter(9.5, false); return regels(m.titel, BREED - 36).slice(0, 2); }));
      const nodig = regelsPer.map(ms => ms.reduce((a, r) => a + r.length, 0));
      const totaal = nodig.reduce((a, n) => a + n, 0);
      const lh = Math.min(5.2, (beschikbaar - dagen.length * 9) / Math.max(1, totaal));
      dagen.forEach((d, i) => {
        const h = 7 + nodig[i] * lh + 2;
        if (i % 2 === 0) { kleur(TH.licht, 'vul'); doc.rect(M, y - 1, BREED, h, 'F'); }
        letter(11, true); kleur(TH.acc); doc.text(veilig(d.naam), M + 3, y + 5);
        let yy = y + 5;
        d.maaltijden.forEach((m, j) => {
          const type = (m.kop || '').split(' · ')[0];
          letter(8, true); kleur(GRIJS); doc.text(veilig(type.charAt(0) + type.slice(1).toLowerCase()), M + 30, yy);
          letter(9.5, false); kleur(INKT);
          regelsPer[i][j].forEach(r => { doc.text(r, M + 52, yy); yy += lh; });
        });
        y += h + 2;
      });
    }

    /* ---------- weekmenu: één pagina per dag ---------- */
    if (wat !== 'lijst') {
      (data.dagen || []).forEach(dag => {
        nieuwePagina(dag.naam, (data.doel ? data.doel + '  ·  ' : '') + (dag.sub || ''));
        dag.maaltijden.forEach(m => {
          letter(11.5, true);
          const t = regels(m.titel, BREED - 8);
          letter(10.5, false);
          const items = m.items.map(i => regels('• ' + i, BREED - 12));
          letter(9.5, false);
          const stappen = (m.stappen || []).map((s, i) => regels(`${i + 1}. ${s}`, BREED - 12));
          const nItems = items.reduce((a, r) => a + r.length, 0), nStap = stappen.reduce((a, r) => a + r.length, 0);
          const blok = 6 + hoogte(t.length, 11.5) + hoogte(nItems, 10.5) + (nStap ? 4 + hoogte(nStap, 9.5) : 0) + 6;
          ruimte(blok, dag.naam);
          kleur(TH.licht, 'vul'); doc.roundedRect(M, y, BREED, blok, 2.5, 2.5, 'F');
          let yy = y + 6;
          letter(8.5, true); kleur(TH.acc); doc.text(veilig(m.kop), M + 4, yy); yy += 5;
          letter(11.5, true); kleur(INKT); doc.text(t, M + 4, yy); yy += hoogte(t.length, 11.5);
          letter(10.5, false);
          items.forEach(r => { doc.text(r, M + 6, yy); yy += hoogte(r.length, 10.5); });
          if (nStap) {
            yy += 1.5; letter(9, true); kleur(GRIJS); doc.text('Bereiding', M + 6, yy); yy += 4.2;
            letter(9.5, false);
            stappen.forEach(r => { doc.text(r, M + 6, yy); yy += hoogte(r.length, 9.5); });
          }
          y += blok + 4;
        });
      });
    }

    /* ---------- boodschappenlijst: twee kolommen met afvinkvakjes ---------- */
    const kop = 'Boodschappenlijst';
    nieuwePagina(kop, data.lijstSub || '');
    const KOL = (BREED - 8) / 2, X = [M, M + KOL + 8];
    let kol = 0, top = y;
    const yk = [y, y];
    function plek(nodig) {
      if (yk[kol] + nodig <= ONDER) return;
      if (kol === 0) { kol = 1; return plek(nodig); }
      nieuwePagina(kop + ' (vervolg)'); top = y; yk[0] = yk[1] = top; kol = 0;
    }
    (data.lijst || []).forEach(g => {
      letter(10, true);
      plek(12);
      kleur(TH.acc); doc.text(veilig(g.afdeling), X[kol], yk[kol] + 4);
      kleur(LIJN, 'lijn'); doc.setLineWidth(0.3); doc.line(X[kol], yk[kol] + 5.5, X[kol] + KOL, yk[kol] + 5.5);
      yk[kol] += 9;
      g.items.forEach(it => {
        letter(9.5, true); const r = regels(it.tekst, KOL - 7);
        letter(8, false); const s = it.sub ? regels(it.sub, KOL - 7) : [];
        const h = hoogte(r.length, 9.5) + hoogte(s.length, 8) + 2.5;
        plek(h);
        kleur(GRIJS, 'lijn'); doc.setLineWidth(0.35); doc.rect(X[kol], yk[kol] - 2.8, 3.4, 3.4);
        letter(9.5, true); kleur(INKT); doc.text(r, X[kol] + 6, yk[kol]);
        let yy = yk[kol] + hoogte(r.length, 9.5);
        if (s.length) { letter(8, false); kleur(GRIJS); doc.text(s, X[kol] + 6, yy - 0.6); yy += hoogte(s.length, 8); }
        yk[kol] = yy + 2.5;
      });
      yk[kol] += 3;
    });
    voet();
    return doc;
  }

  VP.pdf = { maak, veilig };
  if (typeof module !== 'undefined') module.exports = VP.pdf;
})(typeof globalThis !== 'undefined' ? globalThis : window);

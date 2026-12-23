#!/usr/bin/env python3
"""Zet de Academie-editie klaar als losse map (voor hosting en de link in Skool).

Gebruik:  python3 -I tools/build-academie.py <doelmap>
De map bevat index.html (editie vast op 'academie'), js/ en fonts/. Upload de hele map naar
bijvoorbeeld Cloudflare Pages of Netlify en zet de link in de Skool-les.
"""
import re, shutil, sys
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]).resolve()
if OUT.exists(): shutil.rmtree(OUT)
OUT.mkdir(parents=True)

html = (SRC / 'index.html').read_text(encoding='utf8')
html = html.replace('<html lang="nl">', '<html lang="nl" data-editie="academie">', 1)
html = re.sub(r'<title>.*?</title>', "<title>Jouw weekmenu · Academie Overgewicht</title>", html, count=1)
html = re.sub(r'<meta name="claude:search" content="[^"]*">',
  '<meta name="claude:search" content="Weekmenu-planner voor leden van een afvalprogramma. Je vult je caloriedoel in of berekent het, '
  'kiest favoriete producten en voedingswensen of allergieën, en krijgt een weekmenu met recepten en een boodschappenlijst per afdeling. '
  'Zoekt in ruim 2.500 producten uit het Nederlands Voedingsstoffenbestand. Beide download je als PDF. Lijkt op een maaltijdplanner met boodschappenlijst.">', html, count=1)
# de losse versie laadt Outfit van Google Fonts; de Academie-editie gebruikt alleen eigen lettertypes
html = re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\s*<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>\s*', '', html)
(OUT / 'index.html').write_text(html, encoding='utf8')
for d in ('js', 'fonts'):
    shutil.copytree(SRC / d, OUT / d)
print('Klaar:', OUT, '·', sum(f.stat().st_size for f in OUT.rglob('*') if f.is_file()) // 1024, 'KB')

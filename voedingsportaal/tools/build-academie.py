#!/usr/bin/env python3
"""Zet de Academie-editie klaar als losse map (voor hosting en de link in Skool).

Gebruik:  python3 -I tools/build-academie.py <doelmap>
De map bevat index.html (editie vast op 'academie') en js/. Upload de hele map naar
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
html = html.replace('<head>', '<head>\n<meta name="robots" content="noindex">', 1)
html = re.sub(r'<title>.*?</title>', "<title>Jouw weekmenu · Academie Overgewicht</title>", html, count=1)
html = re.sub(r'<meta name="claude:search" content="[^"]*">',
  '<meta name="claude:search" content="Weekmenu-planner voor leden van een afvalprogramma. Je vult je caloriedoel in of berekent het, '
  'kiest favoriete producten en voedingswensen of allergieën, en krijgt een weekmenu met recepten en een boodschappenlijst per afdeling. '
  'Zoekt in ruim 2.500 producten uit het Nederlands Voedingsstoffenbestand. Beide download je als PDF. Lijkt op een maaltijdplanner met boodschappenlijst.">', html, count=1)
(OUT / 'index.html').write_text(html, encoding='utf8')
for d in ('js', 'fonts'):
    shutil.copytree(SRC / d, OUT / d, ignore=shutil.ignore_patterns('bebas*', 'playfair*'))
# hosting: veilige headers (Netlify en Cloudflare Pages lezen _headers), niet in Google
(OUT / '_headers').write_text('''/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Robots-Tag: noindex
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'
/js/*
  Cache-Control: public, max-age=3600
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
''', encoding='utf8')
(OUT / 'robots.txt').write_text('User-agent: *\nDisallow: /\n', encoding='utf8')
print('Klaar:', OUT, '·', sum(f.stat().st_size for f in OUT.rglob('*') if f.is_file()) // 1024, 'KB')

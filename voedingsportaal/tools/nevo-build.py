#!/usr/bin/env python3
"""Zet het NEVO-bestand (RIVM) om naar js/nevo.js voor het voedingsportaal.

Gebruik:  python3 -I tools/nevo-build.py <map met NEVO2025_v9.0.csv en _Recepten_Recipes.csv> js/nevo.js

Bron: Nederlands Voedingsstoffenbestand, NEVO-online versie 2025/9.0, RIVM. Licentie: CC BY 4.0.
Download: https://www.rivm.nl/nederlands-voedingsstoffenbestand/gebruik-nevo-online/download-bestand

Wat dit script doet
- leest per product energie (kcal), eiwit, beschikbare koolhydraten, vet en vezels per 100 g;
- schrijft de afgekorte NEVO-namen uit ("Kwark magere" -> "Magere kwark", "m" -> "met");
- bepaalt per productgroep de categorie, de eetmomenten, de supermarktafdeling en de bereiding;
- bepaalt de vlaggen voor voedingswensen. Bij samengestelde producten via de NEVO-receptuur
  (alle ingrediënten, recursief). Bij twijfel wordt een vlag gezet: liever een product te veel
  verbergen bij een allergie dan een product te weinig.
Producten zonder eetmoment (kruiden, bloem, suiker, water ...) zijn wel te vinden, maar komen nooit in een menu.
"""
import csv, json, re, sys
from pathlib import Path

SRC = Path(sys.argv[1]); OUT = Path(sys.argv[2])
VERSIE = 'NEVO-online versie 2025/9.0'

rows = list(csv.DictReader(open(SRC / 'NEVO2025_v9.0.csv', encoding='utf8'), delimiter='|'))
recipes = {}
for r in csv.DictReader(open(SRC / 'NEVO2025_v9.0_Recepten_Recipes.csv', encoding='utf8'), delimiter='|'):
    recipes.setdefault(r['NEVO-code'].strip(), []).append(r['Ingr_NEVO-code'].strip())
by_code = {r['NEVO-code'].strip(): r for r in rows}

def num(s):
    s = (s or '').strip().replace(',', '.')
    try: return float(s)
    except ValueError: return 0.0

def has(name, pat): return re.search(pat, name, re.I) is not None

SKIP = r'babyvoeding|kindervoeding|olvarit|baby-|dreumes-|melk moeder|groeidrink|nutrilon|liga baby|liga kind|zuigeling|opvolgmelk|peutermelk'

# ---------- namen uitschrijven ----------
ADJ = {'magere', 'halfvolle', 'volle', 'witte', 'bruine', 'rode', 'gele', 'groene', 'zoete', 'zure', 'jonge', 'oude', 'nieuwe',
       'verse', 'zwarte', 'griekse', 'turkse', 'bulgaarse', 'ijslandse', 'gemengde', 'gerookte', 'gezouten', 'ongezouten', 'gedroogde', 'hele', 'kleine', 'grote', 'lichte', 'harde', 'zachte'}
ABBR = [(r'\bm\b', 'met'), (r'\bz\b', 'zonder'), (r'\bgem\b', 'gemiddeld'), (r'\bv\b', 'van'), (r'\bobv\b', 'op basis van'),
        (r'\bov\b', 'overige'), (r'\bea\b', 'en andere'), (r'\bverz vetz\b', 'verzadigde vetzuren'), (r'\bvlb\b', 'vloeibaar'),
        (r'\bvloeib\b', 'vloeibaar'), (r'\bongez\b', 'ongezouten'), (r'\bvit\b', 'vitamine'), (r'\bmnd\b', 'maanden'), (r'\bmbv\b', 'met behulp van')]

def nice(n):
    n = re.sub(r'\s+', ' ', n).strip()
    w = n.split(' ')
    # "Kroket vlees- bereid" -> "Vleeskroket bereid";  "Erwten kikker-" -> "Kikkererwten"
    if len(w) >= 2 and w[1].endswith('-') and len(w[1]) > 2 and '/' not in w[1]:
        head = w[1][:-1] + w[0].lower()
        w = [head[0].upper() + head[1:]] + w[2:]
    # "Kwark magere" -> "Magere kwark"
    if len(w) >= 2 and w[1].lower() in ADJ:
        w = [w[1].capitalize(), w[0].lower()] + w[2:]
    n = ' '.join(w)
    for a, b in ABBR: n = re.sub(a, b, n)
    return n[0].upper() + n[1:]

SYN = [(r'^frites|fritessticks', 'patat friet patatje frietjes'), (r'tarwebrood|roggebrood|meergranenbrood|brood ', 'brood boterham'),
       (r'knackebrod', 'knackebrood crackers'), (r'donut', 'donuts doughnut'), (r'kipfilet|kippen', 'kip'), (r'aardappel', 'aardappel piepers'),
       (r'yoghurt', 'yogurt'), (r'kidney', 'kidneybonen'), (r'shoarma', 'shoarma shawarma doner'), (r'kroepoek', 'kroepoek'),
       (r'spaghetti|macaroni|pasta', 'pasta'), (r'frikandel', 'frikandel frikadel'), (r'tompouce', 'tompoes'), (r'erwten kikker', 'kikkererwten'),
       (r'ijs ', 'ijsje'), (r'pindakaas', 'pindakaas'), (r'candybar', 'reep'), (r'cola', 'frisdrank'), (r'limonade', 'ranja')]

# ---------- vlaggen ----------
NUT = r'noot|noten|pinda|amandel|cashew|hazelno|walno|pecan|pistach|macadamia|paranoot|marsepein|spijs|nougat|praline|baklava'
PORK = r'gelatine|vink sla|knakworst|worst knak|bloedworst|worst bloed|rookworst|worst rook|smac|gehakt h|h-o-h|varken|spek|\bham\b|ham-|bacon|karbonade|fricandeau|procureur|saucijs|slavink|rookworst|braadworst|schouderham|hamlap|filetlap|half-om-half|h-o|salami|cervelaat|boterhamworst|leverworst|pate|paté|frikandel|bamibal|nasischijf|loempia|berenklauw|viandel|worsten|speklap|metworst|chorizo|grillworst|knakworst|zult'
GLUTEN = r'schuddebuik|saus soja|sojasaus|ketjap|soepballetje|balletjes soep|erwtensoep|soep erwten|tomatensoep|soep tomaten|groentesoep|soep groente|tarwe|(?<!zonne)(?<!kool )bloem\b|pasta|macaroni|spaghetti|lasagne|couscous|bulgur|rogge|gerst|spelt|paneermeel|zemelen|noedel|\bmie\b|bami|pannenkoek|poffertje|wafel|bladerdeeg|brooddeeg|pasteibakje|cornflakes|krispies|frosties|all-bran|muesli|granola|cruesli|brinta|ontbijtproduct|haver|bakmix|zelfrijzend|beschuit|cracker|knackebrod|croissant|broodje|biscuit|koek|cake|taart|vlaai|soes|gebak|kroket|bitterbal|gepaneerd|paneer|sojasaus|ketjap|seitan|bier|vermicelli|gebonden|jus|roux|bechamel|pizza|wrap|tortilla|pita|bapao|stokbrood|panini|ciabatta|bagel|stroopwafel|speculaas|ontbijtkoek|mout|semolina|griesmeel|kipnugget|nugget|schnitzel|cordon|kaassouffle|saucijzen|worstenbrood|loempia|bamibal|nasischijf|gehaktbal|frikandel|viandel|berenklauw|kipkorn'
NOGLUTEN = r'glutenvrij|studentenhaver|wafel rijst|rijstwafel|maiswafel|wafel mais|meel mais|maismeel|meel boekweit|boekweit|bloem rijst|rijstebloem|meel cassave|meel soja'
MILK = r'melk|(?<!pinda)kaas|kwark|yoghurt|room|boter(?!ham)|\bvla\b|pudding|(?<!water)(?<!sorbet)\bijs\b|ijs-|roomijs|creme|cr[eè]me|karne|kefir|\bwei\b|weipoeder|lactose|skyr|mozzarella|ricotta|mascarpone|feta|brie|camembert|parmezaan|chocolade|bonbon|toffee|borstplaat|candybar|kroket|bitterbal|ragout|bechamel|hollandaise|bearnaise|kaassouffle|cake|taart|gebak|soes|tompouce|croissant|pannenkoek|poffertje|milkshake|cappuccino|latte|ranch|caesar|knoflooksaus|yakult|vifit'
NOMILK = r'waterijs|ijs water|sorbet|festini|lactosevrij|soja-|soja |plantaardig|z melk|zonder melk|chocolade puur|puur|kokos|amandel|haver|rijst-|drink|cacaoboter|pindakaas'
FISH = r'vis|zalm|tonijn|makreel|haring|kabeljauw|koolvis|schol\b|forel|sardien|ansjovis|\bschar\b|garnaal|garnalen|krab|kreeft|mossel|oester|inktvis|surimi|kibbeling|lekkerbek|paling|pangasius|tilapia|heek|wijting|bokking|sprot|scampi|kroepoek|schaal|schelp|calamari|zeevruchten'
MEATWORD = r'vlees|\bkip|kippen|rund|varken|kalkoen|\blam\b|lams|gehakt|worst|ham\b|spek|bacon|shoarma|kebab|gyros|frikandel|vleeskroket|kroket vlees|bitterbal|salami|pate|paté|lever|bouillon|jus|gelatine|marshmallow|spekkie|winegum|fruitgom|bapao vlees|berenklauw|viandel|nasischijf|bamibal|loempia|saucijs|kipnugget|kipkorn'

EGG = r'\bei\b|eieren|\beitje|eidooier|eiwit vloeibaar|vloeibaar eiwit|kippenei|omelet|roerei|spiegelei|eiersalade|mayonaise|fritessaus|remoulade|tartaarsaus|hollandaise|bearnaise|pannenkoek|poffertje|wafel|cake|biscuit|koek|taart|vlaai|gebak|soes|tompouce|bladerdeeg|croissant|brioche|meringue|schuim|advocaat|eiernoedel|\bmie\b|bami|lasagne|tiramisu|quiche|kroket|bitterbal|gehaktbal|paneer|gepaneerd|kipnugget|nugget|loempia|bapao|zabaglione|custard|vla'
PEANUT = r'pinda|pindakaas|sat[eé]|satesaus|pindasaus|studentenhaver|borrelnoot|nootjesmix|gado|cacahuète'
SOY = r'\bsoja|soja-|sojasaus|ketjap|tofu|tempeh|edamame|miso|vleesvervanger|vegetarisch|vegaburger|sojabonen|tahoe|taugé soja'
SHELL = r'garnaal|garnalen|krab|kreeft|langoustine|mossel|oester|scampi|schaal|schelp|inktvis|calamari|octopus|zeevruchten|surimi|kokkel|sint-jakob|coquille|kroepoek'
NOMILKPROT = r'sojadrink|soja-|soja |haverdrink|amandeldrink|rijstdrink|kokosdrink|kokosmelk|plantaardig|vegan|cacaoboter|pindakaas|chocolade puur|puur'
VEGNAME = r'vegetarisch|vegan|plantaardig|vleesvervanger|\bvega\b|z vlees|zonder vlees'

def own_flags(r, name, grp):
    # NEVO-namen staan vaak omgekeerd ("Worst knak-", "Vink sla"): we kijken naar de ruwe naam, de leesbare naam én woorden aan elkaar
    nn = nice(name)
    n = (name + ' | ' + nn + ' | ' + nn.replace(' ', '').replace('-', '')).lower(); fl = set()
    veg = has(n, VEGNAME)
    if grp in ('Vlees en gevogelte', 'Vleeswaren') or (has(n, MEATWORD + r'|gelatine|vink\b|knakworst|worst') and not veg): fl.add('V')
    if grp == 'Vis, schaal- en schelpdieren' or (grp not in ('Vlees en gevogelte', 'Vleeswaren', 'Brood', 'Gebak en koek') and has(n, FISH) and not veg): fl |= {'V', 'F'}
    if ('V' in fl and has(n, PORK)) or (grp in ('Vlees en gevogelte', 'Vleeswaren') and has(n, PORK)): fl.add('X')
    if 'X' in fl and has(n, r'runder|rundvlees|\bkip|kippen|kalkoen|kalfs|lams|paarden') and not has(n, r'varken|spek|\bham\b|bacon|\bhoh\b|h-o-h|half-om-half|gelatine'): fl.discard('X')
    if grp in ('Vleeswaren',) and not has(n, r'kip|kalkoen|rund|rosbief|rookvlees|pastrami|filet american|tartaar|vegetarisch'): fl.add('X')
    if grp in ('Melk en melkproducten', 'Kaas') or has(n, MILK):
        if not has(n, NOMILK) or grp in ('Kaas',): fl.add('M')
    if grp == 'Vleesvervangers en zuivelvervangers' and has(n, r'mycoprote|kaas|wei|melk'):
        if not has(n, r'soja|haver|rijst|amandel|kokos|plantaardig'): fl.add('M')
    if not has(n, NOGLUTEN):
        if has(n, GLUTEN) or grp in ('Brood', 'Gebak en koek') and not has(n, r'rijst|mais|maïs|kokosmakron|schuim'): fl.add('G')
        if grp == 'Hartige snacks en zoutjes' and not has(n, r'^chips|chips |popcorn|kroepoek|pinda|noot|noten|tortilla|mais|nibb|wokkel|cassave'): fl.add('G')
        if grp == 'Vleesvervangers en zuivelvervangers' and has(n, r'burger|schnitzel|stuk|gehakt|worst|nugget|balletje|seitan|kipstuk|vegetarisch'): fl.add('G')
        if grp in ('Soepen',) and not has(n, r'heldere m soepgroente$|heldere m vlees \(rund/kip\)$'): fl.add('G')
    if has(n, NUT + r'|sat[eé]saus|satesaus|pindasaus') and not has(n, r'kokosnoot|nootmuskaat'): fl.add('N')
    if has(n, PEANUT): fl |= {'P', 'N'}
    if grp in ('Eieren',) or has(n, EGG): fl.add('E')
    if has(n, SOY) and not (has(n, r'vegetarisch|vleesvervanger') and has(n, r'mycoprote|quorn|seitan|lupine') and not has(n, r'soja')): fl.add('Y')
    if has(n, SHELL) and not has(n, r'varken|kalfs|runder|lams|kip'): fl |= {'K', 'V', 'F'}
    if 'M' in fl or grp in ('Melk en melkproducten', 'Kaas') or (has(n, MILK + r'|lactosevrij|wei-eiwit|whey|case[iï]ne') and not has(n, NOMILKPROT)): fl.add('Z')
    if grp == 'Noten en zaden' and not has(n, r'pit|zaad|zaden|sesam|lijnzaad|chia|kokos|maanzaad|hennep|tahin'): fl.add('N')
    return fl

PROCESSED_GROUPS = {'Gebak en koek', 'Hartige snacks en zoutjes', 'Suiker, snoep, zoet beleg en zoete sauzen', 'Hartige sauzen',
                    'Vleeswaren', 'Samengestelde gerechten', 'Soepen', 'Alcoholische dranken'}
PROC_WORD = r'worst|burger|gepaneerd|nugget|cordon|kroket|bitterbal|frikandel|vruchten-|vanille-|m suiker|gezoet|siroop|gesuikerd|gekonfijt|chips|frites|patat|kant-en-klaar|pakje|instant|diepvries onbereid|bereid in oven|frituur|vegetarisch|smeerkaas|light|0%|ontbijtproduct|cornflakes|krispies|frosties|coco pops|honey|limonade|frisdrank|cola|energiedrank|sportdrank|\bijs(?!berg)|roomijs|\bvla|karamel|spijs|pudding|toetje|milkshake|chocolade|candybar|snoep|koek|gebak|taart|gezouten|gebrand|honing|surimi|kibbeling|lekkerbek|vissticks|salade '

MEATY = {'Vlees en gevogelte', 'Vleeswaren', 'Vis, schaal- en schelpdieren', 'Samengestelde gerechten', 'Soepen', 'Hartige sauzen', 'Hartige snacks en zoutjes', 'Hartig broodbeleg'}
flag_cache = {}
def flags(code, seen=()):
    if code in flag_cache: return flag_cache[code]
    r = by_code.get(code)
    if not r: return set()
    fl = own_flags(r, r['Voedingsmiddelnaam/Dutch food name'], r['Voedingsmiddelgroep'])
    for ing in recipes.get(code, []):
        if ing != code and ing not in seen and ing in by_code:
            sub = flags(ing, seen + (code,)) - {'B'}
            # vlees/vis/varken alleen overnemen van ingrediënten die echt vlees, vis of een samengesteld product zijn
            # (NEVO-'gemiddelden' zijn recepten van alternatieven, bv. alle bakvetten: rundvet maakt cake niet vegetarisch-onwaardig)
            if by_code[ing]['Voedingsmiddelgroep'].strip() not in MEATY: sub -= {'V', 'F', 'X'}
            fl |= sub
    flag_cache[code] = fl
    return fl

# ---------- groepen -> categorie, eetmoment, afdeling, bereiding ----------
def classify(name, grp, kc, p, k, v):
    n = name.lower()
    pc = p * 4 / kc if kc else 0
    fatty = v * 9 / kc > .55 if kc else False
    c, r, a, prep, dp, mx, u, un, pk = 'k', '', 'Houdbaar', 'koud', 0, 0, 0, '', 500
    raw = has(n, r'\brauw\b|onbereid|gedroogd|droog')
    if grp == 'Groente':
        c, a, pk = 'g', 'Groente en fruit', 400
        if has(n, r'peterselie|bieslook|dille|basilicum|koriander|munt|tuinkers|kervel|dragon|rozemarijn|tijm|selderij blad|knoflook|gember|sap|soep|chips|zeewier|kappertjes|mierik'):
            r = ''
        elif has(n, r'komkommer|tomaat|tomaten|paprika|radijs|sla|rucola|veldsla|ijsberg|andijvie rauw|wortel|snoeptomaat|alfalfa|taug'):
            r = 'bld'
        else: r = 'ld'
        prep = 'rauw' if (raw and has(n, r'komkommer|tomaat|tomaten|radijs|sla|rucola|veldsla|ijsberg|alfalfa|taug|snoeptomaat')) else 'kook:8' if raw else 'kook:5'
        if has(n, r'diepvries'): a = 'Diepvries'
        if has(n, r'blik|glas|zuur|augurk|in olie'): a, prep = 'Houdbaar', 'blik'
        if fatty and kc > 120: c, dp = 'v', 30
    elif grp == 'Fruit':
        c, r, a, prep, pk = 'f', 'os', 'Groente en fruit', 'rauw', 500
        if fatty: c, dp, r = 'v', 50, 'bl'
        elif kc > 150: dp, r = 25, 'os'
        if has(n, r'blik|glas|siroop|moes|compote'): a = 'Houdbaar'
        if has(n, r'diepvries'): a = 'Diepvries'
        if not has(n, r'blik|glas|siroop|moes|compote|diepvries|geweekt|sap'):
            for pat, g, w in ((r'^appel(?!moes|tjes)', 150, 'appel'), (r'^peer', 150, 'peer'), (r'^perzik', 130, 'perzik'), (r'kiwi', 75, 'kiwi'),
                              (r'^pruimen met schil', 50, 'pruim'), (r'^abrikozen met schil', 40, 'abrikoos'), (r'^vijgen vers', 50, 'vijg'),
                              (r'kaki', 180, 'kaki'), (r'^dadels vers', 20, 'dadel'), (r'passievrucht', 20, 'passievrucht'), (r'mispel', 30, 'mispel'),
                              (r'^dadels gedroogd', 8, 'dadel'), (r'^vijgen gedroogd', 20, 'vijg'), (r'^pruimen gedroogd', 10, 'pruim'),
                              (r'^abrikozen gedroogd', 8, 'abrikoos')):
                if has(n, pat): u, un = g, w; break
        if has(n, r'citroen|limoen|vlaaivulling|knijpfruit'): r = ''
    elif grp == 'Vlees en gevogelte':
        c, r, a, prep, pk, mx = 'p', 'd', 'Vlees', 'pan:10', 300, 220
        if has(n, r'kip|kalkoen'): r = 'ld'
        if has(n, r'lever|nier|hart|tong|zwezerik|pens|merg'): r = 'd'
        if has(n, r'vet uitgesmolten|reuzel|kaantjes'): r, c = '', 'v'
        if has(n, r'bereid|gebakken|gegrild|gekookt|gerookt|gestoofd'): prep = 'pan:3'
    elif grp == 'Vleeswaren':
        c, r, a, prep, pk, mx = 'p', 'b', 'Vleeswaren en kaas', 'koud', 150, 60
        if fatty and pc < .2: mx = 50
    elif grp == 'Vis, schaal- en schelpdieren':
        c, r, a, prep, pk, mx = 'p', 'ld', 'Vis', 'pan:8', 250, 220
        if has(n, r'gerookt|blik|in olie|in water|gestoomd|gekookt|bereid|haring|salade|zuur|rolmops'): prep = 'koud'
        if has(n, r'tonijn|zalm gerookt|makreel gerookt|haring|sardien|garnalen'): r = 'bld'
    elif grp == 'Eieren':
        c, r, a, prep, pk, u, un, mx = 'p', 'bld', 'Zuivel en eieren', 'pan:5', 600, 60, 'ei', 240
        if has(n, r'poeder|dooier|eiwit'): u, un = 0, ''
    elif grp == 'Kaas':
        c, r, a, pk, mx = 'p', 'b', 'Vleeswaren en kaas', 400, 60
        if has(n, r'mozzarella|feta|ricotta|cottage|huttenk|hüttenk|halloumi|geit|parmezaan|parmigiano|grana'): r = 'bld'
        if has(n, r'cottage|huttenk|hüttenk'): r, mx = 'bos', 250
        if has(n, r'parmezaan|parmigiano|grana|strooikaas|geraspt'): c, r, dp, mx = 'x', 'd', 10, 0
        if has(n, r'smeerkaas|roomkaas|spread|smeerbaar'): mx = 60
    elif grp == 'Melk en melkproducten':
        a, pk = 'Zuivel en eieren', 1000
        if has(n, r'kwark|yoghurt|skyr|kefir|cottage|huttenk|hüttenk|ijslandse|griekse|turkse'):
            c, r, mx, pk = 'p', 'os', 400, 500
            if has(n, r'drank|drink'): c, r, u, un, mx = 'k', 's', 200, 'glas', 200
        elif has(n, r'chocolade|drank|drink|milkshake|yakult|vifit|chocomel') and not has(n, r'^melkpoeder|^poeder'): c, r, u, un, mx = ('p' if pc >= .2 else 'k'), 's', 250, 'glas', 250
        elif has(n, r'koffie|poeder|gecondenseerd|topping|moeder'): c, r = 'x', ''
        elif has(n, r'^(magere|halfvolle|volle) melk|^melk |^karnemelk|^melk karne|karne-$|^melk$'):
            c, r, mx = 'p', 'o', 300
        elif has(n, r'room|creme fraiche|crème fraîche|zure room'):
            c, r, dp, pk = 'x', 'd', 30, 250
        elif has(n, r'koffie|poeder|gecondenseerd|topping|moeder'): c, r = 'x', ''
        elif has(n, r'pap'): c, r, pk = 'k', 'o', 1000
        else:
            c, r, pk, mx = 'k', 's', 500, 200
            if has(n, r'ijs'): a, pk, mx = 'Diepvries', 900, 100
    elif grp == 'Vleesvervangers en zuivelvervangers':
        a, pk = 'Vegetarisch', 300
        if has(n, r'drink|drank'): c, r, a, pk, mx = ('p' if pc >= .2 else 'k'), 'o', 'Zuivel en eieren', 1000, 300
        elif has(n, r'yoghurt|dessert|kwark|skyr|alternatief voor (yoghurt|vruchten|kwark)'):
            c, r, a, pk, mx = ('p' if pc >= .2 else 'k'), 'os', 'Zuivel en eieren', 500, 400
        elif has(n, r'room|kokosmelk|santen|creme|crème|creamer'): c, r, dp, pk = 'x', ('' if has(n, 'creamer|koffie') else 'd'), 30, 250
        elif has(n, r'worst boterham|pate|paté|smeerworst|beleg|spread|plakjes'): c, r, pk, mx = 'p', 'b', 150, 80
        else: c, r, prep, mx = 'p', 'ld', 'pan:8', 220
    elif grp == 'Peulvruchten':
        c, r, a, pk, mx = 'p', 'ld', 'Houdbaar', 400, 250
        prep = 'kook:45' if has(n, r'gedroogd') else 'blik' if has(n, r'blik|glas') else 'kook:3'
        if has(n, r'tomatensaus'): c = 'k'
    elif grp == 'Noten en zaden':
        c, r, a, dp, pk, prep = 'v', 'os', 'Noten en zaden', 15, 200, 'rauw'
        if pc >= .2 and not fatty: c = 'p'
        if has(n, r'kastanje'): c, dp = 'k', 0
    elif grp == 'Graanproducten en meelsoorten':
        c, a = 'k', 'Houdbaar'
        if has(n, r'bloem|meel|zetmeel|maizena|bindmiddel|custard|puddingpoeder|bakmix|paneermeel|gist|deeg|pasteibakje|topping|tapioca|kiemen|zemelen'):
            r = ''
            if has(n, r'zemelen|kiemen'): r, dp = 'o', 15
        elif has(n, r'vlokken|muesli|granola|ontbijtproduct|cruesli|cornflakes|brinta|all-bran|krispies|graanontbijt|pap'):
            r, a, mx = 'o', 'Ontbijt', 90
            prep = 'rauw'
        elif has(n, r'pannenkoek|poffertje|wafel|crepe|crêpe'):
            r, a, prep, u, un = 'ls', 'Kant-en-klaar', 'pan:3', 0, ''
            if has(n, r'pannenkoek'): u, un, mx = 80, 'pannenkoek', 240
            elif has(n, r'crepe|crêpe'): u, un, mx = 50, 'crêpe', 150
            elif has(n, r'wafel'): u, un, mx = 60, 'wafel', 120
            else: mx = 150
        else:
            r = 'ld'
            prep = ('kook:12' if has(n, r'pasta|macaroni|spaghetti|noedel|mie') else 'kook:20' if has(n, r'rijst|gerst|gierst|tarwe|spelt') else 'kook:10') if raw else 'kook:3'
    elif grp == 'Brood':
        c, r, a, pk = 'k', 'b', 'Brood', 800
        if has(n, r'knackebrod|wasa'): u, un, pk = 12, 'stuk', 250
        elif has(n, r'beschuit'): u, un, pk = 10, 'stuk', 130
        elif has(n, r'cracker|matzes|soepstengel|cracottes|vitalu'): u, un, pk = 8, 'stuk', 250
        elif has(n, r'wafel rijst|rijstwafel'): u, un, pk = 8, 'stuk', 130
        elif has(n, r'croissant'): u, un, pk = 45, 'stuk', 270
        elif has(n, r'pita'): u, un, pk = 70, 'stuk', 420
        elif has(n, r'broodje|bol|krentenbol|pistolet|bagel|kaiser'): u, un, pk = 55, 'stuk', 330
        elif has(n, r'stokbrood|ciabatta|focaccia|naan|wrap|tortilla'): u, un = 0, ''
        else: u, un = 35, 'snee'
    elif grp == 'Aardappelen en knolgewassen':
        c, r, a, pk, mx = 'k', 'ld', 'Groente en fruit', 1000, 450
        prep = 'kook:20' if raw and not has(n, r'diepvries|frites|rosti|kroket') else 'oven:20' if has(n, r'frites|kroket|schijfjes|partjes|rosti|bolletjes|wafeltjes|rondjes') else 'kook:3'
        if has(n, r'diepvries|frites'): a, pk = 'Diepvries', 1000
        if has(n, r'pureepoeder|instant'): a, r, pk = 'Houdbaar', 'd', 200
    elif grp == 'Gebak en koek':
        c, r, a, pk = 'k', 's', 'Snacks en snoep', 300
        for pat, g, w in ((r'donut|berliner|oliebol', 60, 'stuk'), (r'croissant|appelflap|appelcarre|saucijzen|tompouce|bossche|soes', 70, 'stuk'),
                          (r'stroopwafel|wafel stroop', 30, 'stuk'), (r'muffin|cupcake', 65, 'stuk'), (r'ontbijtkoek|koek ontbijt', 25, 'plak'),
                          (r'krakeling|speculaas|biscuit|koekje|sprits|lange vinger|kokosmakron|kaneelkoek', 10, 'stuk'),
                          (r'gevulde koek|koek gevulde|bokkenpoot|koek boter|boterkoek|koek kokos|koek muesli|mueslireep|reep', 40, 'stuk'),
                          (r'baklava', 30, 'stuk'), (r'brownie', 50, 'stuk'), (r'cake', 40, 'plak'), (r'taart|vlaai|gebak|schuim', 100, 'punt')):
            if has(n, pat): u, un = g, w; break
        if not u: u, un = 40, 'stuk'
        mx = u if u >= 40 else u * 3
    elif grp == 'Suiker, snoep, zoet beleg en zoete sauzen':
        if has(n, r'jam|hagelslag|vlokken chocolade|pasta chocolade|stroop appel|stroop|honing|spread|boter chocolade|vruchtenhagel|appelstroop|broodbeleg|gember op siroop|kokosbrood|muisjes|pindakaas'):
            c, r, dp, a, pk = 't', 'b', 15, 'Ontbijt', 400
            if has(n, r'honing'): r, dp = 'bo', 10
            if has(n, r'stroop (keuken|suiker)|stroop gerstemout|stroop mais|stroop rijst'): r = ''
        elif has(n, r'suiker|glucose|fructose|zoetstof|kauwgom|stophoest|pepermunt'): c, r, a = 't', '', 'Houdbaar'
        elif has(n, r'dessertsaus'): c, r, dp = 't', '', 15
        else:
            c, r, a, pk, mx = 'k', 's', 'Snacks en snoep', 200, 40
            if has(n, r'ijs'): a, mx = 'Diepvries', 100
            if has(n, r'candybar|reep|mars|snickers|twix|bounty|milky way|nuts'): u, un, mx = 50, 'reep', 50
            if has(n, r'bonbon'): u, un, mx = 12, 'bonbon', 36
    elif grp == 'Hartige snacks en zoutjes':
        c, r, a, pk = ('p' if pc >= .25 else 'k'), 's', 'Snacks en snoep', 200
        if has(n, r'kroket|frikandel|bitterbal|loempia|nasischijf|bamibal|kipnugget|nugget|kaassouffle|saucijzen|worstenbro|broodje|viandel|berenklauw|bapao|kipkorn|soesje|frikandel'):
            r, a, pk, prep = 'ls', 'Diepvries', 600, 'oven:15'
            for pat, g in ((r'kroket', 70), (r'frikandel', 70), (r'bitterbal', 25), (r'loempia', 100), (r'nasischijf|bamibal|bamischijf', 100),
                           (r'kipnugget|nugget', 20), (r'kaassouffle', 75), (r'saucijzen|worsten|broodje', 80), (r'viandel|berenklauw', 90), (r'bapao', 100)):
                if has(n, pat): u, un = g, 'stuk'; break
            mx = u * (4 if u <= 25 else 2) if u else 150
        else: mx = 40
    elif grp == 'Samengestelde gerechten':
        c, r, a, prep, pk, mx = ('p' if pc >= .25 else 'k'), 'ld', 'Kant-en-klaar', 'kook:5', 450, 450
        if c == 'p': mx = 250  # eiwitrijk gerecht (saté, omelet): naast rijst of brood, dus kleiner
        if has(n, r'lasagne|ovenschotel|taart hartige|pizza|quiche'): prep = 'oven:20'
        if has(n, r'salade'): prep = 'koud'
    elif grp == 'Soepen':
        c, r, a, prep, pk = 'g', 'l', 'Kant-en-klaar', 'kook:5', 570
        if has(n, r'bouillon|pakje|blokje') and kc < 15: r = ''
    elif grp == 'Hartige sauzen':
        c, r, a, dp, pk = 'x', 'ld', 'Houdbaar', 30 if kc < 300 else 15, 250
    elif grp == 'Hartig broodbeleg':
        a, pk = 'Houdbaar', 300
        if has(n, r'pindakaas|pasta noten|tahin|pasta sesam'): c, r, dp = 'v', 'bos', 15
        elif has(n, r'hummus'): c, r, dp, a = 'v', 'bl', 30, 'Vegetarisch'
        elif has(n, r'salade'): c, r, dp, a = 'v', 'b', 30, 'Vleeswaren en kaas'
        else: c, r, dp = 'x', 'b', 20
    elif grp == 'Vetten en oliën':
        c, a, pk = 'v', 'Houdbaar', 500
        if has(n, r'olie') and not has(n, r'frituur'): r, dp = 'ld', 10
        elif has(n, r'boter|margarine|halvarine|becel|blue band|bewust|balans|smeerbaar'):
            r, dp, a, pk = 'b', 5, 'Zuivel en eieren', 250
            if has(n, r'braad|bak-'): r = ''
        else: r = ''
    elif grp == 'Niet-alcoholische dranken':
        a, pk = 'Dranken', 1000
        if kc >= 15 and not has(n, r'poeder|siroop|ranja onverdund|geconcentreerd|limonadesiroop'):
            c, r, u, un, mx = ('p' if pc >= .2 else 'k'), 's', 250, 'glas', 250
        else: c, r = 'x', ''
    elif grp == 'Alcoholische dranken':
        c, r, a, u, un, pk = 'k', 's', 'Dranken', 150, 'glas', 750
        if has(n, r'bier|pils'): u, un, pk = 250, 'glas', 1500
        if has(n, r'jenever|whisky|wodka|rum|likeur|cognac|gin|brandewijn|advocaat|sherry|port|vermout|vieux|kruidenbitter'): u, un = 35, 'glaasje'
        elif has(n, r'wijn|champagne|cava|prosecco'): u, un = 125, 'glas'
        mx = u
    elif grp in ('Kruiden en specerijen', 'Diversen'):
        c, r = 'x', ''
    return c, r, a, prep, dp, mx, u, un, pk

out, skipped, stats = [], 0, {}
for r in rows:
    raw_name = r['Voedingsmiddelnaam/Dutch food name'].strip(); grp = r['Voedingsmiddelgroep'].strip()
    if grp == 'Flesvoeding en preparaten' or has(raw_name, SKIP): skipped += 1; continue
    code = r['NEVO-code'].strip()
    kc = round(num(r['ENERCC (kcal)'])); p = num(r['PROT (g)']); k = num(r['CHO (g)']); v = num(r['FAT (g)']); f = num(r['FIBT (g)'])
    name = nice(raw_name)
    per_ml = r['Hoeveelheid/Quantity'].strip() == 'per 100ml'
    name = re.sub(r'\s*\(?per 100 ?ml\)?', '', name, flags=re.I).strip() + (' (per 100 ml)' if per_ml else '')
    if kc <= 0:
        c, rr, a, prep, dp, mx, u, un, pk = 'x', '', 'Houdbaar', 'koud', 0, 0, 0, '', 500
        if grp in ('Niet-alcoholische dranken',): a = 'Dranken'
    else:
        c, rr, a, prep, dp, mx, u, un, pk = classify(raw_name, grp, kc, p, k, v)
    fl = flags(code)
    if grp in PROCESSED_GROUPS or has(raw_name, PROC_WORD): fl.add('B')
    if has(raw_name, r'^wrap|tortilla op basis') and c == 'k': u, un, mx = 60, 'wrap', 180
    if c == 'p' and has(raw_name, r'gefrituurd|gepaneerd|paneer|frituur|gebakken in|omhuld|beslag|in olie') and (not mx or mx > 150): mx = 150
    if 'F' in fl: fl.add('V')
    if 'X' in fl: fl.add('V')
    syn = ' '.join(s for pat, s in SYN if has(raw_name + ' ', pat))
    al = ' '.join(dict.fromkeys((raw_name.replace('-', ' ') + ' ' + r['Synoniem'] + ' ' + syn).split()))
    fl_s = ''.join(ch for ch in 'MGVFXNBZEPYK' if ch in fl)
    rd = lambda x: round(x, 1) if x < 10 else round(x)
    out.append(['n' + code, name, al, c, rr, kc, rd(p), rd(k), rd(v), rd(f), u, pk, a, fl_s, un, mx, dp, prep])
    stats[grp] = stats.get(grp, 0) + 1

aisles = sorted({o[12] for o in out})
ai = {a: i for i, a in enumerate(aisles)}
for o in out: o[12] = ai[o[12]]

js = ('/* Voedingsportaal – volledige productdatabase uit het Nederlands Voedingsstoffenbestand.\n'
      ' * Bron: Nederlands Voedingsstoffenbestand, ' + VERSIE + ', Rijksinstituut voor Volksgezondheid en Milieu (RIVM).\n'
      ' * Licentie: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Gegenereerd met tools/nevo-build.py; niet met de hand bewerken.\n'
      ' * Kolommen: id, naam, zoekwoorden, cat, rollen, kcal, eiwit, koolh, vet, vezel, stukG, pakG, afdeling(index), vlaggen, stuknaam, maxG, vastePortie, bereiding\n'
      ' * NEVO-producten komen alleen in een menu als de gebruiker ze zelf als favoriet kiest (veld nv).\n */\n'
      '(function (root) {\n'
      '  const AISLES = ' + json.dumps(aisles, ensure_ascii=False) + ';\n'
      '  const RAW = [\n' + ',\n'.join('    ' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) for o in out) + '\n  ];\n'
      '  const VP = root.VP;\n'
      '  if (!VP || !VP.products) return;\n'
      "  VP.NEVO = { versie: '" + VERSIE + "', aantal: RAW.length, bron: 'Nederlands Voedingsstoffenbestand, " + VERSIE + ", RIVM. Licentie: CC BY 4.0' };\n"
      '  const seen = new Set(VP.products.map(x => x.n.toLowerCase()));\n'
      '  RAW.forEach(r => {\n'
      '    if (VP.P[r[0]] || seen.has(r[1].toLowerCase())) return; /* zelfde naam als in de basislijst: basislijst houden */\n'
      '    const x = { id: r[0], n: r[1], al: r[2], c: r[3], r: r[4], kc: r[5], p: r[6], k: r[7], v: r[8], f: r[9], u: r[10], pk: r[11],\n'
      '      a: AISLES[r[12]], fl: r[13], un: r[14], mx: r[15], dp: r[16], prep: r[17], nv: 1 };\n'
      '    if (!VP.AISLES.includes(x.a)) VP.AISLES.push(x.a);\n'
      '    VP.products.push(x); VP.P[x.id] = x;\n'
      '  });\n'
      "})(typeof globalThis !== 'undefined' ? globalThis : window);\n")
OUT.write_text(js, encoding='utf8')
print(f'{len(out)} producten geschreven, {skipped} overgeslagen (baby/flesvoeding). {OUT.stat().st_size // 1024} KB')
for g, n in sorted(stats.items(), key=lambda x: -x[1]): print(f'  {n:4d} {g}')

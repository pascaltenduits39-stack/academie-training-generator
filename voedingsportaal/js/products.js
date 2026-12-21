/* Voedingsportaal – productdatabase
 *
 * Gemiddelde voedingswaarden per 100 g eetbaar product (ongekookt waar het om droge
 * graanproducten gaat, gekookt bij peulvruchten uit pot/blik). Waarden zijn afgerond en
 * gebaseerd op Nederlandse gemiddelden zoals in NEVO-online. Vóór productie: elke regel
 * valideren tegen de actuele NEVO-tabel (RIVM) en de bronvermelding toevoegen.
 *
 * Kolommen:
 *  id, naam, cat, rollen, kcal, eiwit, koolh, vet, vezel, stukG, pakG, afdeling, vlaggen,
 *  stuknaam, maxG, vastePortie, bereiding
 *
 *  cat      p eiwitbron · k koolhydraatbron · v vetbron · g groente · f fruit · x smaakmaker
 *  rollen   o ontbijtbowl · b brood/beleg · l lunch (warm of salade) · d diner · s tussendoor
 *  stukG    gewicht van 1 stuk/snee (0 = in grammen afwegen)
 *  pakG     gangbare verpakking in gram, voor de boodschappenlijst
 *  vlaggen  M bevat lactose · G bevat gluten · V vlees of vis · F vis/schaaldier ·
 *           X varkensvlees · N noten/pinda · B bewerkt product
 *  maxG     maximale portie (0 = automatisch)
 *  vastePortie  standaardportie voor vetbronnen en smaakmakers
 *  bereiding    pan:min · oven:min · kook:min · stoom:min · wok:min · rauw · koud · blik
 */
(function (root) {
  const RAW = [
    // ---------- Vlees ----------
    ['kip', 'Kipfilet', 'p', 'ld', 105, 23.5, 0, 1.2, 0, 0, 300, 'Vlees', 'V', '', 250, 0, 'pan:10'],
    ['kipdij', 'Kippendijfilet', 'p', 'd', 150, 19, 0, 8, 0, 0, 300, 'Vlees', 'V', '', 220, 0, 'pan:12'],
    ['kalk', 'Kalkoenfilet', 'p', 'ld', 106, 24, 0, 1, 0, 0, 300, 'Vlees', 'V', '', 250, 0, 'pan:8'],
    ['kipgeh', 'Kipgehakt', 'p', 'd', 135, 19, 0, 6.5, 0, 0, 300, 'Vlees', 'V', '', 220, 0, 'pan:8'],
    ['geh', 'Rundergehakt mager', 'p', 'd', 137, 21, 0, 5.5, 0, 0, 300, 'Vlees', 'V', '', 200, 0, 'pan:8'],
    ['rreep', 'Runderreepjes', 'p', 'd', 125, 22, 0, 4, 0, 0, 300, 'Vlees', 'V', '', 220, 0, 'wok:5'],
    ['bief', 'Biefstuk', 'p', 'd', 130, 23, 0, 4, 0, 0, 250, 'Vlees', 'V', '', 220, 0, 'pan:6'],
    ['tart', 'Rundertartaar', 'p', 'd', 130, 21, 0, 5, 0, 0, 200, 'Vlees', 'V', '', 200, 0, 'pan:6'],
    ['vhaas', 'Varkenshaas', 'p', 'd', 120, 22, 0, 3.5, 0, 0, 300, 'Vlees', 'VX', '', 220, 0, 'pan:12'],
    ['schnit', 'Varkensschnitzel', 'p', 'd', 125, 22, 0, 4, 0, 0, 300, 'Vlees', 'VX', '', 220, 0, 'pan:8'],
    ['shoarma', 'Kipshoarma', 'p', 'ld', 150, 20, 1, 7, 0, 0, 300, 'Vlees', 'VB', '', 200, 0, 'pan:8'],
    ['kipbel', 'Kipfilet (beleg)', 'p', 'b', 100, 20, 1, 2, 0, 0, 100, 'Vleeswaren en kaas', 'VB', '', 80, 0, 'koud'],
    ['kalkbel', 'Kalkoenfilet (beleg)', 'p', 'b', 95, 19, 1.5, 1.5, 0, 0, 100, 'Vleeswaren en kaas', 'VB', '', 80, 0, 'koud'],
    ['rosbief', 'Rosbief (beleg)', 'p', 'b', 115, 21, 0.5, 3, 0, 0, 100, 'Vleeswaren en kaas', 'VB', '', 80, 0, 'koud'],
    ['ham', 'Ham (beleg)', 'p', 'b', 110, 19, 1, 3.5, 0, 0, 100, 'Vleeswaren en kaas', 'VXB', '', 80, 0, 'koud'],

    // ---------- Vis ----------
    ['zalm', 'Zalmfilet', 'p', 'd', 190, 20, 0, 12, 0, 0, 250, 'Vis', 'VF', '', 180, 0, 'oven:15'],
    ['kab', 'Kabeljauwfilet', 'p', 'd', 80, 18, 0, 0.7, 0, 0, 300, 'Vis', 'VF', '', 250, 0, 'pan:8'],
    ['kool', 'Koolvisfilet', 'p', 'd', 75, 17, 0, 0.8, 0, 0, 400, 'Vis', 'VF', '', 250, 0, 'oven:12'],
    ['tila', 'Tilapiafilet', 'p', 'd', 95, 20, 0, 1.7, 0, 0, 300, 'Vis', 'VF', '', 250, 0, 'pan:8'],
    ['pang', 'Pangasiusfilet', 'p', 'd', 75, 15, 0, 1.5, 0, 0, 400, 'Vis', 'VF', '', 250, 0, 'pan:8'],
    ['tonst', 'Tonijnsteak', 'p', 'd', 110, 24, 0, 1, 0, 0, 250, 'Vis', 'VF', '', 220, 0, 'pan:4'],
    ['garn', 'Garnalen', 'p', 'ld', 75, 17, 0, 0.8, 0, 0, 200, 'Vis', 'VF', '', 200, 0, 'wok:4'],
    ['mak', 'Gerookte makreel', 'p', 'bl', 230, 19, 0, 17, 0, 0, 125, 'Vis', 'VF', '', 100, 0, 'koud'],
    ['gzalm', 'Gerookte zalm', 'p', 'b', 180, 22, 0, 10, 0, 0, 100, 'Vis', 'VFB', '', 100, 0, 'koud'],
    ['ton', 'Tonijn in water', 'p', 'bl', 105, 25, 0, 0.8, 0, 0, 145, 'Houdbaar', 'VF', '', 145, 0, 'blik'],
    ['sard', 'Sardines in olijfolie', 'p', 'bl', 200, 24, 0, 11, 0, 0, 120, 'Houdbaar', 'VF', '', 120, 0, 'blik'],

    // ---------- Eieren en zuivel ----------
    ['ei', 'Eieren', 'p', 'bld', 135, 12.5, 0.5, 9.5, 0, 60, 600, 'Zuivel en eieren', '', 'ei', 240, 0, 'pan:5'],
    ['eiwit', 'Vloeibaar eiwit', 'p', 'b', 48, 11, 0.5, 0.2, 0, 0, 500, 'Zuivel en eieren', 'B', '', 250, 0, 'pan:4'],
    ['kwark', 'Magere kwark', 'p', 'os', 55, 9, 4, 0.2, 0, 0, 500, 'Zuivel en eieren', 'M', '', 400, 0, 'rauw'],
    ['skyr', 'Skyr naturel', 'p', 'os', 63, 11, 4, 0.2, 0, 0, 450, 'Zuivel en eieren', 'M', '', 400, 0, 'rauw'],
    ['grk', 'Griekse yoghurt 0%', 'p', 'os', 57, 10, 3.5, 0.2, 0, 0, 500, 'Zuivel en eieren', 'M', '', 400, 0, 'rauw'],
    ['yog', 'Magere yoghurt', 'p', 'os', 36, 4, 4.5, 0.1, 0, 0, 1000, 'Zuivel en eieren', 'M', '', 400, 0, 'rauw'],
    ['hut', 'Hüttenkäse', 'p', 'bs', 95, 12, 2.5, 4, 0, 0, 200, 'Zuivel en eieren', 'M', '', 200, 0, 'rauw'],
    ['lvk', 'Lactosevrije kwark', 'p', 'os', 60, 9, 4, 0.3, 0, 0, 500, 'Zuivel en eieren', '', '', 400, 0, 'rauw'],
    ['lvy', 'Lactosevrije yoghurt', 'p', 'os', 50, 4, 5, 1.5, 0, 0, 500, 'Zuivel en eieren', '', '', 400, 0, 'rauw'],
    ['soy', 'Sojayoghurt naturel', 'p', 'os', 45, 4, 2, 2.3, 1, 0, 500, 'Zuivel en eieren', '', '', 350, 0, 'rauw'],
    ['kaas', 'Kaas 30+', 'p', 'b', 285, 31, 0, 17, 0, 0, 400, 'Vleeswaren en kaas', 'M', '', 60, 0, 'koud'],
    ['kaas20', 'Kaas 20+', 'p', 'b', 255, 34, 0, 13, 0, 0, 400, 'Vleeswaren en kaas', 'M', '', 60, 0, 'koud'],
    ['moz', 'Mozzarella light', 'p', 'l', 165, 19, 1, 9.5, 0, 0, 125, 'Vleeswaren en kaas', 'M', '', 125, 0, 'koud'],

    // ---------- Plantaardige eiwitbronnen ----------
    ['tofu', 'Tofu naturel', 'p', 'ld', 120, 13, 1.5, 7, 0.5, 0, 375, 'Vegetarisch', '', '', 250, 0, 'pan:8'],
    ['tem', 'Tempeh', 'p', 'ld', 190, 19, 9, 9, 5, 0, 200, 'Vegetarisch', '', '', 200, 0, 'pan:8'],
    ['lin', 'Linzen (gekookt)', 'p', 'ld', 115, 9, 17, 0.4, 8, 0, 400, 'Houdbaar', '', '', 300, 0, 'blik'],
    ['kik', 'Kikkererwten (gekookt)', 'p', 'ld', 130, 7, 17, 2.6, 7.5, 0, 400, 'Houdbaar', '', '', 300, 0, 'blik'],
    ['kid', 'Kidneybonen (gekookt)', 'p', 'd', 105, 8, 14, 0.5, 7, 0, 400, 'Houdbaar', '', '', 300, 0, 'blik'],
    ['zwb', 'Zwarte bonen (gekookt)', 'p', 'd', 115, 8, 15, 0.5, 8, 0, 400, 'Houdbaar', '', '', 300, 0, 'blik'],
    ['wb', 'Witte bonen (gekookt)', 'p', 'ld', 95, 7, 13, 0.5, 6, 0, 400, 'Houdbaar', '', '', 300, 0, 'blik'],
    ['eda', 'Edamame', 'p', 'lds', 120, 11, 7, 5, 5, 0, 300, 'Diepvries', '', '', 200, 0, 'kook:4'],
    ['vkip', 'Vega kipstukjes', 'p', 'ld', 175, 20, 4, 8, 4, 0, 160, 'Vegetarisch', 'GB', '', 160, 0, 'pan:6'],
    ['vgeh', 'Vegetarisch gehakt', 'p', 'd', 180, 18, 5, 9, 4, 0, 200, 'Vegetarisch', 'GB', '', 200, 0, 'pan:6'],
    ['whey', 'Wei-eiwitpoeder', 'p', 'os', 380, 75, 8, 6, 0, 0, 1000, 'Houdbaar', 'MB', '', 35, 0, 'rauw'],
    ['erwtp', 'Erwteneiwitpoeder', 'p', 'os', 375, 78, 3, 6, 3, 0, 1000, 'Houdbaar', 'B', '', 35, 0, 'rauw'],

    // ---------- Koolhydraatbronnen ----------
    ['hav', 'Havermout', 'k', 'o', 370, 13, 59, 7, 10, 0, 500, 'Ontbijt', 'G', '', 90, 0, 'rauw'],
    ['gfhav', 'Glutenvrije havermout', 'k', 'o', 370, 13, 59, 7, 10, 0, 500, 'Ontbijt', '', '', 90, 0, 'rauw'],
    ['spelt', 'Speltvlokken', 'k', 'o', 345, 13, 64, 2.5, 9, 0, 500, 'Ontbijt', 'G', '', 90, 0, 'rauw'],
    ['mues', 'Muesli zonder toegevoegde suiker', 'k', 'o', 360, 10, 60, 7, 9, 0, 750, 'Ontbijt', 'GN', '', 80, 0, 'rauw'],
    ['vbrood', 'Volkorenbrood', 'k', 'b', 230, 10, 38, 3, 7, 35, 800, 'Brood', 'G', 'snee', 140, 0, 'koud'],
    ['mbrood', 'Meergranenbrood', 'k', 'b', 250, 10, 40, 5, 6, 35, 800, 'Brood', 'G', 'snee', 140, 0, 'koud'],
    ['rog', 'Roggebrood', 'k', 'b', 200, 6, 38, 1.5, 8, 45, 500, 'Brood', 'G', 'snee', 135, 0, 'koud'],
    ['gfbr', 'Glutenvrij brood', 'k', 'b', 250, 4, 42, 6, 6, 35, 450, 'Brood', 'B', 'snee', 140, 0, 'koud'],
    ['wrap', 'Volkoren wraps', 'k', 'b', 300, 9, 48, 7, 6, 60, 360, 'Brood', 'GB', 'wrap', 120, 0, 'koud'],
    ['pita', 'Volkoren pitabroodjes', 'k', 'b', 260, 9, 50, 2, 6, 70, 420, 'Brood', 'GB', 'pita', 140, 0, 'koud'],
    ['crack', 'Volkoren crackers', 'k', 'bs', 400, 12, 65, 7, 10, 10, 250, 'Ontbijt', 'GB', 'cracker', 60, 0, 'koud'],
    ['knack', 'Knäckebröd volkoren', 'k', 'bs', 330, 9, 60, 2, 15, 12, 250, 'Ontbijt', 'G', 'knäcke', 60, 0, 'koud'],
    ['rw', 'Rijstwafels', 'k', 'bs', 380, 8, 80, 3, 3.5, 8, 130, 'Ontbijt', 'B', 'wafel', 40, 0, 'koud'],
    ['pasta', 'Volkorenpasta', 'k', 'd', 350, 13, 65, 2.5, 9, 0, 500, 'Houdbaar', 'G', '', 0, 0, 'kook:11'],
    ['gfpasta', 'Glutenvrije pasta', 'k', 'd', 355, 7, 78, 1.5, 2, 0, 500, 'Houdbaar', '', '', 0, 0, 'kook:10'],
    ['linpas', 'Linzenpasta', 'k', 'd', 340, 25, 48, 2, 9, 0, 250, 'Houdbaar', '', '', 0, 0, 'kook:8'],
    ['noedel', 'Volkoren noedels', 'k', 'd', 350, 13, 65, 2.5, 8, 0, 250, 'Houdbaar', 'G', '', 0, 0, 'kook:5'],
    ['rijst', 'Zilvervliesrijst', 'k', 'ld', 355, 7.5, 74, 2.7, 3.5, 0, 400, 'Houdbaar', '', '', 0, 0, 'kook:25'],
    ['basm', 'Basmatirijst', 'k', 'ld', 355, 8, 78, 0.6, 1.3, 0, 400, 'Houdbaar', '', '', 0, 0, 'kook:12'],
    ['quin', 'Quinoa', 'k', 'ld', 370, 14, 62, 6, 7, 0, 400, 'Houdbaar', '', '', 0, 0, 'kook:15'],
    ['cous', 'Volkoren couscous', 'k', 'ld', 355, 12, 65, 2, 8, 0, 500, 'Houdbaar', 'G', '', 0, 0, 'kook:5'],
    ['bulg', 'Bulgur', 'k', 'ld', 345, 12, 64, 1.5, 12, 0, 500, 'Houdbaar', 'G', '', 0, 0, 'kook:12'],
    ['boek', 'Boekweit', 'k', 'd', 345, 13, 68, 3.4, 10, 0, 500, 'Houdbaar', '', '', 0, 0, 'kook:15'],
    ['aard', 'Aardappelen', 'k', 'd', 80, 2, 17, 0.1, 1.6, 0, 1500, 'Groente en fruit', '', '', 450, 0, 'kook:20'],
    ['kriel', 'Krieltjes', 'k', 'd', 80, 2, 17, 0.1, 1.6, 0, 750, 'Groente en fruit', '', '', 450, 0, 'oven:25'],
    ['zoet', 'Zoete aardappel', 'k', 'd', 85, 1.6, 18, 0.1, 3, 0, 1000, 'Groente en fruit', '', '', 450, 0, 'oven:25'],
    ['mais', 'Maïs', 'k', 'ld', 85, 3, 15, 1.2, 3, 0, 300, 'Houdbaar', '', '', 250, 0, 'blik'],

    // ---------- Groente ----------
    ['brocc', 'Broccoli', 'g', 'd', 34, 3, 3, 0.4, 3, 0, 500, 'Groente en fruit', '', '', 0, 0, 'stoom:6'],
    ['bloem', 'Bloemkool', 'g', 'd', 25, 2, 3, 0.3, 2.4, 0, 600, 'Groente en fruit', '', '', 0, 0, 'stoom:8'],
    ['spin', 'Spinazie', 'g', 'ld', 23, 2.9, 1, 0.4, 2.2, 0, 300, 'Groente en fruit', '', '', 0, 0, 'wok:3'],
    ['sper', 'Sperziebonen', 'g', 'd', 31, 2, 4, 0.2, 3.4, 0, 400, 'Groente en fruit', '', '', 0, 0, 'kook:8'],
    ['snij', 'Snijbonen', 'g', 'd', 30, 2, 4, 0.2, 3, 0, 400, 'Groente en fruit', '', '', 0, 0, 'kook:8'],
    ['papr', 'Paprika', 'g', 'bld', 30, 1, 5, 0.3, 1.8, 0, 450, 'Groente en fruit', '', '', 0, 0, 'wok:5'],
    ['cour', 'Courgette', 'g', 'd', 17, 1.2, 2, 0.3, 1.1, 0, 300, 'Groente en fruit', '', '', 0, 0, 'wok:6'],
    ['champ', 'Champignons', 'g', 'ld', 22, 3, 0.5, 0.3, 1.5, 0, 250, 'Groente en fruit', '', '', 0, 0, 'wok:5'],
    ['wort', 'Wortel', 'g', 'lds', 35, 0.8, 7, 0.2, 2.8, 0, 500, 'Groente en fruit', '', '', 0, 0, 'kook:10'],
    ['tom', 'Tomaat', 'g', 'bl', 18, 0.9, 3, 0.2, 1.2, 0, 500, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['cherr', 'Cherrytomaten', 'g', 'bls', 22, 1, 3.5, 0.3, 1.5, 0, 250, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['kom', 'Komkommer', 'g', 'bls', 12, 0.7, 1.8, 0.1, 0.6, 0, 350, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['sla', 'Slamix', 'g', 'bl', 15, 1.2, 1.5, 0.2, 1.5, 0, 200, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['ruc', 'Rucola', 'g', 'bl', 25, 2.6, 2, 0.7, 1.6, 0, 75, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['radijs', 'Radijs', 'g', 'bs', 15, 0.8, 2.5, 0.1, 1.6, 0, 125, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['bleek', 'Bleekselderij', 'g', 'ls', 15, 0.7, 1.5, 0.2, 1.6, 0, 400, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['spr', 'Spruitjes', 'g', 'd', 43, 3.4, 4, 0.5, 4, 0, 500, 'Groente en fruit', '', '', 0, 0, 'kook:8'],
    ['boer', 'Boerenkool', 'g', 'd', 35, 3, 2, 0.9, 4, 0, 300, 'Groente en fruit', '', '', 0, 0, 'kook:15'],
    ['andij', 'Andijvie', 'g', 'd', 15, 1.5, 1, 0.2, 2, 0, 400, 'Groente en fruit', '', '', 0, 0, 'kook:5'],
    ['prei', 'Prei', 'g', 'd', 30, 1.5, 4, 0.3, 2.5, 0, 500, 'Groente en fruit', '', '', 0, 0, 'wok:6'],
    ['aub', 'Aubergine', 'g', 'd', 20, 1, 3, 0.2, 2.5, 0, 300, 'Groente en fruit', '', '', 0, 0, 'oven:20'],
    ['asp', 'Groene asperges', 'g', 'd', 20, 2.2, 2, 0.2, 2, 0, 250, 'Groente en fruit', '', '', 0, 0, 'pan:5'],
    ['paks', 'Paksoi', 'g', 'd', 13, 1.5, 1, 0.2, 1, 0, 300, 'Groente en fruit', '', '', 0, 0, 'wok:3'],
    ['rkool', 'Rode kool', 'g', 'd', 25, 1.5, 4, 0.2, 2.5, 0, 500, 'Groente en fruit', '', '', 0, 0, 'kook:15'],
    ['witlof', 'Witlof', 'g', 'ld', 17, 1.2, 2.4, 0.2, 1.3, 0, 500, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['biet', 'Rode bietjes (gekookt)', 'g', 'l', 45, 1.6, 8, 0.1, 2.5, 0, 500, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['snaps', 'Suikersnaps', 'g', 'lds', 40, 3, 5, 0.2, 2.5, 0, 150, 'Groente en fruit', '', '', 0, 0, 'wok:3'],
    ['pomp', 'Pompoen', 'g', 'd', 25, 1, 5, 0.1, 1.5, 0, 1000, 'Groente en fruit', '', '', 0, 0, 'oven:25'],
    ['knol', 'Knolselderij', 'g', 'd', 30, 1.5, 3, 0.3, 5, 0, 600, 'Groente en fruit', '', '', 0, 0, 'oven:25'],
    ['venk', 'Venkel', 'g', 'd', 25, 1.2, 3, 0.2, 3, 0, 300, 'Groente en fruit', '', '', 0, 0, 'oven:20'],
    ['wok', 'Wokgroente', 'g', 'd', 30, 2, 4, 0.3, 2.5, 0, 400, 'Groente en fruit', '', '', 0, 0, 'wok:5'],
    ['dvmix', 'Groentemix (diepvries)', 'g', 'd', 35, 2.5, 5, 0.3, 3, 0, 750, 'Diepvries', '', '', 0, 0, 'kook:6'],
    ['erwt', 'Doperwten (diepvries)', 'g', 'd', 70, 5.5, 9, 0.4, 5, 0, 450, 'Diepvries', '', '', 0, 0, 'kook:4'],

    // ---------- Fruit ----------
    ['ban', 'Banaan', 'f', 'os', 90, 1.1, 20, 0.3, 2.6, 120, 720, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['app', 'Appel', 'f', 'os', 55, 0.3, 12, 0.2, 2.4, 150, 900, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['peer', 'Peer', 'f', 'os', 55, 0.4, 12, 0.1, 3, 170, 1000, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['sin', 'Sinaasappel', 'f', 's', 45, 1, 9, 0.1, 2, 160, 960, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['mand', 'Mandarijn', 'f', 's', 45, 0.8, 9, 0.2, 1.7, 70, 1000, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['kiwi', 'Kiwi', 'f', 'os', 60, 1, 12, 0.5, 3, 75, 450, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['nect', 'Nectarine', 'f', 'os', 45, 1, 9, 0.3, 1.7, 130, 780, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw'],
    ['blauw', 'Blauwe bessen', 'f', 'os', 57, 0.7, 12, 0.3, 2.4, 0, 125, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['aardb', 'Aardbeien', 'f', 'os', 32, 0.7, 6, 0.3, 1.8, 0, 400, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['bram', 'Bramen', 'f', 'os', 45, 1.4, 5, 0.5, 5, 0, 125, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['fram', 'Frambozen (diepvries)', 'f', 'os', 50, 1.2, 5, 0.7, 6.5, 0, 300, 'Diepvries', '', '', 0, 0, 'rauw'],
    ['rood', 'Rood fruit (diepvries)', 'f', 'os', 45, 1, 7, 0.3, 3.5, 0, 500, 'Diepvries', '', '', 0, 0, 'rauw'],
    ['mango', 'Mango', 'f', 'os', 65, 0.8, 14, 0.4, 1.6, 0, 300, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['anan', 'Ananas', 'f', 'os', 50, 0.5, 11, 0.2, 1.3, 0, 500, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['druif', 'Druiven', 'f', 's', 70, 0.7, 16, 0.2, 1, 0, 500, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['kers', 'Kersen', 'f', 's', 60, 1, 13, 0.3, 1.6, 0, 250, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['meloen', 'Meloen', 'f', 's', 35, 0.7, 7, 0.2, 0.8, 0, 1000, 'Groente en fruit', '', '', 0, 0, 'rauw'],
    ['granp', 'Granaatappelpitjes', 'f', 'o', 75, 1.5, 14, 1, 4, 0, 150, 'Groente en fruit', '', '', 0, 0, 'rauw'],

    // ---------- Vetbronnen ----------
    ['olie', 'Olijfolie', 'v', 'ld', 900, 0, 0, 100, 0, 0, 500, 'Houdbaar', '', '', 0, 10, 'koud'],
    ['avo', 'Avocado', 'v', 'bl', 160, 2, 2, 15, 6.7, 0, 300, 'Groente en fruit', '', '', 0, 50, 'rauw'],
    ['aman', 'Amandelen', 'v', 'os', 600, 21, 7, 52, 12, 0, 200, 'Noten en zaden', 'N', '', 0, 15, 'rauw'],
    ['wal', 'Walnoten', 'v', 'os', 680, 15, 7, 65, 6.5, 0, 200, 'Noten en zaden', 'N', '', 0, 15, 'rauw'],
    ['cash', 'Cashewnoten', 'v', 's', 580, 18, 27, 46, 3, 0, 200, 'Noten en zaden', 'N', '', 0, 15, 'rauw'],
    ['hazel', 'Hazelnoten', 'v', 's', 650, 15, 6, 62, 9, 0, 200, 'Noten en zaden', 'N', '', 0, 15, 'rauw'],
    ['pinda', "Ongezouten pinda's", 'v', 's', 590, 26, 12, 49, 8, 0, 300, 'Noten en zaden', 'N', '', 0, 15, 'rauw'],
    ['pkaas', 'Pindakaas 100% pinda', 'v', 'bos', 620, 25, 12, 50, 8, 0, 350, 'Houdbaar', 'N', '', 0, 15, 'koud'],
    ['ampas', 'Amandelpasta', 'v', 'bo', 610, 21, 9, 53, 10, 0, 250, 'Houdbaar', 'N', '', 0, 15, 'koud'],
    ['chia', 'Chiazaad', 'v', 'o', 480, 17, 8, 31, 34, 0, 250, 'Noten en zaden', '', '', 0, 10, 'rauw'],
    ['lijn', 'Lijnzaad', 'v', 'o', 520, 18, 2, 42, 27, 0, 250, 'Noten en zaden', '', '', 0, 10, 'rauw'],
    ['pompp', 'Pompoenpitten', 'v', 'ol', 580, 30, 5, 49, 6, 0, 200, 'Noten en zaden', '', '', 0, 10, 'rauw'],
    ['zonp', 'Zonnebloempitten', 'v', 'ol', 590, 21, 12, 51, 9, 0, 200, 'Noten en zaden', '', '', 0, 10, 'rauw'],
    ['oliv', 'Olijven', 'v', 'l', 145, 1, 1, 15, 3, 0, 200, 'Houdbaar', '', '', 0, 30, 'koud'],
    ['feta', 'Feta', 'v', 'l', 240, 17, 0, 19, 0, 0, 200, 'Vleeswaren en kaas', 'M', '', 0, 30, 'koud'],
    ['geit', 'Zachte geitenkaas', 'v', 'bl', 270, 18, 1, 21, 0, 0, 150, 'Vleeswaren en kaas', 'M', '', 0, 30, 'koud'],
    ['hum', 'Hummus', 'v', 'b', 230, 7, 11, 17, 6, 0, 200, 'Vegetarisch', 'B', '', 0, 40, 'koud'],
    ['pesto', 'Pesto', 'v', 'd', 450, 5, 4, 45, 1.5, 0, 190, 'Houdbaar', 'MNB', '', 0, 20, 'koud'],
    ['choc', 'Pure chocolade 85%', 'v', 's', 590, 11, 19, 50, 12, 0, 100, 'Houdbaar', 'B', '', 0, 15, 'koud'],

    // ---------- Smaakmakers (alleen in het menu als de klant ze kiest) ----------
    ['pass', 'Passata', 'x', 'd', 35, 1.5, 6, 0.2, 1.5, 0, 500, 'Houdbaar', '', '', 0, 100, 'kook:5'],
    ['tomb', 'Tomatenblokjes', 'x', 'd', 22, 1.2, 3.5, 0.2, 1, 0, 400, 'Houdbaar', '', '', 0, 100, 'kook:5'],
    ['kokos', 'Kokosmelk light', 'x', 'd', 70, 0.7, 2, 7, 0, 0, 400, 'Houdbaar', '', '', 0, 80, 'kook:5'],
    ['soja', 'Sojasaus minder zout', 'x', 'd', 60, 8, 6, 0, 0, 0, 250, 'Houdbaar', 'G', '', 0, 15, 'koud'],
    ['curry', 'Currypasta', 'x', 'd', 200, 3, 10, 15, 4, 0, 100, 'Houdbaar', 'B', '', 0, 20, 'kook:3'],
    ['tzat', 'Tzatziki', 'x', 'ld', 120, 4, 4, 10, 0, 0, 200, 'Zuivel en eieren', 'M', '', 0, 50, 'koud'],
  ];

  const products = RAW.map(r => ({
    id: r[0], n: r[1], c: r[2], r: r[3], kc: r[4], p: r[5], k: r[6], v: r[7], f: r[8],
    u: r[9], pk: r[10], a: r[11], fl: r[12], un: r[13], mx: r[14], dp: r[15], prep: r[16]
  }));
  const byId = {};
  products.forEach(p => { byId[p.id] = p; });

  root.VP = root.VP || {};
  root.VP.products = products;
  root.VP.P = byId;
  root.VP.CATS = [['p', 'Eiwit'], ['k', 'Koolhydraten'], ['v', 'Vetten'], ['g', 'Groente'], ['f', 'Fruit'], ['x', 'Smaakmakers']];
  /* looproute door een gemiddelde supermarkt */
  root.VP.AISLES = ['Groente en fruit', 'Brood', 'Vlees', 'Vis', 'Vegetarisch', 'Vleeswaren en kaas', 'Zuivel en eieren', 'Ontbijt', 'Houdbaar', 'Noten en zaden', 'Diepvries'];
})(typeof globalThis !== 'undefined' ? globalThis : window);

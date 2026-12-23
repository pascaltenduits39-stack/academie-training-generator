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
 *  cat      p eiwitbron · k koolhydraatbron · v vetbron · g groente · f fruit · x saus/smaakmaker · t zoet beleg
 *  kolom 18 zoekwoorden (synoniemen, spreektaal, veelgemaakte spelfouten)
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
    ['ei', 'Eieren', 'p', 'bld', 135, 12.5, 0.5, 9.5, 0, 60, 600, 'Zuivel en eieren', '', 'ei', 180, 0, 'pan:5'],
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
    // ======== Uitbreiding v3: alledaagse Nederlandse producten, ook minder gezonde ========
    // ---------- Vlees en vleeswaren ----------
    ['doner', 'Döner kebab (vlees)', 'p', 'ld', 200, 18, 3, 13, 0, 0, 300, 'Vlees', 'VB', '', 200, 0, 'pan:5', 'doner deuner kebab durum dürüm'],
    ['shoarvar', 'Shoarmareepjes (varken)', 'p', 'ld', 165, 20, 1, 9, 0, 0, 300, 'Vlees', 'VXB', '', 200, 0, 'pan:6', 'shoarma shawarma'],
    ['burger', 'Hamburger (rund)', 'p', 'd', 230, 18, 1, 17, 0, 0, 300, 'Vlees', 'V', '', 200, 0, 'pan:8', 'hamburger burger'],
    ['kipdrum', 'Kippenpoten (drumsticks)', 'p', 'd', 175, 18, 0, 11, 0, 0, 500, 'Vlees', 'V', '', 250, 0, 'oven:35', 'drumstick kippenpoot kippenbout'],
    ['kipschn', 'Kipschnitzel (gepaneerd)', 'p', 'd', 220, 16, 14, 11, 1, 0, 300, 'Vlees', 'VGB', '', 200, 0, 'pan:8', 'schnitzel kipschnitzel'],
    ['kipnug', 'Kipnuggets', 'p', 'ds', 250, 14, 18, 13, 1, 0, 400, 'Diepvries', 'VGB', '', 200, 0, 'oven:15', 'nuggets kipnuggets'],
    ['speklap', 'Speklappen', 'p', 'd', 290, 16, 0, 25, 0, 0, 300, 'Vlees', 'VX', '', 150, 0, 'pan:10', 'spek speklap'],
    ['spekbl', 'Spekblokjes', 'x', 'd', 300, 15, 0, 27, 0, 0, 150, 'Vlees', 'VXB', '', 0, 30, 'pan:5', 'spek spekjes'],
    ['rookw', 'Rookworst', 'p', 'd', 290, 12, 2, 26, 0, 0, 275, 'Vlees', 'VXB', '', 150, 0, 'kook:10', 'rookworst worst unox'],
    ['rookwl', 'Rookworst light (kip)', 'p', 'd', 155, 15, 3, 9, 0, 0, 250, 'Vlees', 'VB', '', 200, 0, 'kook:10', 'rookworst worst light'],
    ['slavink', 'Slavink', 'p', 'd', 280, 14, 2, 24, 0, 0, 250, 'Vlees', 'VXB', '', 150, 0, 'pan:12', 'slavink'],
    ['braadw', 'Braadworst', 'p', 'd', 270, 13, 1, 24, 0, 0, 300, 'Vlees', 'VXB', '', 150, 0, 'pan:12', 'worst braadworst'],
    ['gehhh', 'Gehakt half-om-half', 'p', 'd', 250, 18, 0, 20, 0, 0, 500, 'Vlees', 'VX', '', 180, 0, 'pan:8', 'gehakt halfomhalf gehaktbal'],
    ['lamsk', 'Lamskoteletten', 'p', 'd', 240, 18, 0, 18.5, 0, 0, 300, 'Vlees', 'V', '', 180, 0, 'pan:6', 'lam lamsvlees'],
    ['riblap', 'Runderriblappen', 'p', 'd', 160, 20, 0, 9, 0, 0, 500, 'Vlees', 'V', '', 200, 0, 'kook:120', 'riblap stoofvlees sudderlap'],
    ['salami', 'Salami', 'p', 'b', 400, 22, 1, 34, 0, 0, 80, 'Vleeswaren en kaas', 'VXB', '', 40, 0, 'koud', 'salami worst'],
    ['leverw', 'Leverworst', 'p', 'b', 290, 12, 5, 25, 0, 0, 150, 'Vleeswaren en kaas', 'VXB', '', 40, 0, 'koud', 'leverworst'],
    ['filam', 'Filet americain', 'p', 'b', 210, 14, 2, 16.5, 0, 0, 150, 'Vleeswaren en kaas', 'VB', '', 50, 0, 'koud', 'americain filet'],
    ['rookvl', 'Rookvlees', 'p', 'b', 115, 23, 0.5, 2.5, 0, 0, 100, 'Vleeswaren en kaas', 'VB', '', 60, 0, 'koud', 'rookvlees runderrookvlees'],
    // ---------- Vis ----------
    ['haring', 'Haring', 'p', 'bs', 210, 16, 0, 16, 0, 0, 300, 'Vis', 'VF', '', 100, 0, 'koud', 'haring hollandse nieuwe maatjes'],
    ['lekker', 'Lekkerbekje', 'p', 'd', 230, 13, 12, 14, 0.5, 0, 300, 'Vis', 'VFGB', '', 200, 0, 'pan:8', 'lekkerbekje gebakken vis'],
    ['kibbel', 'Kibbeling', 'p', 'ld', 230, 13, 12, 14, 0.5, 0, 300, 'Vis', 'VFGB', '', 200, 0, 'pan:6', 'kibbeling'],
    ['vissti', 'Vissticks', 'p', 'd', 200, 12, 18, 9, 1, 0, 450, 'Diepvries', 'VFGB', '', 200, 0, 'oven:15', 'vissticks visstick'],
    ['zalmbl', 'Zalm uit blik', 'p', 'bl', 150, 20, 0, 7.5, 0, 0, 213, 'Houdbaar', 'VF', '', 150, 0, 'blik', 'zalm blik'],
    ['mossel', 'Mosselen (zonder schelp)', 'p', 'd', 90, 14, 3.5, 2.2, 0, 0, 500, 'Vis', 'VF', '', 300, 0, 'kook:6', 'mosselen'],
    ['forel', 'Gerookte forel', 'p', 'b', 140, 22, 0, 5.5, 0, 0, 125, 'Vis', 'VFB', '', 100, 0, 'koud', 'forel'],
    // ---------- Zuivel ----------
    ['melk', 'Halfvolle melk', 'p', 'o', 46, 3.5, 4.7, 1.5, 0, 0, 1000, 'Zuivel en eieren', 'M', '', 300, 0, 'rauw', 'melk halfvol'],
    ['mmelk', 'Magere melk', 'p', 'o', 34, 3.5, 4.7, 0.1, 0, 0, 1000, 'Zuivel en eieren', 'M', '', 300, 0, 'rauw', 'melk mager'],
    ['karn', 'Karnemelk', 'p', 'os', 35, 3.5, 4, 0.5, 0, 0, 1000, 'Zuivel en eieren', 'M', '', 300, 0, 'rauw', 'karnemelk'],
    ['sojad', 'Sojadrink ongezoet', 'p', 'o', 32, 3.3, 0.3, 1.8, 0.5, 0, 1000, 'Zuivel en eieren', '', '', 300, 0, 'rauw', 'sojamelk soja drink plantaardige melk'],
    ['volyog', 'Volle yoghurt', 'p', 'os', 60, 3.8, 4.5, 3, 0, 0, 1000, 'Zuivel en eieren', 'M', '', 350, 0, 'rauw', 'yoghurt vol'],
    ['vkwark', 'Volle kwark', 'p', 'os', 125, 7.5, 3.5, 9, 0, 0, 500, 'Zuivel en eieren', 'M', '', 300, 0, 'rauw', 'kwark vol'],
    ['kefir', 'Kefir', 'p', 'os', 45, 3.5, 4, 1.5, 0, 0, 500, 'Zuivel en eieren', 'M', '', 300, 0, 'rauw', 'kefir'],
    ['vla', 'Vanillevla', 'k', 's', 110, 3, 17, 3, 0, 0, 1000, 'Zuivel en eieren', 'MB', '', 200, 0, 'rauw', 'vla toetje pudding'],
    ['eipud', 'Eiwitpudding', 'p', 's', 75, 10, 6, 1.5, 0, 200, 800, 'Zuivel en eieren', 'MB', 'beker', 200, 0, 'rauw', 'eiwitpudding proteine pudding'],
    ['eishake', 'Eiwitshake (kant-en-klaar)', 'p', 's', 60, 10, 4, 0.5, 0, 0, 330, 'Zuivel en eieren', 'MB', '', 330, 0, 'rauw', 'eiwitshake proteinshake shake'],
    ['kaas48', 'Kaas jong belegen 48+', 'p', 'b', 360, 24, 0, 29, 0, 0, 400, 'Vleeswaren en kaas', 'M', '', 40, 0, 'koud', 'kaas jong belegen goudse'],
    ['brie', 'Brie', 'p', 'b', 330, 20, 0, 28, 0, 0, 200, 'Vleeswaren en kaas', 'M', '', 40, 0, 'koud', 'brie camembert'],
    ['smeerk', 'Smeerkaas light', 'p', 'b', 160, 13, 4, 10, 0, 0, 200, 'Vleeswaren en kaas', 'MB', '', 40, 0, 'koud', 'smeerkaas'],
    ['roomk', 'Roomkaas light', 'p', 'b', 150, 7, 5, 11, 0, 0, 200, 'Vleeswaren en kaas', 'MB', '', 40, 0, 'koud', 'roomkaas philadelphia'],
    ['mozz', 'Mozzarella', 'p', 'l', 250, 18, 1, 19, 0, 0, 125, 'Vleeswaren en kaas', 'M', '', 125, 0, 'koud', 'mozzarella'],
    ['grky10', 'Griekse yoghurt 10%', 'p', 'os', 125, 4, 4, 10, 0, 0, 500, 'Zuivel en eieren', 'M', '', 300, 0, 'rauw', 'griekse yoghurt vol'],
    ['parm', 'Parmezaanse kaas', 'x', 'd', 400, 35, 0, 29, 0, 0, 150, 'Vleeswaren en kaas', 'M', '', 0, 10, 'koud', 'parmezaan parmigiano kaas'],
    // ---------- Vegetarisch ----------
    ['falafel', 'Falafel', 'p', 'ld', 235, 7, 22, 12, 6, 0, 200, 'Vegetarisch', 'B', '', 200, 0, 'oven:12', 'falafel'],
    ['vburger', 'Vegaburger', 'p', 'd', 205, 15, 10, 11, 4, 0, 200, 'Vegetarisch', 'GB', '', 200, 0, 'pan:8', 'vegaburger veggieburger vegetarische burger'],
    ['quorn', 'Quorn stukjes', 'p', 'ld', 100, 14, 3, 2.5, 6, 0, 300, 'Vegetarisch', 'B', '', 250, 0, 'pan:8', 'quorn mycoproteine'],
    ['seitan', 'Seitan', 'p', 'ld', 140, 25, 6, 2, 1, 0, 200, 'Vegetarisch', 'GB', '', 200, 0, 'pan:8', 'seitan'],
    // ---------- Kant-en-klaar en afhaal ----------
    ['ovenfr', 'Ovenfriet', 'k', 'd', 145, 2.5, 23, 4, 2.5, 0, 750, 'Diepvries', 'B', '', 300, 0, 'oven:20', 'patat friet frites ovenfrites patatjes'],
    ['friet', 'Patat (snackbar)', 'k', 'd', 300, 3.5, 37, 15, 3.5, 0, 300, 'Kant-en-klaar', 'B', '', 250, 0, 'koud', 'patat friet frites snackbar patatje'],
    ['partjes', 'Aardappelpartjes', 'k', 'd', 130, 2.5, 20, 4, 2.5, 0, 600, 'Diepvries', 'B', '', 350, 0, 'oven:20', 'wedges partjes'],
    ['puree', 'Aardappelpuree', 'k', 'd', 90, 2, 12, 3.5, 1.2, 0, 500, 'Kant-en-klaar', 'MB', '', 400, 0, 'kook:5', 'puree stamppot'],
    ['kroket', 'Kroket', 'p', 'ls', 230, 8, 18, 14, 1, 70, 560, 'Diepvries', 'VGB', 'kroket', 140, 0, 'oven:15', 'kroket rundvleeskroket'],
    ['frik', 'Frikandel', 'p', 'ls', 265, 12, 7, 21, 0.5, 85, 680, 'Diepvries', 'VXB', 'frikandel', 170, 0, 'oven:12', 'frikandel frikadel'],
    ['kaassouf', 'Kaassoufflé', 'p', 'ls', 295, 10, 23, 18, 1, 75, 600, 'Diepvries', 'MGB', 'soufflé', 150, 0, 'oven:15', 'kaassouffle'],
    ['kebabbr', 'Broodje döner', 'p', 'l', 225, 11, 22, 10, 1.5, 0, 350, 'Kant-en-klaar', 'VGB', '', 350, 0, 'koud', 'broodje kebab doner deuner durum shoarma'],
    ['pizza', 'Pizza margherita', 'k', 'd', 240, 10, 30, 8.5, 2, 0, 350, 'Diepvries', 'MGB', '', 350, 0, 'oven:12', 'pizza margarita'],
    ['pizzasal', 'Pizza salami', 'k', 'd', 265, 11, 28, 12, 2, 0, 350, 'Diepvries', 'MGBVX', '', 350, 0, 'oven:12', 'pizza salami pepperoni'],
    ['lasagne', 'Lasagne', 'k', 'd', 135, 7, 12, 6.5, 1, 0, 600, 'Kant-en-klaar', 'MGBV', '', 500, 0, 'oven:30', 'lasagne'],
    ['nasi', 'Nasi goreng', 'k', 'ld', 150, 6, 20, 5, 1.5, 0, 450, 'Kant-en-klaar', 'VB', '', 450, 0, 'pan:8', 'nasi nasi goreng'],
    ['bami', 'Bami goreng', 'k', 'ld', 145, 6, 19, 5, 1.5, 0, 450, 'Kant-en-klaar', 'VGB', '', 450, 0, 'pan:8', 'bami'],
    ['macar', 'Macaroni met gehakt', 'k', 'd', 140, 7, 17, 4.5, 1.5, 0, 450, 'Kant-en-klaar', 'VGB', '', 450, 0, 'kook:10', 'macaroni'],
    ['chili', 'Chili con carne', 'p', 'd', 105, 8, 9, 3.5, 3.5, 0, 450, 'Kant-en-klaar', 'VB', '', 450, 0, 'kook:10', 'chili con carne'],
    ['stamp', 'Boerenkoolstamppot', 'k', 'd', 95, 3, 12, 3.5, 3, 0, 500, 'Kant-en-klaar', 'MB', '', 450, 0, 'kook:5', 'stamppot boerenkool'],
    ['hutsp', 'Hutspot', 'k', 'd', 80, 1.5, 12, 2.5, 2.5, 0, 500, 'Kant-en-klaar', 'MB', '', 450, 0, 'kook:5', 'hutspot stamppot'],
    ['erwtsoep', 'Erwtensoep', 'p', 'l', 75, 5, 8, 2, 3, 0, 570, 'Kant-en-klaar', 'VXB', '', 500, 0, 'kook:5', 'snert erwtensoep soep'],
    ['tomsoep', 'Tomatensoep', 'k', 'ls', 40, 1.5, 6, 1, 1, 0, 570, 'Kant-en-klaar', 'B', '', 500, 0, 'kook:5', 'tomatensoep soep'],
    ['groensoep', 'Groentesoep', 'k', 'ls', 30, 1.5, 4, 0.8, 1.2, 0, 570, 'Kant-en-klaar', 'B', '', 500, 0, 'kook:5', 'groentesoep soep'],
    ['sushi', 'Sushi (zalm)', 'k', 'l', 150, 6, 25, 2.5, 0.5, 0, 300, 'Kant-en-klaar', 'VFB', '', 400, 0, 'koud', 'sushi maki nigiri'],
    ['maalsal', 'Maaltijdsalade kip', 'p', 'l', 130, 7, 12, 6, 2, 0, 350, 'Kant-en-klaar', 'VGB', '', 400, 0, 'koud', 'maaltijdsalade salade'],
    ['pann', 'Pannenkoeken', 'k', 'l', 200, 6, 27, 7.5, 1, 0, 400, 'Kant-en-klaar', 'MGB', '', 300, 0, 'pan:4', 'pannenkoek pannekoek flensjes'],
    // ---------- Brood en ontbijt ----------
    ['wbrood', 'Wit brood', 'k', 'b', 250, 8, 48, 2.5, 2.5, 30, 800, 'Brood', 'G', 'snee', 150, 0, 'koud', 'witbrood boterham'],
    ['bbrood', 'Bruin brood', 'k', 'b', 240, 9, 44, 2.5, 5, 35, 800, 'Brood', 'G', 'snee', 140, 0, 'koud', 'bruinbrood boterham'],
    ['krent', 'Krentenbol', 'k', 'bs', 270, 8, 50, 3.5, 3, 60, 360, 'Brood', 'GB', 'bol', 120, 0, 'koud', 'krentenbol krentenbollen'],
    ['crois', 'Croissant', 'k', 'b', 405, 8, 45, 21, 2, 45, 270, 'Brood', 'MGB', 'croissant', 90, 0, 'koud', 'croissant'],
    ['besch', 'Beschuit', 'k', 'bs', 395, 10, 75, 5, 4, 10, 130, 'Ontbijt', 'GB', 'beschuit', 40, 0, 'koud', 'beschuit'],
    ['ontbk', 'Ontbijtkoek', 'k', 's', 335, 4, 75, 1.5, 3, 25, 475, 'Ontbijt', 'GB', 'plak', 50, 0, 'koud', 'ontbijtkoek peperkoek'],
    ['bagel', 'Bagel', 'k', 'b', 260, 10, 50, 1.5, 2.5, 90, 360, 'Brood', 'GB', 'bagel', 90, 0, 'koud', 'bagel'],
    ['pistol', 'Bolletje', 'k', 'b', 270, 9, 52, 2, 3, 50, 300, 'Brood', 'GB', 'bolletje', 150, 0, 'koud', 'bolletje pistolet broodje'],
    ['tort', 'Tortilla wraps (tarwe)', 'k', 'b', 300, 8, 50, 7, 3, 60, 360, 'Brood', 'GB', 'wrap', 120, 0, 'koud', 'tortilla wrap'],
    ['cornf', 'Cornflakes', 'k', 'o', 380, 7, 84, 1, 3, 0, 500, 'Ontbijt', 'GB', '', 60, 0, 'rauw', 'cornflakes ontbijtgranen'],
    ['granola', 'Granola', 'k', 'o', 455, 10, 60, 18, 7, 0, 500, 'Ontbijt', 'GNB', '', 60, 0, 'rauw', 'granola'],
    ['cruesli', 'Cruesli', 'k', 'o', 440, 8, 65, 15, 6, 0, 600, 'Ontbijt', 'GB', '', 60, 0, 'rauw', 'cruesli muesli krokant'],
    // ---------- Koolhydraten ----------
    ['wpasta', 'Witte pasta', 'k', 'd', 355, 12, 72, 1.5, 3, 0, 500, 'Houdbaar', 'G', '', 0, 0, 'kook:10', 'pasta spaghetti macaroni penne'],
    ['wrijst', 'Witte rijst', 'k', 'ld', 350, 7, 78, 0.6, 1, 0, 1000, 'Houdbaar', '', '', 0, 0, 'kook:12', 'rijst witte'],
    ['mie', 'Mie', 'k', 'd', 365, 13, 70, 3, 3.5, 0, 250, 'Houdbaar', 'GB', '', 0, 0, 'kook:4', 'mie eiermie noedels'],
    ['rijstn', 'Rijstnoedels', 'k', 'd', 355, 6, 80, 1, 2, 0, 250, 'Houdbaar', '', '', 0, 0, 'kook:5', 'rijstnoedels noedels'],
    ['gnocchi', 'Gnocchi', 'k', 'd', 150, 4, 32, 0.5, 2, 0, 500, 'Houdbaar', 'GB', '', 400, 0, 'kook:3', 'gnocchi'],
    ['couscw', 'Couscous', 'k', 'ld', 360, 13, 72, 1.5, 4, 0, 500, 'Houdbaar', 'G', '', 0, 0, 'kook:5', 'couscous'],
    // ---------- Groente ----------
    ['ijsb', 'IJsbergsla', 'g', 'bl', 14, 0.9, 2, 0.1, 1.2, 0, 400, 'Groente en fruit', '', '', 0, 0, 'rauw', 'ijsbergsla sla'],
    ['ui', 'Ui', 'g', 'd', 40, 1.2, 8, 0.1, 1.7, 0, 1000, 'Groente en fruit', '', '', 0, 0, 'wok:5', 'ui uien'],
    ['rui', 'Rode ui', 'g', 'ld', 40, 1.2, 8, 0.1, 1.7, 0, 500, 'Groente en fruit', '', '', 0, 0, 'wok:4', 'rode ui'],
    ['peult', 'Peultjes', 'g', 'd', 40, 3, 5, 0.2, 2.5, 0, 200, 'Groente en fruit', '', '', 0, 0, 'wok:4', 'peultjes peulen'],
    ['spitsk', 'Spitskool', 'g', 'd', 27, 1.5, 3.5, 0.2, 2.5, 0, 600, 'Groente en fruit', '', '', 0, 0, 'wok:5', 'spitskool kool'],
    ['witk', 'Witte kool', 'g', 'd', 27, 1.4, 3.5, 0.2, 2.5, 0, 500, 'Groente en fruit', '', '', 0, 0, 'kook:10', 'witte kool kool'],
    ['zuurk', 'Zuurkool', 'g', 'd', 20, 1.2, 2, 0.2, 2.5, 0, 500, 'Groente en fruit', '', '', 0, 0, 'kook:10', 'zuurkool'],
    ['pastin', 'Pastinaak', 'g', 'd', 72, 1.5, 14, 0.3, 4, 0, 500, 'Groente en fruit', '', '', 0, 0, 'oven:25', 'pastinaak'],
    ['koolr', 'Koolrabi', 'g', 'ld', 25, 1.7, 3.5, 0.1, 1.5, 0, 500, 'Groente en fruit', '', '', 0, 0, 'kook:10', 'koolrabi'],
    ['tuinb', 'Tuinbonen', 'g', 'd', 60, 5.5, 6, 0.5, 5, 0, 450, 'Diepvries', '', '', 0, 0, 'kook:8', 'tuinbonen bonen'],
    ['spindv', 'Spinazie (diepvries)', 'g', 'd', 22, 2.8, 1, 0.4, 2.2, 0, 450, 'Diepvries', '', '', 0, 0, 'kook:5', 'spinazie'],
    ['broccdv', 'Broccoli (diepvries)', 'g', 'd', 31, 2.8, 2.5, 0.4, 3, 0, 450, 'Diepvries', '', '', 0, 0, 'kook:6', 'broccoli'],
    ['sperdv', 'Sperziebonen (diepvries)', 'g', 'd', 30, 2, 4, 0.2, 3.2, 0, 450, 'Diepvries', '', '', 0, 0, 'kook:8', 'sperziebonen boontjes'],
    // ---------- Fruit ----------
    ['wmel', 'Watermeloen', 'f', 's', 33, 0.6, 7, 0.2, 0.4, 0, 1500, 'Groente en fruit', '', '', 0, 0, 'rauw', 'watermeloen meloen'],
    ['pruim', 'Pruim', 'f', 's', 48, 0.7, 10, 0.2, 1.6, 60, 500, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw', 'pruim pruimen'],
    ['grapef', 'Grapefruit', 'f', 's', 35, 0.7, 7, 0.1, 1.5, 0, 900, 'Groente en fruit', '', '', 0, 0, 'rauw', 'grapefruit pompelmoes'],
    ['abrik', 'Abrikoos', 'f', 's', 46, 1, 9, 0.2, 2, 40, 500, 'Groente en fruit', '', 'stuk', 0, 0, 'rauw', 'abrikoos abrikozen'],
    ['appelm', 'Appelmoes', 'f', 'os', 73, 0.2, 17, 0.1, 1.5, 0, 700, 'Houdbaar', 'B', '', 0, 0, 'rauw', 'appelmoes'],
    ['rozijn', 'Rozijnen', 'f', 'os', 290, 3, 66, 0.5, 4, 0, 250, 'Houdbaar', '', '', 0, 25, 'rauw', 'rozijnen krenten'],
    ['dadel', 'Dadels', 'f', 's', 285, 2, 66, 0.3, 7, 8, 250, 'Houdbaar', '', 'dadel', 0, 0, 'rauw', 'dadels'],
    ['gabrik', 'Gedroogde abrikozen', 'f', 's', 250, 3.5, 55, 0.5, 7, 0, 250, 'Houdbaar', '', '', 0, 30, 'rauw', 'abrikozen gedroogd'],
    // ---------- Vetten ----------
    ['halv', 'Halvarine', 'v', 'b', 360, 0, 0, 40, 0, 0, 500, 'Zuivel en eieren', '', '', 0, 5, 'koud', 'halvarine margarine boter'],
    ['roomb', 'Roomboter', 'v', 'bd', 740, 0.6, 0.6, 82, 0, 0, 250, 'Zuivel en eieren', 'M', '', 0, 10, 'koud', 'boter roomboter'],
    ['bakb', 'Vloeibare bak- en braadboter', 'v', 'd', 800, 0, 0, 89, 0, 0, 500, 'Houdbaar', 'B', '', 0, 10, 'koud', 'bakboter braadboter vloeibaar'],
    ['zonol', 'Zonnebloemolie', 'v', 'd', 900, 0, 0, 100, 0, 0, 1000, 'Houdbaar', '', '', 0, 10, 'koud', 'olie zonnebloem'],
    ['kokol', 'Kokosolie', 'v', 'd', 900, 0, 0, 100, 0, 0, 500, 'Houdbaar', '', '', 0, 10, 'koud', 'kokosolie'],
    ['notmix', 'Notenmix ongezouten', 'v', 's', 630, 20, 12, 54, 8, 0, 200, 'Noten en zaden', 'N', '', 0, 15, 'rauw', 'noten notenmix studentenhaver'],
    // ---------- Sauzen en smaakmakers ----------
    ['mayo', 'Mayonaise', 'x', 'dl', 700, 1, 1.5, 77, 0, 0, 500, 'Houdbaar', 'B', '', 0, 15, 'koud', 'mayonaise mayo'],
    ['fritess', 'Fritessaus', 'x', 'd', 290, 0.5, 9, 28, 0, 0, 500, 'Houdbaar', 'B', '', 0, 20, 'koud', 'fritessaus frietsaus'],
    ['ketch', 'Ketchup', 'x', 'd', 100, 1.5, 23, 0.2, 0.5, 0, 500, 'Houdbaar', 'B', '', 0, 15, 'koud', 'ketchup tomatenketchup'],
    ['sate', 'Satésaus', 'x', 'd', 225, 6, 15, 15, 2, 0, 400, 'Houdbaar', 'NB', '', 0, 30, 'kook:3', 'satesaus pindasaus'],
    ['knofs', 'Knoflooksaus', 'x', 'dl', 295, 1, 8, 29, 0, 0, 500, 'Houdbaar', 'MB', '', 0, 20, 'koud', 'knoflooksaus'],
    ['mosterd', 'Mosterd', 'x', 'bd', 147, 7, 8, 9, 3, 0, 250, 'Houdbaar', '', '', 0, 10, 'koud', 'mosterd'],
    ['slasaus', 'Slasaus', 'x', 'l', 295, 0.5, 12, 27, 0, 0, 500, 'Houdbaar', 'B', '', 0, 15, 'koud', 'slasaus dressing'],
    ['tompur', 'Tomatenpuree', 'x', 'd', 87, 4.5, 14, 0.5, 4, 0, 140, 'Houdbaar', '', '', 0, 30, 'kook:3', 'tomatenpuree'],
    ['knofl', 'Knoflook', 'x', 'd', 145, 6, 28, 0.5, 2, 0, 100, 'Groente en fruit', '', '', 0, 5, 'wok:1', 'knoflook'],
    // ---------- Zoet beleg ----------
    ['hagel', 'Hagelslag puur', 't', 'b', 488, 5, 70, 20, 4, 0, 400, 'Ontbijt', 'B', '', 0, 15, 'koud', 'hagelslag chocoladehagel'],
    ['jam', 'Jam', 't', 'b', 237, 0.5, 58, 0.1, 1, 0, 450, 'Ontbijt', 'B', '', 0, 15, 'koud', 'jam confiture'],
    ['stroop', 'Appelstroop', 't', 'b', 280, 1, 68, 0.2, 1.5, 0, 450, 'Ontbijt', 'B', '', 0, 15, 'koud', 'appelstroop stroop'],
    ['honing', 'Honing', 't', 'bo', 320, 0.4, 80, 0, 0, 0, 350, 'Ontbijt', '', '', 0, 10, 'koud', 'honing'],
    ['chocop', 'Chocoladepasta', 't', 'b', 540, 6, 55, 32, 3, 0, 400, 'Ontbijt', 'NB', '', 0, 15, 'koud', 'chocopasta nutella hazelnootpasta'],
    // ---------- Snacks en snoep ----------
    ['chips', 'Chips naturel', 'k', 's', 538, 6, 50, 34, 4, 0, 225, 'Snacks en snoep', 'B', '', 40, 0, 'koud', 'chips'],
    ['popc', 'Popcorn (zout)', 'k', 's', 474, 9, 55, 22, 10, 0, 100, 'Snacks en snoep', 'B', '', 30, 0, 'koud', 'popcorn'],
    ['stroopw', 'Stroopwafel', 'k', 's', 459, 4, 65, 20, 1.5, 30, 300, 'Snacks en snoep', 'MGB', 'stroopwafel', 30, 0, 'koud', 'stroopwafel koek'],
    ['koek', 'Biscuitjes', 'k', 's', 448, 7, 70, 15, 2.5, 8, 200, 'Snacks en snoep', 'GB', 'koekje', 24, 0, 'koud', 'koekjes biscuit koek'],
    ['muesreep', 'Mueslireep', 'k', 's', 411, 6, 65, 13, 5, 25, 150, 'Snacks en snoep', 'GNB', 'reep', 25, 0, 'koud', 'mueslireep reep'],
    ['eiwreep', 'Eiwitreep', 'p', 's', 375, 32, 32, 12, 6, 55, 330, 'Snacks en snoep', 'MB', 'reep', 55, 0, 'koud', 'eiwitreep proteinereep protein bar reep'],
    ['ijs', 'Vanille-ijs', 'k', 's', 200, 3.5, 23, 10.5, 0, 0, 900, 'Diepvries', 'MB', '', 100, 0, 'koud', 'ijs roomijs'],
    ['drop', 'Drop', 'k', 's', 356, 3, 85, 0.5, 0, 0, 250, 'Snacks en snoep', 'B', '', 25, 0, 'koud', 'drop snoep'],
  ];


  /* zoekwoorden voor de oorspronkelijke producten (nieuwe rijen hebben ze in kolom 18) */
  const ALIAS = {
    kip: 'kip kipfilet kipborst', kipdij: 'kippendij dijfilet', kalk: 'kalkoen', geh: 'gehakt', rreep: 'reepjes', bief: 'steak biefstuk',
    vhaas: 'varken haas', shoarma: 'shoarma shawarma kip', kipbel: 'kip beleg', ham: 'ham beenham achterham', kab: 'kabeljauw vis',
    kool: 'vis koolvis', zalm: 'zalm vis', garn: 'garnalen scampi', ton: 'tonijn', mak: 'makreel', ei: 'ei eieren eitje omelet',
    eiwit: 'eiwit eiwitten', kwark: 'kwark', grk: 'griekse yoghurt', hut: 'cottage cheese huttenkase', kaas: 'kaas', kaas20: 'kaas mager',
    tofu: 'tofu', tem: 'tempeh', lin: 'linzen', kik: 'kikkererwten', kid: 'bruine bonen kidneybonen', eda: 'edamame sojabonen',
    whey: 'eiwitpoeder proteine whey shake', hav: 'havermout oats pap', vbrood: 'brood boterham', rog: 'roggebrood', wrap: 'wrap',
    rw: 'rijstwafel', rijst: 'rijst', aard: 'aardappel aardappelen piepers', kriel: 'kriel krieltjes', zoet: 'zoete aardappel bataat',
    pasta: 'pasta spaghetti macaroni penne', noedel: 'noedels', brocc: 'broccoli', sla: 'sla salade', wok: 'wokgroente roerbakgroente',
    ban: 'banaan', app: 'appel', aardb: 'aardbei', blauw: 'blauwe bessen blueberries', olie: 'olie olijfolie', avo: 'avocado',
    pkaas: 'pindakaas', pinda: 'pinda pindas nootjes', choc: 'chocolade', mais: 'mais', pass: 'tomatensaus passata', kokos: 'kokosmelk',
    soja: 'sojasaus ketjap', tzat: 'tzatziki'
  };
  const products = RAW.map(r => ({
    id: r[0], n: r[1], c: r[2], r: r[3], kc: r[4], p: r[5], k: r[6], v: r[7], f: r[8],
    u: r[9], pk: r[10], a: r[11], fl: r[12], un: r[13], mx: r[14], dp: r[15], prep: r[16], al: r[17] || ALIAS[r[0]] || ''
  }));
  /* allergenen die in de basislijst niet met de hand staan: afgeleid uit naam en zoekwoorden.
     Liever een keer te vaak gemarkeerd dan te weinig. Z melkeiwit, E ei, P pinda, Y soja, K schaal- en schelpdieren */
  const ALG = [
    ['Z', /melk|kaas|kwark|yoghurt|skyr|kefir|karne|room|boter(?!ham)|\bvla\b|pudding|vanille-ijs|chocolade(?!.*85)|whey|wei-eiwit|mozzarella|feta|brie|parmezaan|tzatziki|h[uü]ttenk|cottage|mayonaise|fritessaus|knoflooksaus|pannenkoek|lasagne|pizza|macaroni met|cruesli|granola|eiwitshake/i, /soja|haver|amandel|kokos|plantaardig|pindakaas|erwteneiwit/i],
    ['E', /\bei\b|eieren|eiwit vloeibaar|vloeibaar eiwit|omelet|mayonaise|fritessaus|knoflooksaus|slasaus|pannenkoek|lasagne|\bmie\b|bami|kipnugget|kipschnitzel|vissticks|lekkerbek|gehaktbal|falafel|vegaburger|quorn|gnocchi|granola/i],
    ['P', /pinda|sat[eé]saus|notenmix|studentenhaver/i],
    ['N', /sat[eé]saus|notenmix/i],
    ['Y', /soja|tofu|tempeh|edamame|ketjap|vega kip|vegetarisch gehakt|vegaburger|vleesvervang|sojasaus|nasi|bami|miso/i],
    ['K', /garnaal|garnalen|krab|kreeft|mossel|oester|scampi|inktvis|calamari|kroepoek/i],
    ['G', /sojasaus|ketjap|erwtensoep|tomatensoep|groentesoep|vissticks|lekkerbek|kibbeling|kipschnitzel|kipnugget|pizza|lasagne|macaroni|falafel|seitan|gnocchi/i]
  ];
  function deriveFlags(p) {
    /* ook bij een eigen product: wat de naam verraadt (bijv. "pindareep") telt mee, naast wat de gebruiker aanvinkt */
    const t = p.n + ' ' + (p.al || '');
    let fl = p.fl || '';
    for (const [c, re, not] of ALG) if (!fl.includes(c) && re.test(t) && !(not && not.test(t))) fl += c;
    if (fl.includes('M') && !fl.includes('Z')) fl += 'Z';  // alles met lactose bevat ook melkeiwit
    p.fl = fl;
    return p;
  }
  products.forEach(deriveFlags);
  const byId = {};
  products.forEach(p => { byId[p.id] = p; });

  root.VP = root.VP || {};
  root.VP.products = products;
  root.VP.deriveFlags = deriveFlags;
  root.VP.P = byId;
  /* eigen product van de gebruiker toevoegen (zelfde vorm als hierboven) */
  root.VP.addProduct = function (o) {
    if (!o || !o.id || byId[o.id]) return byId[o && o.id];
    const p = Object.assign({ r: '', u: 0, pk: 500, a: 'Eigen producten', fl: '', un: '', mx: 0, dp: 0, prep: 'koud', al: '' }, o);
    deriveFlags(p);
    if (!root.VP.AISLES.includes(p.a)) root.VP.AISLES.push(p.a);
    products.push(p); byId[p.id] = p; return p;
  };
  root.VP.CATS = [['p', 'Eiwit'], ['k', 'Koolhydraten'], ['v', 'Vetten'], ['g', 'Groente'], ['f', 'Fruit'], ['x', 'Sauzen en smaakmakers'], ['t', 'Zoet beleg']];
  /* looproute door een gemiddelde supermarkt */
  root.VP.AISLES = ['Groente en fruit', 'Brood', 'Vlees', 'Vis', 'Vegetarisch', 'Vleeswaren en kaas', 'Zuivel en eieren', 'Ontbijt', 'Houdbaar', 'Noten en zaden', 'Kant-en-klaar', 'Snacks en snoep', 'Diepvries'];
})(typeof globalThis !== 'undefined' ? globalThis : window);

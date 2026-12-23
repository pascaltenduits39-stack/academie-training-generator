# Voedingsportaal: architectuur

> Bijgewerkt december 2026: voor backend, datamodel, API en privacy geldt nu `docs/PJOTTER-BACKEND.md`. Dit document blijft als achtergrond.

Status: werkende demo (december 2026). Dit document beschrijft hoe de demo in elkaar zit en hoe we hem omzetten naar een product dat coaches kunnen afnemen.

## 1. Productvisie in één zin

Een coach zet per klant een doel en een productset klaar; de klant maakt daarmee in 2 minuten een weekmenu, swapt wat hij niet lekker vindt en zet de boodschappen in één keer in een online supermarktmandje.

## 2. Wat we hebben overgenomen van de Amerikaanse voorbeelden

| Voorbeeld | Wat zij goed doen | Zo zit het in ons model |
|---|---|---|
| Eat This Much | Regenereren op drie niveaus: week, dag, maaltijd | Knoppen "Nieuw weekmenu", "Deze dag opnieuw maken", "Andere maaltijd" |
| Eat This Much | Restjes-patronen (diner → lunch volgende dag) | Optie "Diner van gisteren als lunch"; boodschappen tellen automatisch mee |
| Eat This Much | Voorraad (pantry) | "Heb ik al in huis" op de boodschappenlijst |
| Eat This Much | Boodschappenlijst past zich aan bij elke swap | Lijst wordt altijd live uit het menu berekend |
| That Clean Life | Sjablonen voor professionals | 4 coach-sjablonen (afvallen basis, krachtsport, vegetarisch, meal prep) |
| That Clean Life | Plan delen met klant via link, klant bestelt via "Shop"-knop | Koppelcode (demo) / uitnodigingslink (product); Picnic-knop |
| That Clean Life | Prijs per coach: $30–60 per maand | Basis voor ons verdienmodel (zie SUPERMARKT-ROUTE.md) |
| Instacart Developer Platform | Eén API-call maakt van een lijst een winkelbare pagina | Ons retailer-adapter-ontwerp (§5) en de pitch richting Picnic |

Wat wij extra doen: eiwitdoel per beweegniveau, vergrendelde velden voor de coach, "nooit"-lijst, harde filters op voedingswensen (ook notenvrij, geen varkensvlees, geen vis), sortering op minst bewerkt en meeste vezels, en Nederlandse producten en supermarkten.

## 3. Demo: opbouw

```
voedingsportaal/
  index.html          opmaak en stijl
  js/products.js      productdatabase (154 producten, gemiddelden per 100 g)
  js/engine.js        rekenkern, zonder DOM: draait in browser én node
  js/app.js           klant- en coachinterface, staat in localStorage
  tests/engine.test.js  300 willekeurige profielen, ~70.000 controles
  docs/               dit document en de supermarktroute
```

Draaien: open `index.html` in een browser. Testen: `node tests/engine.test.js`.

### Rekenkern (engine.js)

1. **Doelen**: kcal van de klant; eiwit = gewicht × factor (1,2 / 1,4 / 1,6 / 2,1); vet 30% van kcal; koolhydraten vullen aan; vezels minimaal 30 g.
2. **Filter**: elk product heeft vlaggen (lactose, gluten, vlees/vis, vis, varken, noten, bewerkt). Een wens filtert hard; een product op de nooit-lijst ook.
3. **Sjablonen per maaltijd**: bowl, brood, warme lunch/salade, diner, tussendoor, restje. Elk sjabloon vraagt rollen (eiwitbron, koolhydraatbron, groente, fruit, vet, smaakmaker).
4. **Keuze**: eerst uit favorieten en coach-aanbevelingen, anders de best scorende producten (eiwit en vezels per 100 kcal, onbewerkt voorop). Variatie bepaalt hoe snel er gerouleerd wordt.
5. **Porties**: per maaltijd lossen we een 2×2-stelsel op (gram eiwitbron, gram koolhydraatbron) zodat calorieën én eiwit kloppen, binnen realistische grenzen. Het restverschil vangt de vetbron op. Daarna verdeelt `balance()` wat een maaltijd tekortkomt over de rest van de dag.
6. **Resultaat in tests**: 97% van de dagen binnen 5% van het caloriedoel, 96% haalt ≥ 90% van het eiwitdoel.

Bekende beperkingen van de demo:
- Vet wordt niet actief gestuurd en kan 20–30% van het doel afwijken.
- Vezels liggen gemiddeld rond 50 g per dag. Dat is gezond, maar wie niet gewend is aan veel vezels moet rustig opbouwen. Een bovengrens toevoegen.
- Recepten zijn samengesteld uit componenten met een gegenereerde bereiding, geen uitgeschreven recepten met foto.
- Voedingswaarden zijn afgeronde gemiddelden en moeten tegen NEVO gevalideerd worden.

## 4. Doelarchitectuur (product)

```
 Klant-app (PWA)        Coach-dashboard          Academie Overgewicht
        \                    |                     (embed of SSO)
         \                   |                        /
          +---------- API (Supabase / Postgres) -----+
                     |            |             |
               Menu-engine   Productdatabase  Retailer-adapters
               (zelfde       NEVO + merken     LinkOut · AH · Picnic
                engine.js)   + EAN-koppeling
```

| Laag | Keuze | Waarom |
|---|---|---|
| Frontend | Huidige HTML/JS doorontwikkelen tot PWA (installeerbaar op telefoon) | Geen app-store nodig, één codebasis, later inpakken als app kan altijd |
| Backend | Supabase (Postgres, login, opslag) | Gratis instap, rij-beveiliging per coach, EU-regio beschikbaar |
| Engine | `engine.js` ongewijzigd hergebruiken, server-side voor coaches | Al getest en los van de interface |
| Hosting | Netlify, Vercel of Cloudflare Pages | Gratis voor dit volume |

Geschatte kosten tot circa 50 coaches: € 0–25 per maand.

### Datamodel

- `coaches` (id, praktijknaam, kleur, logo, abonnement)
- `clients` (id, coach_id, naam, doel-instellingen, vergrendelingen, notitie)
- `client_products` (client_id, product_id, status: favoriet / aanbevolen / nooit)
- `templates` (id, coach_id of algemeen, instellingen, productset)
- `menus` (id, client_id, week, json met dagen en maaltijden, vastgezet)
- `products` (id, nevo_code, voedingswaarden, vlaggen, rollen, bereiding)
- `retail_products` (product_id, retailer, ean, artikelnummer, verpakking, prijs, bijgewerkt_op)
- `orders` (client_id, menu_id, retailer, status, aantal producten, mandbedrag): de meetdata voor het gesprek met de supermarkt

### Integratie met Academie Overgewicht

1. **Kort**: het portaal als losse webapp, gelinkt vanuit het platform.
2. **Middellang**: ingebed (iframe) met één login (SSO), zodat klanten niet opnieuw inloggen.
3. **Los product**: dezelfde app onder de naam en kleur van een andere coach (white-label staat al in de demo).

## 5. Retailer-adapters

Elke supermarkt krijgt een adapter met hetzelfde contract, zodat het menu niet weet welke winkel er achter zit:

```
matchProducts(lijst)   → per regel een artikel van deze winkel (via EAN of zoekterm)
createBasket(artikelen) → link of mandje bij de winkel
status()               → werkt de koppeling, wat kost hij
```

| Adapter | Hoe | Status |
|---|---|---|
| LinkOut | Per product een zoeklink naar AH of Jumbo | Werkt nu, legaal, geen afspraak nodig |
| AH-partnerprogramma | "Zet op lijst"-knop van AH voor externe sites (bestaat sinds 2016) | Aanvragen; huidige voorwaarden checken |
| Picnic | Officiële koppeling via partnerschap | Doel; zie SUPERMARKT-ROUTE.md |
| Picnic onofficieel | Gemeenschapsbibliotheek op hun interne API | Alleen voor een interne test met eigen account; niet voor klanten |

## 6. Privacy (AVG)

Gewicht, doelen en voedingswensen zoals lactose-intolerantie zijn **gezondheidsgegevens**, en dat is een bijzondere categorie onder de AVG (artikel 9). Nodig vóór de beta met echte klanten:

- uitdrukkelijke toestemming van de klant, met uitleg waarvoor;
- verwerkersovereenkomst tussen jou en elke coach die het portaal afneemt;
- opslag in de EU, versleuteld, met rijbeveiliging per coach;
- alleen doorsturen naar de supermarkt wat nodig is: de producten, nooit het gewicht of de doelen.

De demo slaat alles alleen lokaal in de browser op.

## 7. Volgende stappen

1. Eigen test (jij): een week volgen in de demo, knelpunten noteren.
2. Vetsturing en vezel-bovengrens in de engine.
3. Productlijst valideren tegen NEVO, aanvullen tot ~250 producten.
4. Supabase-backend met login voor coach en klant.
5. Beta met 5–10 klanten; meten wat de supermarkt wil weten (zie SUPERMARKT-ROUTE.md).

# Route naar een echte supermarktkoppeling

> Bijgewerkt december 2026: voor de technische supermarktkoppeling (RetailerAdapter, affiliate, partner-API) geldt nu `docs/PJOTTER-BACKEND.md`. Dit document blijft als achtergrond.

Doel: het weekmenu met één klik in het mandje van een online supermarkt, zodat de klant alleen nog een bezorgmoment kiest en afrekent.

## 1. Stand van zaken (december 2026)

| Supermarkt | Officiële API voor derden | Wat er wel is |
|---|---|---|
| Picnic | Niet publiek | Partijen als Haplijst vullen het Picnic-mandje al; ontwikkelaars gebruiken de interne app-API zonder afspraak met Picnic. Picnic kan dat op elk moment blokkeren, en de gebruiksvoorwaarden verbieden het. |
| Albert Heijn | Geen open API | Partnerprogramma met een "zet op lijst"-knop voor externe receptensites (sinds 2016). Apps als Makkelijk Afvallen en de Voedingsapp van FitmetMike bieden bestellen bij AH aan. |
| Jumbo | Geen open API | Eerder een bestelknop op foodblogs via een samenwerking. Verder alleen onofficiële routes. |
| Instacart (VS, ter vergelijking) | Ja: Developer Platform | Eén API-call maakt van een boodschappenlijst een winkelbare pagina. Dit is het model om aan een Nederlandse supermarkt te laten zien. |

Conclusie: een officiële koppeling komt er alleen via een afspraak. De weg daarheen is bewijzen dat klanten via ons portaal structureel bestellen.

## 2. Aanpak in vier fases

**Fase 0, nu: demo.** Mandje is gesimuleerd. Zoeklinks naar AH en Jumbo werken echt.

**Fase 1, beta (2–3 maanden): bewijs verzamelen.**
- 10–30 klanten gebruiken het portaal een maand of langer.
- Boodschappenlijst kopiëren of zoeklinks gebruiken; per klant bijhouden of er besteld is.
- Meten (dit is wat de supermarkt wil weten):
  - aantal actieve gebruikers per week;
  - percentage weken waarin er besteld is;
  - geschatte mandwaarde per bestelling (klant laat het bedrag zien of vult het in);
  - aantal producten per mand en hoe vaak hetzelfde product terugkomt;
  - hoe lang klanten blijven (retentie na 4 en 8 weken).

**Fase 2, gesprek met Picnic.**
Mee te nemen:
- de werkende demo (deze link) en een korte video van de 2-minutenflow;
- de cijfers uit fase 1;
- de vraag, concreet: "Kunnen wij een lijst met producten (EAN of jullie artikel-id) naar het mandje van een ingelogde Picnic-klant sturen, zoals het Instacart Developer Platform dat doet?";
- wat het Picnic oplevert: nieuwe klanten via coaches, volle weekmanden (het minimum bestelbedrag van € 40 haal je met een weekmenu makkelijk) en terugkerende bestellingen;
- het onderscheid: gezondheidsdoelen en coaching, geen receptenapp.

Ingang: Picnic heeft geen publiek partnerprogramma. Benader de afdeling partnerships of business development via LinkedIn, of via iemand uit je netwerk. Vraag ook of er al een programma is voor partijen als Haplijst.

**Fase 3, parallel: AH-partnerprogramma aanvragen.**
Het bestaande programma voor receptensites past op onze use case: een lijst producten naar "Mijn lijst" in de AH-app. Huidige voorwaarden en commissie navragen; oudere bronnen noemen tot 4% commissie, maar dat is niet gecontroleerd.

## 3. Verdienmodel (voorstel, te toetsen in de beta)

| Bron | Hoe | Opmerking |
|---|---|---|
| Licentie per coach | Vaste prijs per maand (That Clean Life: $30–60) | Grootste en meest voorspelbare bron |
| Inbegrepen bij Academie Overgewicht | Onderdeel van je eigen coaching | Maakt je eigen aanbod sterker |
| Commissie supermarkt | Percentage van de mand via een partnerprogramma | Alleen bij een officiële afspraak |
| Merkproducten (later) | Gesponsorde suggesties | Pas als het vertrouwen er is; altijd zichtbaar als gesponsord |

## 4. Risico's

- **Onofficiële koppeling gebruiken voor klanten**: kan zonder waarschuwing stoppen en botst met de voorwaarden van Picnic. Alleen voor een interne proef met je eigen account.
- **Productmatching**: een algemene "magere kwark" moet in de winkel naar een echt artikel. Oplossing: per supermarkt een vaste koppeltabel op EAN, beginnend bij de ~150 producten uit de database.
- **Prijzen en assortiment veranderen**: de koppeltabel moet regelmatig bijgewerkt worden; dat hoort in de afspraak met de supermarkt.
- **AVG**: naar de supermarkt gaan alleen producten en aantallen, nooit gezondheidsgegevens.

## Bronnen

- Haplijst: https://www.haplijst.nl/
- Onofficiële Picnic-API (Python): https://github.com/JulesHuisman/picnic-api
- AH opent "add-to-list widget" voor receptensites: https://nieuws.ah.nl/albert-heijn-stelt-add-to-list-widget-open-voor-externe-receptenwebsites/
- AH-bestelknop op externe receptensites: https://www.levensmiddelenkrant.nl/ah-plaatst-bestelknop-op-externe-receptensites
- Instacart Developer Platform: https://docs.instacart.com/developer_platform_api
- That Clean Life + Instacart: https://blog.thatcleanlife.com/that-clean-life-instacart-integration
- That Clean Life prijzen: https://thatcleanlife.com/pricing
- Eat This Much, werking en restjes: https://www.eatthismuch.com/how-it-works en https://help.eatthismuch.com/help/how-do-i-automate-leftovers

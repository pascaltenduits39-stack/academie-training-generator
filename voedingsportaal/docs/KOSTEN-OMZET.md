# Kosten en omzet van het Voedingsportaal

*Toelichting bij `docs/kosten-omzetmodel.xlsx`. Stand: december 2026. Alle bedragen zijn exclusief btw en voor belasting. Maand 1 is januari 2027, maand 24 is december 2028.*

## In het kort

1. **Als los bedrijf verdient het portaal zichzelf in twee jaar net niet terug.** In het basisscenario staat het na 24 maanden op **−€700**. Het kost ongeveer **€62.600** en brengt **€61.800** op. Pas vanaf maart 2028 is elke maand winstgevend.
2. **Het geld zit de eerste twee jaar in je eigen Academie.** De prijsstap van €47 naar €68, gedragen door het weekmenu en de behoudfase, levert eind 2028 ongeveer **€5.100 per maand** extra op. Dat is bijna net zoveel als alle coaches en sportscholen samen (€5.800 per maand). Reken je de helft daarvan toe aan het portaal, dan is het in **mei 2028 terugverdiend** en staat het na twee jaar op **+€48.900**.
3. **De Picnic-vergoeding is te klein om een bedrijf op te bouwen.** In het basisscenario is het eind 2028 zo'n **€300 per maand**. Het idee "gratis voor coaches, Pascal verdient per bestelling" brengt per coach ongeveer **€2 per maand** op. Met een abonnement is dat **€46**: 21 keer zoveel.
4. **Wat het moet dragen:** de Academie-prijs, abonnementen voor studio's (één locatie is gemiddeld bijna €10.000 waard) en abonnementen voor coaches. De supermarkt levert vooral een sterk verkoopargument en een ingang voor een partnerschap, geen salaris.
5. **Wat je minimaal nodig hebt:** de Academie-versie kost bijna niets, minder dan €4.000. Een versie die je aan coaches kunt verkopen kost ongeveer **€25.000** eenmalig (onder meer Pjotter fase 1, de DPIA en de voorwaarden). Op het diepste punt, in de zomer van 2027, heb je in het basisscenario **€21.000 tot €35.000** nodig. Het lagere bedrag geldt als de Academie-meeromzet meetelt, het hogere als het portaal het alleen moet doen.

---

## 1. Zo lees je het werkboek

| Tabblad | Wat staat erin |
|---|---|
| **Aannames** | Alle invoer, in de gele cellen. Bij elke aanname staat de bron, of "schatting". Verander je iets, dan rekent alles mee. |
| **Kosten** | Wat Pjotter per fase kost (uren × tarief), juridische kosten, ontwerp en de maandelijkse kosten: hosting, e-mail, monitoring, analytics, Mollie, onderhoud, marketing en de sales-zzp'er. Je eigen tijd staat apart: die geef je niet uit, maar hij heeft wel waarde. |
| **Omzet** | 24 maanden in drie scenario's: het Academie-effect, coaches, diëtisten, sportschoollocaties, ketens (white-label) en de vergoedingen van Picnic en AH. |
| **Kasstroom** | Bovenaan de kerncijfers. Daaronder per maand het resultaat, het cumulatief (de optelsom tot dan toe) en de terugverdientijd. |
| **Unit economics** | Wat één coach of locatie oplevert en kost, de break-even en de vergelijking van drie verdienmodellen. |
| **Gevoeligheid** | 19 varianten van het basisscenario: wat gebeurt er als één aanname verandert? |

Het model is op twee manieren gecontroleerd. LibreOffice heeft het werkboek doorgerekend: er zijn geen foutmeldingen (#REF, #DIV/0). Daarnaast is alles los in Python nagerekend, met dezelfde uitkomsten tot op de euro. De eerste rij van "Gevoeligheid" controleert zichzelf tegen "Kasstroom" en geeft "OK".

**Het "Academie-effect"** is het verschil tussen twee situaties:
- **met portaal:** de prijs gaat in maart 2027 naar €68, er zeggen minder leden op, maar er komen ook iets minder nieuwe leden bij en een deel zegt op bij de prijsstap;
- **zonder portaal:** de prijs blijft €47 en het aantal opzeggingen blijft gelijk.

De Skool-kosten (2,9% + 30 cent per betaling) gaan er al af. Het weekmenu draagt niet alleen de prijsstap: de behoudfase en de community doen ook mee. Daarom rekent het model **50%** van dit verschil toe aan het portaal. Die verdeling is een keuze, geen feit. Je past haar aan in Aannames.

## 2. Kerncijfers per scenario (na 24 maanden, december 2028)

| | Voorzichtig | Basis | Ambitieus |
|---|---|---|---|
| Betalende coaches | 26 | 74 | 173 |
| Diëtistenpraktijken | 6 | 12 | 25 |
| Sportschool-/studiolocaties | 3 | 11 | 35 |
| Ketendeals (white-label) | 0 | 0 | 1 |
| **Abonnementsomzet per maand (MRR)** | **€1.620** | **€5.820** | **€17.950** |
| Picnic/AH-vergoeding per maand | €11 | €314 | €3.220 |
| Academie-meeromzet per maand (100%) | €3.400 | €5.080 | €8.700 |
| Daarvan toegerekend aan het portaal (50%) | €1.700 | €2.540 | €4.350 |
| Omzet portaal over 24 maanden | €17.100 | €61.800 | €208.800 |
| Kosten portaal over 24 maanden | €41.700 | €62.600 | €139.300 |
| **Resultaat portaal alleen** | **−€24.600** | **−€700** | **+€69.500** |
| **Resultaat incl. Academie-effect** | **+€10.700** | **+€48.900** | **+€145.400** |
| Idem, na aftrek van je eigen tijd (à €50 per uur) | −€10.100 | +€7.300 | +€62.200 |
| Benodigd kapitaal, portaal alleen | €30.500 | €35.300 | €41.600 |
| Benodigd kapitaal incl. Academie-effect | €19.500 | €21.500 | €24.400 |
| Elke maand winst (portaal) vanaf | jan 2028 | mrt 2028 | mrt 2028 |
| Terugverdiend, portaal alleen | niet binnen 24 mnd | niet binnen 24 mnd (bijna) | jul 2028 |
| **Terugverdiend incl. Academie-effect** | **aug 2028** | **mei 2028** | **mrt 2028** |

**Wat de scenario's van elkaar onderscheidt** (alle waarden zijn aannames):

| | Voorzichtig | Basis | Ambitieus |
|---|---|---|---|
| Nieuwe coaches per maand (oplopend, vanaf juni 2027) | 1,5 → 2,5 | 4 → 7 | 8 → 16 |
| Coaches die opzeggen per maand | 6% | 5% | 4% |
| Gemiddelde prijs per coach | €39 | €45 | €49 |
| Prijs per locatie | €149 | €199 | €199 |
| Eigen tijd per week | 4 uur | 8 uur | 16 uur |
| Marketing per maand | €100 | €300 | €1.000 + sales-zzp'er €3.500 vanaf 2028 |
| Telt een portaalmandje bij Picnic als "recept"? | nee (0%) | half (50%) | ja (100%) |
| Minder opzeggingen in de Academie | 0,5 procentpunt | 1 procentpunt | 2 procentpunt |

**Waarom de cijfers lager zijn dan in het marktrapport.** Het rapport kwam voor het basisscenario uit op ongeveer €7.800 MRR. Dit model komt op €5.800, om drie redenen:
- coaches betalen pas vanaf juni 2027, na de pilots;
- diëtisten zijn apart gerekend, tegen €24 per maand;
- de instroom groeit geleidelijk.

Dat is bewust aan de voorzichtige kant.

## 3. Wat het minimaal kost om te starten

| Stap | Wat | Kosten (basis) |
|---|---|---|
| A. Alleen Academie (nu tot maart 2027) | Weekmenu-tool in de browser met PDF en boodschappenlijst, zonder server. Toets van de disclaimer en de claims. | **€500 tot €3.900.** Kan Pascal het zelf stabiel krijgen, dan blijft het bij €500. Moet Pjotter helpen, dan is het €3.400 (40 uur). |
| B. Klaar voor betalende coaches (april tot juni 2027) | Pjotter fase 1 (inloggen, gescheiden coachomgevingen, Mollie-facturatie, toestemmingen, export en verwijderen), DPIA, voorwaarden met verwerkersovereenkomst, huisstijl en demovideo | **€25.200** (voorzichtig €21.800, ambitieus €28.600) |
| Kaalste variant van B | Fase 1 van 150 uur, DPIA en voorwaarden, ontwerp zelf doen | ongeveer **€17.000** |
| Diepste punt in kas (basis) | Inclusief marketing, onderhoud en fase 2, voordat de omzet het overneemt (augustus–september 2027) | **€35.300**, of **€21.500** als de Academie-meeromzet meetelt |

**Eenmalige kosten over twee jaar:** €28.550 (voorzichtig), €38.750 (basis) en €48.950 (ambitieus). Daarvan:
- **Pjotter:** €19.550 tot €39.950, afhankelijk van het scenario.
- **Juridisch:** €7.000 (DPIA €2.500, voorwaarden €1.500, beveiligingscheck €2.500, claimtoets €500). Alle juridische bedragen zijn schattingen, behalve de bandbreedte van de beveiligingscheck: die komt uit het onderzoek (€1.500 tot €4.000).
- **Ontwerp:** €2.000.

**Maandelijkse kosten:**
- **Technisch:** hosting, e-mail, monitoring, analytics, boekhouding en Mollie samen **€95 tot €200 per maand** in maand 24. Bijna verwaarloosbaar.
- **Onderhoud door Pjotter:** **€510 tot €1.360 per maand**. Dit en marketing zijn de echte terugkerende kosten.
- **Mollie:** €0,35 per incasso. Bij een abonnement van €45 is dat minder dan 1%.

## 4. Wanneer je Pjotter inschakelt, en met welk budget

| Fase | Periode | Uren (voorzichtig / basis / ambitieus) | Budget basis (€85/uur) | Pas starten als… |
|---|---|---|---|---|
| 0. Academie-editie stabiel (PDF, EAN-koppeltabel) | jan – mrt 2027 | 30 / 40 / 40 | €3.400 | Alleen als je het niet zelf rond krijgt. Er is geen server nodig. |
| 1. B2B-basis | apr – jun 2027 | 150 / 180 / 220 | **€15.300** | Er zijn twee drempels. (a) Minstens 40% van de Academie-leden maakt in week 1 een menu, en gebruikers zeggen minder vaak op. (b) Minstens 10 coaches hebben schriftelijk "ja" gezegd op een pilot. |
| 2. Studio-dashboard, logo, QR, DPIA-maatregelen | jul – sep 2027 | 50 / 70 / 90 | €5.950 | Er zijn minstens 3 studio's die een pilot willen. |
| 3. Koppelingen (sportschoolsoftware, FIU-mandje, white-label) | jan – mrt 2028 | 0 / 60 / 120 | €5.100 | Er ligt een concrete partner op tafel: FIU, Virtuagym of een keten. |
| Onderhoud | vanaf jul 2027 | 6 / 10 / 16 per maand | €850 per maand | Doorlopend. |

Advies:
- Spreek met Pjotter **per fase een vaste prijs** af, met een duidelijke oplevering.
- Zijn uurtarief is een van de grotere knoppen. Bij €65 per uur is het resultaat na twee jaar €10.600 beter dan bij €85. Bij €106 per uur is het €11.100 slechter.
- Fase 1 is de grote beslissing: ongeveer €15.000. Neem die pas als de Academie het bewijs heeft geleverd.

## 5. Wanneer het zichzelf terugverdient

- **Portaal alleen:**
  - In het basisscenario is elke maand winstgevend vanaf **maart 2028**.
  - Het cumulatief staat eind 2028 op −€700. Het is dus rond **januari 2029** terugverdiend.
  - In het voorzichtige scenario dekt het portaal na een jaar nauwelijks zijn eigen maandkosten en verdient het de investering niet terug.
  - In het ambitieuze scenario is het in **juli 2028** terugverdiend.
- **Inclusief het Academie-effect (50%):**
  - **augustus 2028** in het voorzichtige scenario;
  - **mei 2028** in het basisscenario;
  - **maart 2028** in het ambitieuze scenario.
- **Let op de Academie-keuze.** Mogen bestaande leden de oude prijs van €47 houden?
  - Dan daalt het resultaat inclusief Academie in het basisscenario van €48.900 naar **€30.100**, en is het pas in **augustus 2028** terugverdiend.
  - In het voorzichtige scenario wordt het dan negatief (−€3.900).
  - Deze keuze is groter dan bijna elke B2B-aanname.

## 6. De grootste hefbomen

Uit het tabblad "Gevoeligheid": het effect op het resultaat na 24 maanden, inclusief Academie, in het basisscenario.

| Wat verandert | Effect op resultaat |
|---|---|
| Instroom van nieuwe klanten (conversie) ±30% | **±€18.400** |
| Academie start met 400 leden in plaats van 200 | **+€18.900** (bij 100 leden: −€9.500) |
| Academie: 2 procentpunt minder opzeggingen in plaats van 1 | **+€12.500** (geen effect: −€11.200) |
| Ontwikkeltarief €65 of €106 in plaats van €85 | +€10.600 / −€11.100 |
| Picnic: dubbel zoveel bestellers, 4 bestellingen per maand, recept telt mee | +€10.300 |
| Prijs per coach ±€10 | ±€8.000 |
| Prijs per locatie ±€50 | ±€4.900 |
| Opzeggingen coaches ±2 procentpunt | −€3.700 / +€4.300 |
| Picnic telt het portaalmandje niet als recept | −€2.100 |
| **Slecht weer:** meer opzeggingen, 30% minder instroom en een lagere prijs tegelijk | **−€26.100** (dan blijft er €22.900 over) |

**De les:** het resultaat hangt vooral af van drie dingen:
1. **hoeveel klanten je binnenhaalt.** Dat is verkoopwerk, één dag per week;
2. **hoe groot en trouw de Academie is**;
3. **wat de bouw kost.**

De supermarktvergoeding hoort pas daarna.

## 7. Eerlijk oordeel: is de Picnic-vergoeding genoeg om op te bouwen?

**Nee.** De vergoeding is goed gedocumenteerd (Awin, Picnic NL):
- **eenmalig per nieuwe klant:** €3 voor het eerste bezoek, €5 extra als gezin, €12 voor de eerste bestelling, €5 extra als daar een recept in zit;
- **daarna:** **€1 per bestelling met een recept**;
- de cookie loopt 30 dagen, en alleen klanten binnen het bezorggebied tellen.

Waarom dat niet genoeg is:
- **Het meeste geld krijg je maar één keer per nieuwe Picnic-klant.** Veel gebruikers zijn al klant bij Picnic, wonen buiten het bezorggebied of doen boodschappen bij AH of Jumbo.
- **Er blijft per trouwe gebruiker hooguit €1 per bestelling over.** Bij 3 bestellingen per maand is dat €3 per maand, en alleen als Picnic een mandje uit het portaal als "recept" telt. **Dat is nog onbekend:** vraag het na bij de Awin-programmamanager. In het voorzichtige scenario telt het niet, en dan is de vergoeding eind 2028 **€11 per maand**.
- **De vaste kosten alleen met die €1 dekken** vraagt in het basisscenario **820 vaste Picnic-bestellers**. Dat zijn ongeveer **8.200 eindgebruikers** met een bestelknop. Eind 2028 heeft het model er 1.280.
- **AH** (via Partnerize) maakt zijn tarief pas na aanmelding bekend. Het model rekent er daarom €0 voor. Vul het in zodra je het weet.

### Vergelijking: drie manieren om aan een coach te verdienen

Per coach per maand, voor Pascal, bij het aantal eindklanten per coach uit het scenario (8 / 10 / 12):

| Verdienmodel | Voorzichtig | Basis | Ambitieus |
|---|---|---|---|
| **A. Coach betaalt een abonnement** (€39 / €45 / €49, plus de Picnic-bonus) | €38,57 | **€46,05** | €55,73 |
| **B. Gratis voor coaches, Pascal verdient per bestelling** (het eerdere idee) | €0,17 | **€2,16** | €8,97 |
| **C. De klant betaalt zelf via de link van de coach** (FitChef-model: €7,95, de helft voor de coach, 60% van de klanten betaalt) | €17,40 | **€21,75** | €26,10 |
| A ten opzichte van B | 230× | **21×** | 6× |
| Eindklanten per coach nodig om met B evenveel te verdienen als met A | 1.837 | **213** | 75 |

**Conclusie over het eerdere idee "gratis voor coaches, Pascal verdient per bestelling":**
- Het voelt aantrekkelijk, omdat FitChef ook gratis is voor coaches. Maar FitChef verdient aan de **eindklant** (model C), niet aan de supermarkt.
- Een gemiddelde coach heeft 8 tot 15 klanten. Met model B verdient hij Pascal **een paar euro per maand**. Dat dekt geen supportvraag, laat staan de ontwikkeling.
- Model B werkt pas bij tienduizenden actieve bestellers, of met een supermarkt die een percentage van de mand betaalt. Geen enkele Nederlandse supermarkt doet dat aantoonbaar openbaar.

### Wat het verdienmodel wél moet dragen

1. **De Academie-prijsstap.** Dit is het snelst en het grootst: €3.400 tot €8.700 per maand extra. De taak van het portaal is dat de prijsstap niet tot extra opzeggers leidt. In het basisscenario lukt dat net: eind 2028 zijn er 245 leden met portaal, tegen 243 zonder.
2. **Studio's en sportscholen.**
   - Een locatie van €199 met 2% opzeggingen per maand is bijna €10.000 waard over de looptijd.
   - Vanaf **ongeveer 6 locaties** zijn de vaste maandkosten van het basisscenario gedekt.
   - Jaarcontracten zijn hier de grootste hefboom.
3. **Coachabonnementen, met keuze voor de coach.**
   - Of de coach betaalt zelf (Start €29, Pro €59).
   - Of de klant betaalt via de link van de coach en de coach krijgt een deel. Dat beantwoordt de vraag "waarom zou ik betalen als FitChef gratis is?".
   - Vanaf **28 betalende coaches** zijn de vaste kosten in het basisscenario gedekt. Tel je je eigen tijd mee, dan zijn het er 67.
4. **De supermarkt als bonus en als hefboom.**
   - Picnic en AH als vergoeding erbovenop.
   - De echte waarde zit in de cijfers die je opbouwt (hoeveel er besteld wordt en hoe vaak) voor een gesprek met FIU of Picnic over een echte mandkoppeling.
   - Een gesponsord product komt pas aan de orde bij tienduizenden gebruikers, en altijd zichtbaar als "gesponsord".

## 8. Unit economics in het kort (basis)

| Kengetal | Coach | Locatie |
|---|---|---|
| Opbrengst per maand | €45 | €199 |
| Contributie per maand (na Mollie en hosting) | €44,55 (99% marge) | €198,25 |
| Gemiddelde klantduur | 20 maanden | 50 maanden |
| LTV (wat een klant over de looptijd oplevert) | **€891** | **€9.913** |
| CAC (wat het kost om één klant binnen te halen), inclusief de helft van je eigen tijd | €196 | (gemiddeld) |
| CAC, alleen wat je echt uitgeeft | €46 | |
| LTV / CAC | 4,5× (gezond als dit boven 3× ligt) | |
| CAC terugverdiend in | 4,4 maanden | |

In het voorzichtige scenario zakt LTV/CAC naar **2,7×**, onder de vuistregel. In dat scenario is je tijd het duurst en verdient een klant per euro het minst.

## 9. Wat je eerst moet invullen of navragen

De vier aannames met het grootste effect zijn onbekend. Vul ze in Aannames in zodra je ze weet:
1. **Het echte ledental, de instroom en het aantal opzeggingen in de Academie** (nu geschat op 200 leden, 20 nieuwe per maand en 8% opzeggingen per maand).
2. **Gaan bestaande leden mee naar €68?** Dit scheelt €19.000 in het basisscenario.
3. **Awin/Picnic: telt een mandje uit het portaal als "bestelling met recept"?** En komt er een deeplink voor een hele lijst?
4. **Het tarief van Pjotter en een vaste prijs per fase.**

Na de eerste 10 pilotcoaches vul je de echte cijfers in: hoeveel pilots betalend worden, hoeveel coaches opzeggen en wat ze gemiddeld betalen. Daarmee ga je van schattingen naar een model dat je bijvoorbeeld aan een investeerder of bank kunt laten zien.

---

*Bronnen staan per aanname in het tabblad Aannames. Ze komen uit `reports/Voedingsportaal markt en lancering.md` en `research_notes/…/verdienmodel_gtm.md` en `supermarkt_koppelingen.md`: Awin Picnic NL, Mollie-tarieven, ChartMogul-churn, Knab en Freelance.nl voor tarieven, Supabase en Hetzner, en het FitChef-partnermodel. Alles wat "schatting" heet, is een aanname van dit model en geen gemeten feit.*

# Voedingsportaal: sales- en marketingmap

Versie 1, 23 december 2026. Gebaseerd op het rapport *Voedingsportaal markt en lancering* en de vijf onderzoeksnotities in `research_notes/`. Bedragen zonder bron zijn **[SCHATTING]** en moeten na de eerste tien pilots opnieuw worden doorgerekend. "Voedingsportaal" is een werktitel (zie §1.6).

Leeswijzer: §1 tot en met §4 zijn het *waarom* en *wat*; §5 tot en met §7 het *hoe*; §8 is de juridische checklist voor elke tekst die naar buiten gaat. Kant-en-klare teksten staan in `PITCHES.md`.

---

## 0. De kern in tien regels

1. **De markt is niet leeg.** FitChef (Breda) verkoopt al "weekmenu op je calorieën, onder de naam van je coach", met zo'n 300 coaches, een Virtuagym-koppeling en een model dat de coach niets kost ($5 per klant of 50 procent omzetdeling) ([FitChef partners](https://fitchef.com/nl/partners/)). Wie "weekmenu op calorieën" als verschil verkoopt, verliest.
2. **Het verschil is juistheid in de winkel en weinig koken.** Een menu van producten die mensen al kopen, met hele verpakkingen en restjes die meegaan naar volgende week, plus begeleiding bij volhouden. Het mandje is het visitekaartje.
3. **Maar het mandje is nu een demo.** Er is nog geen officiële koppeling met Picnic, AH of Jumbo. Verkoop het mandje dus nooit als "werkt al". Dat is misleidend en het kost vertrouwen op het moment dat een coach het test.
4. **Het snelste geld zit in de eigen Academie**, niet in B2B. De prijsstap van €47 naar ~€68 in maart is het grootste bedrag van 2027, en januari is de piekmaand voor afvallen.
5. **Volgorde:** Academie (bewijs) → 10 pilotcoaches → studio's → diëtisten → ketens en softwarepartners. Niet omdraaien.
6. **Eerste B2B-segment: online afvalcoaches en PT's met 10 tot 60 klanten,** liefst met een eigen Skool-community. Korte beslissing, voelen de pijn, kopen via collega's.
7. **Prijs:** coach betaalt €29 of €59 per maand, studio €179 per locatie. Een gratis route via omzetdeling (zoals FitChef) pas als het betaalsysteem voor eindklanten er is.
8. **Supermarktcommissie is een bonus,** geen verdienmodel. Picnic betaalt eenmalig tot zo'n €25 per nieuwe gezinsklant plus €1 per latere receptbestelling; AH en Jumbo zijn niet openbaar ([Awin Picnic NL](https://ui.awin.com/merchant-profile/102995)).
9. **Partnerpitches pas met cijfers.** Een kleine app zonder volume die bij Picnic aanklopt, krijgt geen antwoord. Begin via Awin en FIU, kom bij Picnic-BD terug met wekelijkse lijsten.
10. **Juridisch:** geen kilo-beloftes, geen "diëtist" in naam of tekst tenzij het klopt, geen ziektetermen, affiliatelinks altijd melden.

---

## 1. Positionering en kernboodschap

### 1.1 Positioneringszin

> **Voor afvalcoaches, PT's en sportscholen die willen dat hun klanten ook tussen de trainingen goed eten, is [Merknaam] het weekmenu dat thuis aankomt: van producten die je klant al lekker vindt, op kcal en eiwit, met de boodschappen per afdeling klaar. Anders dan receptenapps gaat het niet om koken, maar om simpel eten dat klopt, onder jouw naam.**

Consumentenversie (B1):

> **Je weekmenu ligt morgen bij je thuis. Van producten die je al lekker vindt.**

Zolang het mandje een demo is, gebruik je de eerlijke versie:

> **Je weekmenu en boodschappenlijst in 2 minuten. Van producten die je al lekker vindt.**

### 1.2 Drie boodschappen, in deze volgorde

| # | Boodschap | Bewijs | Voor wie het het zwaarst weegt |
|---|---|---|---|
| 1 | **"Je hoeft niet na te denken over wat je eet."** Menu klaar in 2 minuten, ruilen met één tik, cijfers blijven kloppen. | Werkt in de demo; tests: 97% van de dagen binnen 5% van het kcal-doel (eigen test, `docs/ARCHITECTUUR.md`) | Eindklant, coach |
| 2 | **"Van producten die je al kent."** Geen kookprojecten, geen onbekende ingrediënten. | Klachten over planners gaan over onrealistische recepten en extra werk ([r/MealPrepSunday](https://www.reddit.com/r/MealPrepSunday/comments/1rfmx8q/is_there_actually_a_meal_planning_tool_that/); [r/Cooking](https://www.reddit.com/r/Cooking/comments/1adyqxt/i_hate_all_mealplanning_apps/)) | Mensen met overgewicht, drukke gezinnen |
| 3 | **"De boodschappen kloppen."** Per afdeling, in hele pakken, restjes gaan mee. Later: in één keer in je mandje. | Yumzi noemt zelf pakgroottes en vrije tekst als grootste fouten ([Yumzi](https://yumzi.food/blog/recepten-naar-ah-winkelmand)) | Iedereen; het tastbare verschil |

Wat je **niet** als hoofdboodschap gebruikt: "calorieën tellen" (Mijn Eetmeter is gratis), "duizenden recepten" (FitChef en That Clean Life winnen daar), "AI" (zegt de doelgroep niets en wekt wantrouwen bij diëtisten).

### 1.3 Onderscheid per concurrent

| Concurrent | Wat ze goed doen | Waar wij winnen | Waar wij verliezen (eerlijk) | Zin voor in het gesprek |
|---|---|---|---|---|
| **FitChef** (NL) | Weekmenu op kcal/macro's, ruilen, gezinsporties, pauzeren, coachmodel gratis met omzetdeling, Virtuagym-koppeling, API, claimt 50% behoud na een jaar | Producten in plaats van recepten (minder koken), lijst in hele pakken met restjes, community-aanpak voor overgewicht, Nederlandse supermarktroute als doel | Zij zijn verder: echte app, 300 coaches, Virtuagym, eigen gezinsporties, gratis voor de coach. Wij hebben nog geen login en geen echt mandje | "FitChef is top als je klant graag kookt. Onze klanten willen niet koken: die willen weten wat ze bij de Appie pakken." |
| **Eat This Much** (VS) | Volledige automatische planner, ruilen, mandje naar Instacart/Walmart | Nederlands, Nederlandse producten en supermarkten, coachlaag, B1-taal | Veel meer functies, $5/maand consumentenprijs | "Werkt alleen met Amerikaanse winkels en Engelse producten." |
| **Virtuagym / Trainerize / Everfit** | Training, betalingen, app onder eigen merk; voeding als add-on ($20–45/mnd) | Voeding is bij ons de kern, niet een eetdagboek; NL-producten; geen Engels | Zij zijn het hele platform; wij zijn een losse tool ernaast | "Houd Virtuagym voor training. Wij doen het stuk tussen twee trainingen: wat eet je klant thuis." |
| **AH maaltijdplanner / Picnic weekplanner** | Gratis, lijst in één klik naar eigen winkel | Persoonlijk kcal- en eiwitdoel, coach stuurt mee, niet aan één winkel gebonden | Gratis, groot bereik, echte mandjes | "AH plant je avondeten. Wij plannen je hele dag op jouw doel." |
| **Benefit-app** (keten) | Weekmenu gekoppeld aan AH/Jumbo voor eigen leden | Beschikbaar voor elke zelfstandige club, onder eigen naam | Bewijst dat het kan; wij moeten het nog bouwen | "Wat Benefit voor eigen leden heeft gebouwd, kun jij nu ook bieden zonder eigen ontwikkelteam." |
| **That Clean Life** | Plannen voor professionals, PDF met eigen merk, $30–60/mnd | Nederlands, NL-producten, eenvoud | 8.000 recepten, 150 templates | Alleen relevant bij diëtisten die internationaal kijken |
| **Mijn Eetmeter** | Gratis, betrouwbaar, Voedingscentrum | Wij plannen vooruit, zij schrijven achteraf op | Gratis en overheid | "Eetmeter vertelt wat je gisteren at. Wij vertellen wat je morgen eet." |

**Kritische noot.** Het onderzoek heeft FitChef, de Benefit-app en de AH-planner niet zelf getest. Pascal sluit deze week een FitChef-proefabonnement af en controleert of FitChef echt geen mandje vult. Staat dat er wel in, dan vervalt boodschap 3 als onderscheid en wordt boodschap 2 (producten, weinig koken) de hoofdboodschap.

### 1.4 Waarom nu

- **Januari is de piek.** Goede voornemens: de meeste mensen beginnen in de eerste twee weken van januari met afvallen. Dat is het moment voor de Academie-lancering en de "word lid vóór de prijsstap"-actie. **[SCHATTING: algemeen bekend seizoenspatroon, geen bron in het onderzoek]**
- **Supermarkten gaan direct verkopen via content.** AH en Jumbo verkopen sinds oktober 2025 rechtstreeks via FIU en Zesty op 56 receptensites ([Distrifood](https://www.distrifood.nl/193323/ah-en-jumbo-gaan-rechtstreeks-verkopen-via-social-media)). De deur voor "lijst naar mandje" staat open; wie nu volume bouwt, onderhandelt straks.
- **De markt is opgevoed.** FitChef heeft coaches al geleerd dat een weekmenu onder eigen naam normaal is. Je hoeft het concept niet uit te leggen, alleen het verschil.
- **PT's groeien hard.** Ruim 8.400 fitnessbegeleiders bij de KVK, vier keer zoveel als in 2015, en het beroep is niet beschermd ([Medisch Ondernemen/ANP](https://www.medischondernemen.nl/artikel/aantal-personal-trainers-in-nederland-verviervoudigd-in-tien-jaar)). Ze zoeken onderscheid, en voeding is de vraag die ze het vaakst krijgen.
- **Sportscholen zoeken contact tussen bezoeken.** ABN AMRO noemt extra omzet uit bestaande leden en samenwerking met leefstijlcoaches als groeikansen ([ABN AMRO, dec 2026](https://www.abnamro.nl/nl/zakelijk/insights/sectoren-en-trends/stand-van-sectoren/leisure/nederlandse-fitness-lokale-kracht-internationale-groei.html)).

### 1.5 Bewijs dat je mag gebruiken (en hoe)

- "Een vast menu met boodschappenlijst is het bewezen deel van afvallen": in een gerandomiseerde studie bij 163 vrouwen met overgewicht bleek het succes van eten thuisbezorgen vooral te komen door de gestructureerde menu's en boodschappenlijsten ([Wing et al. 1996](https://pubmed.ncbi.nlm.nih.gov/8788323/)). Gebruik: "Onderzoek laat zien dat een vast menu met boodschappenlijst mensen helpt zich aan hun plan te houden." Niet: "Je valt sneller af."
- Mensen die maaltijden plannen eten gevarieerder en gezonder ([Ducrot et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5288891/)). Dit is samenhang, geen oorzaak; zeg "hangt samen met".
- Eigen Academie-cijfers zodra ze er zijn (§5.1). Dat wordt het sterkste bewijs.

### 1.6 Naam en merk (advies)

"Voedingsportaal" is beschrijvend en niet te beschermen als merk, en klinkt als een overheidsloket. Kies voor de B2B-lancering in maart een korte, ronde naam die over boodschappen of het weekmenu gaat, check hem in het merkenregister (BOIP) en op .nl-domein, en houd "Voedingsportaal" als interne werktitel. De Academie-editie mag gewoon "Weekmenu-tool" heten in Skool. In deze map staat `[Merknaam]` als plaatshouder.

---

## 2. Ideale klantprofielen (ICP)

Volgorde van aanpak: **A → B → (Academie-leden die zelf coach zijn) → D → C → E.** Diëtisten (C) staan bewust laat: kleine groep, lange beslisduur, MDR- en bronvragen.

### A. Online afvalcoach (eerste prioriteit)

| Onderdeel | Invulling |
|---|---|
| Wie | Zelfstandige coach, 10–60 betalende klanten, verkoopt online coaching van €40–300/maand ([Victor Mooren](https://www.victormooren.nl/coaching/online-fitness-coaching-kosten/)). Vaak een Skool- of WhatsApp-groep, Instagram als winkel. Geen diëtist. |
| Pijn | "Wat moet ik eten?" komt elke dag in de DM. Maakt nu zelf schema's in Canva of Excel, of stuurt een standaard-PDF die niemand volgt. Mag als niet-diëtist geen individueel dieet voorschrijven. Klanten haken af rond week 6–10. |
| Gewenste uitkomst | Klant volgt het plan zonder dat de coach het uitschrijft; minder vragen; meer resultaat; langer klant; iets nieuws om te verkopen. |
| Bezwaren en weerlegging | **"FitChef is gratis."** → "Klopt. Wil je klant koken, neem FitChef. Onze tool maakt menu's van producten die je klant al koopt, met een lijst in hele pakken. Test het met twee klanten naast elkaar." **"Mijn klanten tellen zelf al."** → "Tellen is achteraf. Dit is vooruit: ze weten morgen wat ze eten." **"Weer een app erbij."** → "Je klant krijgt een link, geen app. Jij hebt één overzicht." **"Wat als het niet klopt?"** → "Je stelt zelf het kcal-doel in, harde ondergrenzen zitten erin, en je ziet per dag de afwijking." **"Mag ik dit wel als niet-diëtist?"** → "De tool rekent binnen veilige grenzen voor gezonde volwassenen; jij schrijft geen dieet voor. Mensen met een medische reden verwijs je door, de tool helpt je daarmee." |
| Beslisser | De coach zelf. Beslist in één gesprek als de demo met een eigen klant werkt. |
| Budget | €19–59/maand vast, of €1–3 per actieve klant. Referentie: Trainerize/Everfit + voeding $55–190 ([Trainerize](https://www.trainerize.com/blog/personal-training-software-pricing-comparison/)). |
| Beste aanbod | Founding-pilot: 60 dagen €1, daarna Coach Pro met 30% korting voor altijd. Opgezet samen met één echte klant tijdens de demo. |

### B. Personal trainer of kleine PT-studio (1 locatie, 1–4 trainers)

| Onderdeel | Invulling |
|---|---|
| Wie | Eigenaar die zelf traint, 30–150 klanten, duo- en small-group-training, soms een voedingsupgrade. Virtuagym, Sportivity of losse app voor training. |
| Pijn | Klant traint 2× per week goed, eet de andere 166 uur slecht; resultaat blijft uit en klant stopt. Voedingsbegeleiding kost tijd die niet betaald wordt. |
| Gewenste uitkomst | Betaald voedingsproduct ernaast ("Voeding & boodschappen" voor €15–25/maand per klant); minder afhakers; verhaal voor Instagram. |
| Bezwaren en weerlegging | **"Ik heb Virtuagym al met voeding."** → "Dat is vooral een eetdagboek en simpele plannen ([review, door een concurrent](https://www.promealplan.com/en/blog/virtuagym-review-2026)). Wij maken het menu en de lijst; Virtuagym houdt de training." **"Mijn klanten willen niet betalen voor voeding."** → "Neem het op in je duurste abonnement en verhoog dat met €10. Eén extra klant per maand dekt de tool." **"Geen tijd om in te richten."** → "Inrichting doen we samen in 30 minuten. Daarna stuur je een link." |
| Beslisser | Eigenaar. |
| Budget | €29–99/maand. |
| Beste aanbod | Coach Pro (tot 50 klanten) of, bij meer dan 50 klanten, Studio; founding-voorwaarden zolang er plekken zijn; QR-kaart voor de balie. |

### C. Diëtistenpraktijk (later, vanaf juli 2027)

| Onderdeel | Invulling |
|---|---|
| Wie | Zelfstandige praktijk, 1–5 diëtisten. ~5.250 diëtisten in NL, ~2.800 NVD-leden ([PPN](https://www.paramedischplatform.nl/over-ppn/profielen-leden/nederlandse-vereniging-van-dietisten)). |
| Pijn | Basisverzekering dekt 3 uur per jaar ([Dietheek](https://dietheek.nl/tarieven-vergoedingen)). Een weekmenu uitwerken kost 30–60 minuten die niet te declareren is **[SCHATTING]**. Cliënt wil praktisch voorbeeld, diëtist wil regie houden. |
| Gewenste uitkomst | Sneller een praktisch weekmenu meegeven dat binnen hun grenzen blijft; cliënt komt beter voorbereid op het vervolgconsult. |
| Bezwaren en weerlegging | **"Waar komen de voedingswaarden vandaan?"** → "NEVO-online 2025 van het RIVM, met bronvermelding; eigen combinaties gelabeld als eigen berekening." **"Privacy?"** → "EU-hosting, verwerkersovereenkomst, DPIA, toestemming per cliënt." (Pas zeggen als het waar is.) **"Mijn cliënten hebben diabetes/nierziekte."** → "Daar is de tool niet voor. Hij is voor gezonde volwassenen en leefstijl. Voor medische voeding blijf jij de rekenmachine." **"Is dit een medisch hulpmiddel?"** → Laat dit vóór benadering toetsen door een MDR-specialist (`juridisch_data.md` §2). |
| Beslisser | Praktijkhouder. Beïnvloed door NVD, collega's, nascholing. |
| Budget | €15–35/maand bovenop EPD (€17–31/mnd voor kernsoftware). |
| Beste aanbod | Diëtist-pakket €24/maand, jaar €240; webinar via NVD of regionaal netwerk; AVG-dossier en bronvermelding als bijlage. |

**Waarschijnlijk werkt dit niet als eerste segment:** diëtisten kopen voorzichtig, vragen om bewijs en privacystukken die er nog niet zijn, en een deel van hun cliënten valt buiten "gezonde volwassenen". Begin pas als DPIA, verwerkersovereenkomst en NEVO-bevestiging rond zijn.

### D. Zelfstandige sportschool of franchisenemer (1–3 locaties)

| Onderdeel | Invulling |
|---|---|
| Wie | Club met 300–1.500 leden, €30–60/maand, eigen begeleiding als onderscheid tegenover budgetketens. Franchiseformules als fit20 (140+ studio's NL) alleen via het hoofdkantoor ([ABN AMRO](https://www.abnamro.nl/nl/zakelijk/insights/sectoren-en-trends/stand-van-sectoren/leisure/nederlandse-fitness-lokale-kracht-internationale-groei.html)). |
| Pijn | Opzeggers. Wereldwijd is 54% na een jaar nog lid ([HFA](https://www.healthandfitness.org/ihrsa-2022-reconnects-global-fitness-industry/)). Weinig contact tussen bezoeken. Concurrentie van Basic-Fit op prijs. |
| Gewenste uitkomst | Meer contactmomenten, een "voedingsupgrade" die geld oplevert, een januari-challenge die nieuwe leden binnenhaalt. |
| Bezwaren en weerlegging | **"Bewijs dat het retentie verhoogt?"** → Eerlijk: "Dat is niet bewezen voor voedingstools. Wel dat contact met leden opzeggen vermindert ([IHRSA via HCM](https://www.healthclubmanagement.co.uk/health-club-management-news/Fitness-retention-IHRSA/325741)). Daarom rekenen we op upsell-omzet, niet op retentie. Retentie meten we in de pilot." **"Leden gebruiken het toch niet."** → "Daarom starten we met een challenge van 8 weken met QR bij de balie en een doel van 10% deelname." **"Koppeling met ons systeem?"** → "Eerst niet nodig: leden melden zich met een QR-code aan. Een koppeling met Virtuagym/Sportivity staat op de planning." |
| Beslisser | Eigenaar of clubmanager; bij franchise het hoofdkantoor. |
| Budget | €149–249/maand per locatie **[SCHATTING]**, of doorbelast aan leden. |
| Beste aanbod | Studio-pilot: 1 locatie, 3 maanden €99/maand, met challenge-materiaal; daarna jaarcontract €149/maand. |

### E. Keten (pas vanaf 2028)

Basic-Fit (246 NL-clubs), SportCity (~125), TrainMore (60+). Kopen centraal, eisen koppelingen, security-audits en SLA's, en lange trajecten. **Niet benaderen vóór er 15+ studio-cases zijn en een Virtuagym/Sportivity-koppeling.** Uitzondering: een premium- of franchiseformule die zelf aanklopt. Prijs: maatwerk vanaf €750/maand plus €1.500–5.000 inrichting.

### F. Bonus: Academie-leden die zelf coach of PT zijn

Vraag in januari in de Academie: "Wie van jullie werkt zelf als coach, PT of in een sportschool?" Dat is de warmste leadlijst die er is: ze kennen het product van binnenuit.

---

## 3. Waardepropositie en ROI

### 3.1 Waardepropositie-canvas (gecombineerd, met segmentaccenten)

| Klantkant | | Productkant | |
|---|---|---|---|
| **Taken** | Klant laten afvallen of fitter worden; voedingsvragen beantwoorden; klanten vasthouden; iets nieuws verkopen | **Producten en diensten** | TDEE-calculator met veilige grenzen; favorieten kiezen; weekmenu op kcal en eiwit; ruilen met één tik; lijst per afdeling in hele pakken; PDF; (straks) mandje; coachoverzicht; eigen logo |
| **Pijnen** | Tijd kwijt aan schema's; klant volgt plan niet; "ik weet niet wat ik moet kopen"; recepten te ingewikkeld; boodschappenlijst klopt niet; juridische grens niet-diëtist | **Pijnverzachters** | Menu in 2 minuten zonder werk van de coach; producten die de klant al kent; lijst in hele pakken met restjes; ondergrenzen en doorverwijsvragen ingebouwd; disclaimer en rolverdeling geregeld |
| **Winsten** | Resultaat bij klanten; minder afhakers; extra omzet; professionele uitstraling; content voor social media | **Winstmakers** | Eigen naam op elk menu; deelbare PDF als reclame; challenge-materiaal; inzicht wie actief is; (straks) supermarktvergoeding |

Accent per segment: **coach** = tijd en eigen merk; **PT-studio** = upsell-omzet; **diëtist** = tijd en regie; **sportschool** = contactmoment en challenge; **Academie-lid** = "ik hoef niet na te denken".

### 3.2 ROI-rekenvoorbeelden

Alle getallen zijn **[SCHATTING]**, tenzij er een bron bij staat. Laat ze in het gesprek met de klant zijn eigen getallen invullen; dat overtuigt meer dan onze aannames.

**A. Online coach, 25 klanten à €99/maand, Coach Pro €59**

| Post | Aanname | Waarde per maand |
|---|---|---|
| Tijdwinst | 15 min per klant per maand minder voedingsvragen en schema's × 25 klanten = 6,25 uur × €50 | €312 |
| Behoud | 1 klant per kwartaal blijft 2 maanden langer (€198 / 3) | €66 |
| Upsell | 5 klanten nemen "voedingsupgrade" à €15 | €75 |
| **Totaal** | | **€453 tegen €59 kosten** |

Eerlijk: tijdwinst is alleen geld als de coach die tijd gebruikt voor meer klanten of rust. Het behoudeffect is niet gemeten. Break-even: de tool verdient zich terug als **één klant één maand langer blijft** (€99 > €59).

**B. PT-studio, 80 klanten, Studio €179 (of €99 tijdens de pilot)**

Voedingsupgrade €19/maand, 15% neemt het = 12 × €19 = **€228/maand** extra omzet. Break-even bij 10 deelnemers op Studio (€179 / €19), bij 6 tijdens de pilot. Kleinere studio's tot 50 klanten nemen Coach Pro: break-even bij 4 deelnemers. Dit is het sterkste argument, want het hangt niet af van onbewezen retentie.

**C. Diëtistenpraktijk, Diëtist €24/maand**

Vier weekmenu's per maand niet met de hand uitwerken: 4 × 45 min × €85 = **€255 aan tijd**. Kanttekening: die tijd is vaak niet declarabel, dus de winst is ruimte in de agenda, niet direct omzet. Zeg dat erbij.

**D. Sportschool, 800 leden à €35/maand, Studio €179/maand (€2.148/jaar)**

| Scenario | Behouden leden per jaar | Waarde per jaar |
|---|---|---|
| Break-even | 5,1 leden (0,6% van 800) | €2.148 |
| Voorzichtig | 1% = 8 leden × €420 | €3.360 |
| Rapport-voorbeeld | 2% = 16 leden × €420 | €6.720 ([rapport](../reports/Voedingsportaal%20markt%20en%20lancering.md)) |
| Plus upsell | 5% van leden × €9 × 12 mnd = 40 × €108 | €4.320 |

Eerlijk: er is geen onderzoek dat aantoont dat een voedingstool het ledenbehoud van een sportschool verhoogt (`doelgroepen_markt.md` §1 Gaps). Verkoop daarom de upsell en de januari-challenge, en meet retentie in de pilot (deelnemers tegenover niet-deelnemers, met de kanttekening dat deelnemers al gemotiveerder zijn).

**E. Eigen Academie (het grootste bedrag)**

Ledental is onbekend in het onderzoek; vul `N` in.

| Hefboom | Formule | Bij N = 200 |
|---|---|---|
| Prijsstap voor iedereen (€47 → €68) | N × €21 | €4.200/maand |
| Prijsstap alleen nieuwe leden | nieuwe leden per maand × €21, oplopend | ~€420/maand erbij per 20 nieuwe leden |
| 1 procentpunt minder opzeggers per maand | ~N × 1% × €68 per maand, cumulatief | ~€1.600/maand na 12 maanden |

Zie §4.5 voor de keuze hoe de prijsstap landt.

---

## 4. Prijsstrategie

### 4.1 Principes

1. **Geen freemium voor professionals.** Gratis naar betaald converteert ~2,6%; een proef met betaalgegevens ~49% ([Flint/First Page Sage](https://www.flint.com/articles/b2b-saas-free-trial-conversion-rate-statistics)).
2. **Concurreer niet op prijs met FitChef** (die is €0 voor de coach). Concurreer op uitkomst en eenvoud; bied pas een omzetdelingsroute als het betaalsysteem voor eindklanten er is.
3. **Prijs per actieve klant-staffel**, omdat coaches zo verdienen.
4. **Jaarbetaling = 2 maanden gratis**; voor studio's standaard een jaarcontract.
5. **SEPA-incasso via Mollie** (€0,35 per incasso, geen vaste kosten) ([Mollie](https://www.mollie.com/nl/pricing)).

### 4.2 Pakketten (lanceringsvoorstel)

| Pakket | Prijs/maand | Jaar (2 mnd gratis) | Wat zit erin | Voor |
|---|---|---|---|---|
| **Coach Start** | €29 | €290 | Tot 15 actieve klanten, menu + lijst + PDF, coachoverzicht | Startende coach/PT |
| **Coach Pro** | €59 | €590 | Tot 50 klanten, eigen logo en kleuren, sjablonen, daarna €0,99 per extra klant | Gevestigde coach, kleine studio |
| **Diëtist** (vanaf juli 2027) | €24 | €240 | Tot 40 cliënten, grenzen zelf instellen, NEVO-bronvermelding | Praktijk |
| **Studio** | €179 per locatie | €149/mnd bij jaarcontract | Tot 300 actieve leden, QR-aanmelding, challenge-pakket, dashboard | Sportschool, boutique |
| **Keten / white-label** | vanaf €750 | maatwerk | Eigen domein, koppeling, SLA; €1.500–5.000 inrichting | Pas vanaf 2028 |

**Later, als optie (fase 2): "Coachlink".** Gratis voor de coach; de klant betaalt zelf €7,95/maand via de link van de coach en de coach krijgt 40% zolang de klant blijft. Dit is het FitChef-model. Pas aanbieden als (a) consumentenbetaling en uitbetaling aan coaches werken en (b) de eerste 10 betalende coaches er zijn, anders kannibaliseer je je eigen betaalde pakketten.

### 4.3 Proef en founding-partnerdeal

- **Standaardproef:** 14 dagen, SEPA-machtiging vooraf, herinnering 3 dagen voor de eerste incasso (FitChef doet een week vooraf; doe minimaal hetzelfde).
- **Gratis demo-account** met één testklant als leadmagneet (geen tijdslimiet, wel één klant).
- **Founding Partner (maximaal 10 coaches en 3 studio's, maart–juni 2027):**
  - 60 dagen voor €1;
  - daarna 30% korting voor altijd (Coach Pro €41, Studio €125), zolang ze klant blijven;
  - in ruil voor: wekelijks 15 minuten feedback, minstens 5 actieve klanten, een testimonial en het recht de case (geanonimiseerd of met toestemming) te gebruiken;
  - naam op de "Founding Partners"-pagina, als ze dat willen.
  - Waarom schaarste werkt: echte grens (je kunt maximaal ~10 pilots persoonlijk begeleiden).

### 4.4 Wat je nooit doet

- Korting zonder tegenprestatie.
- Een "lifetime deal" voor een eenmalig bedrag (kost je de terugkerende omzet en trekt de verkeerde klanten).
- Een sportschool per lid laten betalen vóór je weet hoeveel leden het echt gebruiken.

### 4.5 De Academie-prijsstap (maart 2027): drie opties

| Optie | Wat | Extra omzet (N = 200, 20 nieuwe leden/maand) **[SCHATTING]** | Risico |
|---|---|---|---|
| **A. Iedereen naar €68** per 1 maart, 30+ dagen vooraf aangekondigd | Bestaande leden betalen ook meer | Tot ~€4.200/maand direct, minus opzeggers | Golf opzeggers juist in maand 4–12; slecht gevoel in de community |
| **B. Bestaande leden houden €47 ("founderprijs"), nieuwe leden €68** | Prijsstap als reden om nú lid te worden | ~€420/maand erbij per maand nieuwe instroom; na 12 mnd ~€5.000/maand als de instroom blijft | Minder directe opbrengst; wel minder opzeggers en een sterke januari-actie |
| **C. Bestaande leden naar €57 per 1 juni, nieuwe €68** | Tussenweg | ~€2.000/maand vanaf juni | Ingewikkeld uit te leggen |

**Advies: optie B, en gebruik hem als motor voor januari en februari.** "Word lid vóór 1 maart en houd €47 zolang je lid blijft" is de sterkste wervingszin die je in het hele jaar hebt, en valt samen met de afvalpiek van januari. Bestaande leden krijgen het als beloning ("jij was er vanaf het begin"), wat juist opzeggen tegengaat: wie opzegt, verliest de €47. Controleer in de Skool-instellingen hoe een prijswijziging voor bestaande leden werkt vóór je dit aankondigt; dat is in dit onderzoek niet geverifieerd. Kies je toch A, kondig het dan minstens 30 dagen vooraf aan, laat de nieuwe waarde (weekmenu-tool, behoudfase) eerst zien en bied een jaarplan op de oude prijs als uitweg.

---

## 5. Go-to-market in fasen

### 5.1 Fase 0: Academie als proeftuin (24 december 2026 – 28 februari 2027)

**Doel:** bewijzen dat leden het weekmenu gebruiken en blijven, en de prijsstap dragen.

| Onderdeel | Invulling |
|---|---|
| Kanalen | Skool (Classroom, community-posts, live calls), e-mail aan leden, eigen Instagram/Facebook, bestaande leden als ambassadeurs |
| Wekelijkse acties | Maandag: challenge-opdracht ("maak je menu", "deel je lijst"). Woensdag: korte video "zo ruil je". Vrijdag: één ledenverhaal uitlichten. Elke 2 weken live Q&A "weekmenu". |
| Meten | (1) % leden dat binnen 7 dagen een menu maakt; (2) % dat in week 4 nog een menu maakt; (3) opzeggers bij gebruikers vs. niet-gebruikers; (4) 3 cases met toestemming. Omdat de Academie-editie in de browser opslaat, meet je dit met een anonieme, cookieloze teller (Plausible) op "menu gemaakt" en met een korte poll in Skool. Nooit gezondheidsgegevens in de meting. |
| Doorgaan | ≥40% maakt een menu in week 1 **en** ≥25% gebruikt het in week 4 **en** minstens 3 bruikbare verhalen |
| Stoppen / bijsturen | <20% in week 1: eerst drempel verlagen (onboarding, uitleg in video) vóór er één euro naar B2B gaat. <10% in week 4: product lost geen pijn op; interview 10 leden voordat je verder bouwt. |

**Kritisch:** de meting "minder opzeggers bij gebruikers" is in twee maanden niet hard te maken (te weinig opzeggers, en gemotiveerde leden gebruiken eerder tools). Gebruik het als signaal, niet als bewijs in een pitch.

### 5.2 Fase 1: tien founding-coaches (maart – juni 2027)

**Voorwaarde:** login, coachoverzicht en Mollie-incasso werken (Pjotter), anders blijft het een demo-pilot op losse links.

| Onderdeel | Invulling |
|---|---|
| Kanalen | Academie-leden die coach zijn (§2F), eigen netwerk, Instagram- en LinkedIn-DM's (10 per dag, persoonlijk), Skool-communities van coaches, PT-opleiders |
| Wekelijkse acties | 50 persoonlijke berichten; 5 demo's; 1 LinkedIn-post van Pascal ("wat ik leer van het bouwen"); 1 korte video; vrijdag: 15 min feedback per pilotcoach |
| KPI's | 20–25 gesprekken/maand; 30% van demo's naar pilot; ≥5 actieve klanten per coach binnen 14 dagen |
| Doorgaan | ≥6 van 10 coaches betaalt na 60 dagen; ≥60% van hun klanten maakt in week 2 nog een menu |
| Stoppen / bijsturen | ≤3 van 10 betaalt: interview elke coach die afhaakte. Ligt het aan prijs → test Coachlink eerder. Aan functies → bouw die eerst. Aan "FitChef doet dit ook" → verschuif positionering volledig naar "weinig koken, eigen producten". |

### 5.3 Fase 2: studio's en diëtisten (juli 2027 – februari 2028)

| Onderdeel | Invulling |
|---|---|
| Kanalen | Lokale studio's (bezoek, bellen), coaches uit fase 1 die doorverwijzen, NVD-nieuwsbrief/webinar (na DPIA en MDR-check), SEO, eigen gratis caloriecalculator |
| Wekelijkse acties | 3 studio-bezoeken; 1 webinar per maand; 1 blog per week op zoekwoorden als "weekmenu afvallen boodschappenlijst"; september: challenge-pakket "8 weken fit na de zomer" |
| KPI's | 10–12 studio's, 15 praktijken; ≥10% van studioleden doet mee aan challenge; coach-churn <5%/maand |
| Doorgaan | Studio-deelname ≥10% en ≥70% van studio-pilots tekent jaarcontract |
| Stoppen | Deelname <5% bij 3 studio's op rij: stop met studio's, focus op coaches en Academie |

### 5.4 Fase 3: kanalen en schaal (vanaf maart 2028)

Softwarepartners (Virtuagym, Sportivity, Clubplanner, PerfectGym), beurs met cases, referral-programma, België (Collect&Go). Doorgaan als CAC binnen 6 maanden terug is en coach-churn <4%/maand.

### 5.5 Partnerstrategie

| Partner | Wat we willen | Wanneer | Eerste stap | Wat we bieden | Kans en risico |
|---|---|---|---|---|---|
| **FIU / Zesty** | Weeklijst-koppeling naar AH- en Jumbo-mandje | Gesprek nu, deal als er volume is | Mail via foodinfluencersunited.com (pitch in PITCHES.md) | Nieuw type verkeer: complete weekmanden van gemotiveerde huishoudens | **Hoogste waarde.** Risico: FIU kan zelf weekmenu's gaan doen via Zesty; leg vast wie de klant "bezit" |
| **Picnic** | (1) Bevestiging dat ons mandje telt als "bestelling met recept"; (2) deeplink voor een hele lijst; (3) later een echte partner-API | Awin nu, BD-gesprek bij ~500 wekelijkse lijsten **[SCHATTING drempel]** | Aanmelden Awin programma 102995, vraag aan programmamanager | Weekmanden boven het minimum, gezinnen die plannen, terugkerende bestellingen | Snelste start, laag bedrag; **geen onofficiële API in het verkochte product** |
| **AH (Partnerize)** | Affiliatelinks, later mandje via FIU | Nu aanmelden | Aanvraag op join.partnerize.com/albertheijn | Verkeer naar ah.nl | Tarief onbekend tot goedkeuring |
| **PLUS (Awin)** | Extra doorklik-optie | Optioneel | Aanmelden programma 12479 | — | 7 dagen cookie, laag rendement |
| **Virtuagym / Sportivity / Clubplanner** | "Werkt samen met"-koppeling, later marketplace | 2028, met cases | Partnerpagina/supportcontact; Perkville bewijst dat derden kunnen aansluiten ([Virtuagym](https://support.virtuagym.com/s/article/How-to-set-up-the-integration-with-Perkville)) | Voedingsmodule die zij niet hebben; omzetdeling 20–30% **[SCHATTING]** | Virtuagym heeft al een FitChef-koppeling; zij zijn dus open voor voeding, maar we zijn de tweede |
| **NVD** | Webinar, nieuwsbriefvermelding, eventueel accreditatie | Na DPIA, MDR-check, NEVO-bevestiging (zomer 2027) | Contact via nvdietist.nl met AVG-dossier | Tijdwinst voor leden, NEVO-transparantie | Kritisch publiek; één fout (claim, privacy) en het kanaal is dicht |
| **NL Actief** | Zichtbaarheid bij clubeigenaren | 2028 | Bijeenkomsten bezoeken; pas exposeren met cases | Retentie- en upsellverhaal | Duur als je te vroeg exposeert |
| **PT-opleiders** | Tool in de opleiding, studenten als toekomstige klanten | Najaar 2027 | Gratis accounts voor docenten, 20% commissie 12 maanden | Praktijkvoorbeeld voor de module voeding | Studenten betalen nog niet; zie het als zaaien |

### 5.6 Content- en communitymarketing

**Pijlers (elke week één van elk):**

1. **Simpel eten** — "Wat ik bij de Appie pak voor een week van 1.800 kcal" (producten, geen recepten). Werkt omdat het ons verschil laat zien.
2. **Achter de schermen** — Pascal bouwt in het openbaar: wat leden vragen, wat we veranderen. LinkedIn voor coaches, Instagram voor leden.
3. **Ledenverhalen** — met toestemming, zonder kilo-headlines (zie §8).
4. **Voor coaches** — "Zo beantwoord je 'wat moet ik eten?' zonder dieet voor te schrijven". Leadmagneet: gratis PDF "De grens tussen coach en diëtist" plus demo-account.

**Formats die werken in deze markt:** schermopname "menu in 2 minuten" (30–45 sec), boodschappen-unboxing van een weekmand, carrousel "één product, drie maaltijden", live Q&A in Skool.

**Eigen gratis tools als lokkertje:** de TDEE-calculator los op de site (met veilige grenzen en zonder dat gegevens worden opgeslagen) → e-mail voor een voorbeeldmenu.

**Wat waarschijnlijk niet werkt:** betaalde advertenties vóór de activatiecijfers bekend zijn; generieke "gezond eten"-tips (verdrinken in de massa); TikTok-trends zonder product in beeld.

### 5.7 Referral-lus via het gedeelde menu en de PDF

1. Elke PDF en elke gedeelde menulink krijgt onderaan: **"Gemaakt met [Merknaam] · via [Coach X] · Maak je eigen weekmenu: [korte link + QR]".** Bij de Academie-editie: "Gemaakt in de Academie Overgewicht".
2. **Deelversie zonder persoonlijke cijfers.** Standaard verbergt de gedeelde versie het kcal-doel, gewicht en streefgewicht (privacy en eetstoornisrisico). Wie wil, zet ze aan.
3. **Leden-naar-lid:** "Deel je weekmenu met een vriendin; als zij lid wordt, krijg jij een maand voor de helft." Via Skool-affiliate (Pro) of handmatig. **[controleren: Skool-affiliatevoorwaarden]**
4. **Klant-naar-coach:** de landingspagina achter de QR toont onderaan "Ben jij coach of PT? Bied dit onder je eigen naam aan."
5. **Coach-naar-coach:** één maand gratis per aangebrachte betalende coach, voor allebei.
6. Meet: aantal bezoekers via PDF-links per maand, en hoeveel daarvan iets doen.

---

## 6. Salesproces

### 6.1 Leadlijst opbouwen (eerste 200 leads)

| Bron | Hoe | Doel aantal |
|---|---|---|
| Academie-leden die coach/PT zijn | Poll in Skool | 5–15 |
| Eigen netwerk (Pascal, Pjotter, Stefan) | Lijst met namen, vraag om intro | 20–30 |
| Instagram | Zoek "afvalcoach", "online coach vrouwen", "personal trainer [stad]"; selecteer 1k–20k volgers, Nederlandstalig, post over voeding | 80 |
| Skool Discover | NL-communities over afvallen, fitness, mindset | 20 |
| LinkedIn | "Personal trainer eigenaar", "studio-eigenaar", regio | 40 |
| Google Maps | "personal training studio [stad]", 10 grootste steden | 40 (voor fase 2) |

**Velden in de lijst (Google Sheet of Notion):** naam, bedrijf, kanaal, segment (A–E), aantal klanten (schatting), huidige tool, aanleiding (post, bericht), status (nieuw → benaderd → gesprek → demo → pilot → betaald → afgevallen), volgende actie + datum.

**Kwalificatie (BANT-light):** heeft betalende klanten (≥10)? geeft voedingsadvies? beslist zelf? klaagt over tijd of afhakers? Twee van vier is genoeg voor een gesprek.

**Juridisch bij koude e-mail:** in Nederland geldt voor ongevraagde commerciële e-mail opt-in (Telecommunicatiewet art. 11.7). Stuur dus geen bulk-mailings naar gekochte of gescrapete lijsten. Een persoonlijk, individueel bericht via LinkedIn of Instagram, of een telefoontje, is de veilige en ook de effectievere route. Laat dit voor e-mail aan zakelijke adressen even checken.

### 6.2 Outreach-sequenties

Alle berichten kort, persoonlijk (één zin over hun eigen content), één vraag per bericht, geen link in het eerste bericht.

**Sequentie 1: online coach / PT via Instagram-DM**

1. **Dag 0.** "Hoi [naam], je post over [onderwerp] was raak, vooral [detail]. Ik ben benieuwd: hoeveel tijd ben jij per week kwijt aan klanten die vragen wat ze moeten eten?"
2. **Dag 3 (als geen reactie).** "Ik vraag het omdat ik in mijn eigen afvalacademie hetzelfde zag: iedereen weet z'n calorieën, maar niemand weet wat er in het mandje moet. We hebben daar een tool voor gebouwd. Mag ik je een filmpje van 60 seconden sturen?"
3. **Dag 7.** [filmpje of screenshot] "Dit is een weekmenu van 1.700 kcal uit producten die de klant zelf koos, met de lijst per afdeling. Ik zoek 10 coaches die het 60 dagen voor €1 willen testen met een paar klanten. Zou dat iets voor jou zijn?"
4. **Dag 14 (laatste).** "Ik laat je verder met rust. Mocht voeding ooit een tijdvreter worden: de plek staat open tot [datum]. Succes met [iets uit hun content]!"

**Sequentie 2: LinkedIn (studio-eigenaar of coach met bedrijf)**

1. **Connectieverzoek:** "Hoi [naam], ik volg wat je met [studio] doet in [stad]. Ik werk aan voeding voor sportscholen en PT's en wil graag connecten."
2. **Na acceptatie (dag 1):** "Dank! Korte vraag uit nieuwsgierigheid: bieden jullie leden iets voor voeding tussen de trainingen, of laat je dat bij henzelf?"
3. **Dag 5:** "Wat ik vaak hoor: leden trainen goed, maar eten de rest van de week anders. Wij maken voor ze een weekmenu op hun doel, van producten die ze al kopen, onder de naam van de studio. Een studio-pilot kost 3 maanden €99. Zin in 15 minuten om te kijken of het past?"
4. **Dag 12:** "Laatste bericht hierover. Voor januari/september hebben we een kant-en-klare 8-weken-challenge met QR-kaart voor de balie. Zal ik de one-pager sturen?"

**Sequentie 3: e-mail (alleen na contact, of bij gepubliceerd zakelijk adres met persoonlijk bericht)**

1. **Onderwerp: "Wat eten jouw leden op zondag?"** — 4 zinnen: aanleiding, pijn, wat we doen, vraag om 15 minuten. Afmeldzin onderaan.
2. **Dag 4, onderwerp: "Rekensom voor [studio]"** — de upsell-som uit §3.2B met hun eigen ledental geschat.
3. **Dag 10, onderwerp: "One-pager + challenge"** — one-pager als bijlage, één vraag.
4. **Dag 18, onderwerp: "Zal ik het dossier sluiten?"** — kort, vriendelijk, laat de deur open.

**Sequentie 4: diëtist (vanaf zomer 2027, e-mail of LinkedIn)**

1. "Hoi [naam], ik zag dat je [specialisatie] doet. Hoe lang ben je gemiddeld bezig met een uitgewerkt weekmenu voor een cliënt?"
2. "We hebben een tool die op basis van NEVO een weekmenu maakt binnen grenzen die jij instelt, met boodschappenlijst. Bedoeld voor gezonde volwassenen en leefstijl, niet voor medische diëten. Wil je het AVG-dossier en een voorbeeld zien?"
3. "Op [datum] geven we een webinar van 30 minuten voor diëtisten: hoe het rekent, waar het ophoudt. Zal ik je uitnodigen?"

**Reactieverwachting [SCHATTING]:** gepersonaliseerde DM's 15–30% reactie, waarvan een derde een gesprek wordt. Bij 50 berichten per week ≈ 3–5 gesprekken.

### 6.3 Discovery-vragen (kies er 5–6)

1. Hoeveel klanten begeleid je nu, en wat betalen ze?
2. Hoe pak je voeding nu aan? Laat eens zien wat een klant van je krijgt.
3. Hoeveel tijd per week gaat naar voedingsvragen en schema's?
4. In welke week haken klanten meestal af, en waarom denk je?
5. Welke apps gebruik je nu, en wat kosten ze samen?
6. Heb je FitChef of iets vergelijkbaars geprobeerd? Wat vond je ervan?
7. Als je klant morgen een kloppend weekmenu had van wat hij al lekker vindt, wat zou er dan veranderen?
8. Wie beslist er nog meer mee?
9. Wat moet er gebeuren om dit over 60 dagen een succes te noemen?

### 6.4 Demo-script (15 minuten)

| Tijd | Wat | Wat je zegt of doet |
|---|---|---|
| 0:00–1:30 | Opening | "Dank voor je tijd. Plan: ik stel een paar vragen, laat 6 minuten zien met een van jouw klanten als voorbeeld, en dan kijken we samen of het past. Goed?" |
| 1:30–4:30 | Discovery | 3–4 vragen uit §6.3. Schrijf hun woorden op; die gebruik je bij het afsluiten. |
| 4:30–5:00 | Brug | "Je zei [pijn in hun woorden]. Laat me zien hoe dat hier gaat." |
| 5:00–11:00 | Demo, live met een echte klant (anoniem) | (1) Doel: "Hoeveel kcal heeft [klant]?" — invullen of TDEE-calculator, wijs op de ondergrenzen. (2) Favorieten: laat de coach 6–8 producten aantikken die de klant echt eet. (3) Weekmenu: "Kijk, dit eet hij maandag. Vindt hij kwark niks?" — ruil met één tik, wijs op de dagtelling. (4) Lijst: "Per afdeling, in hele pakken, restje gaat mee naar volgende week." (5) PDF met logo. (6) Mandje: **"Dit is nog een demo. We praten met Picnic en de partij achter de AH- en Jumbo-knoppen. Tot dat live is, krijgt je klant de lijst en een doorklik."** |
| 11:00–12:30 | Waarde | "Als 1 klant 1 maand langer blijft, heb je de tool terugverdiend. Hoeveel klanten denk je hierop te zetten?" Reken hun eigen ROI hardop. |
| 12:30–14:00 | Aanbod | Founding Partner: 60 dagen €1, daarna 30% korting voor altijd, voor maximaal 10 coaches. Tegenprestatie noemen. |
| 14:00–15:00 | Afsluiten | "Zullen we nu meteen je eerste klant aanmaken, dan heb je vanavond iets om te sturen?" Of bij twijfel: "Wat moet je nog weten om ja of nee te zeggen?" Plan altijd een vervolgafspraak met datum. |

**Regels:** nooit langer dan 15 minuten zonder hun toestemming; laat de coach zelf klikken; geen functies laten zien waar niet naar gevraagd is; noem het mandje altijd eerlijk.

### 6.5 Afsluiten

- **Directe vraag:** "Zullen we het doen?" en dan stil zijn.
- **Keuzevraag:** "Wil je starten met 3 klanten of meteen met 10?"
- **Bij twijfel over prijs:** wijs op de €1-pilot; verlaag de prijs niet.
- **Bij "ik denk erover na":** "Prima. Wat is het ene ding dat je tegenhoudt?" Plan een check-in over 3 dagen.
- **Bij nee:** vraag waarom en noteer het. Na 10 nee's heb je je productroadmap.

### 6.6 Onboarding (eerste 30 dagen)

| Dag | Actie | Doel |
|---|---|---|
| 0 | Kick-off van 30 min: account, logo, sjabloon, eerste klant samen aanmaken | Eerste menu binnen 24 uur (activatiedoel ≥70%) |
| 1 | Welkomstmail met 3 korte video's en een tekst die de coach naar klanten kan sturen | Coach heeft materiaal |
| 3 | Check: hoeveel klanten zijn uitgenodigd? | ≥3 |
| 7 | Feedbackcall van 15 min | ≥5 actieve klanten |
| 14 | Klanten-check: wie maakte een tweede menu? | ≥60% |
| 30 | Evaluatie: wat werkt, wat mist, case vastleggen | Testimonial of reden van twijfel |
| 45 | Aanbod jaarbetaling (2 maanden gratis, founding-korting blijft) | Jaarcontract |

**Gevarensignaal:** coach met <3 actieve klanten op dag 14 → persoonlijk bellen, niet mailen.

### 6.7 Verlengen en uitbreiden

- Maandelijks een korte rapportage per coach: aantal menu's, actieve klanten, meest geruilde producten. Dat is de verlengingsreden.
- Elk kwartaal een check-in van 20 minuten bij studio's (QBR): deelname, challenge-resultaat, volgende challenge plannen.
- Upgrade-moment: zodra een coach op 80% van zijn klantlimiet zit, automatisch bericht met upgradeaanbod.
- Opzeggen = eerst pauzeren aanbieden (tot 3 maanden, zoals FitChef), dan exitvraag.

---

## 7. Marketingkalender: 90 dagen (24 december 2026 – 28 maart 2027)

Twee sporen: **Academie (B2C)** en **B2B-voorbereiding**. Het B2B-spoor verkoopt pas vanaf maart echt; daarvoor bouwt het de lijst en het bewijs.

| Week | Data | Academie (Skool) | B2B-voorbereiding | Meetpunt |
|---|---|---|---|---|
| 0 | do 24 dec | **Zachte lancering:** "Kerstcadeau: jouw weekmenu-tool" (Skool-post, zie PITCHES.md §9); les 07 live in Classroom | — | Aantal klikken op de link |
| 1 | 28 dec – 3 jan | Post "Zo maak je je eerste menu" (video); oproep: deel je kerstrestjes-dag in de tool; aankondiging challenge vanaf 4 januari | FitChef-proefabonnement, Benefit-app en AH-planner testen; Awin (Picnic) en Partnerize (AH) aanmelden | % leden met menu |
| 2 | 4 – 10 jan | **Start 4-weken-challenge "Nieuw jaar, vol mandje"**: wk 1 = menu maken; live kick-off; **aankondiging: "Word lid vóór 1 maart, houd €47"** (bij optie B) | FIU mailen; nevo@rivm.nl mailen; vraag aan Awin-programmamanager | Week-1-activatie (doel ≥40%) |
| 3 | 11 – 17 jan | Challenge wk 2: "ruil 3 dingen die je niet lekker vindt"; ledenverhaal 1 | Poll: welke leden zijn coach/PT? Leadlijst opzetten (doel 50) | Aantal ruilacties (poll) |
| 4 | 18 – 24 jan | Challenge wk 3: "foto van je boodschappen"; live Q&A | 10 interviews met coaches (geen verkoop, alleen pijn uitvragen) | Interviewnotities |
| 5 | 25 – 31 jan | Challenge wk 4: "plan volgende week in 2 minuten"; afsluiting met badges; enquête onder leden (3 vragen) | Positionering aanscherpen na FitChef-test en interviews | Week-4-gebruik (doel ≥25%) |
| 6 | 1 – 7 feb | **Formele aankondiging prijsstap** (30 dagen vooraf); nieuwe waarde tonen: weekmenu-tool + behoudfase | Merknaam kiezen en checken; landingspagina (wachtlijst "Founding Partner") | Wachtlijst-aanmeldingen |
| 7 | 8 – 14 feb | Externe campagne: 3 ledenverhalen op Instagram/Facebook ("lid worden vóór 1 maart") | 10 DM's per dag aan coaches (alleen wachtlijst, nog geen verkoop); LinkedIn-post Pascal | Nieuwe leden per week |
| 8 | 15 – 21 feb | Live "Zo werkt de behoudfase"; e-mail aan proefleden en afhakers van 2026: "laatste kans €47" | 5 demo's met wachtlijst-coaches op de demo | Demo → interesse |
| 9 | 22 – 28 feb | **Laatste week €47**: aftelposts (eerlijk: echte deadline, niet verlengen) | Pilotcontract, verwerkersovereenkomst-concept (jurist) klaar | Aanmeldingen laatste week |
| 10 | 1 – 7 mrt | **Jubileum: 1 jaar Academie.** Nieuwe prijs €68 voor nieuwe leden; feestelijke live; jaaroverzicht | **Start Founding Partner-werving** (als login + dashboard werken); 50 berichten/week | Opzeggingen bestaande leden |
| 11 | 8 – 14 mrt | Behoudfase-content (maand 4-leden extra aandacht) | 5 demo's; eerste 3 pilots starten | Pilots gestart |
| 12 | 15 – 21 mrt | Ledenverhaal + "deel je menu met een vriendin"-actie | 5 demo's; pilot 4–6 | Referral-klikken |
| 13 | 22 – 28 mrt | Kwartaalevaluatie met leden (enquête) | Evaluatie fase 0, go/no-go fase 1 (§5.1); doel: 6–10 pilots lopen | Go/no-go-besluit |

**Kritisch over de kalender:**
- **24 december is een slechte dag voor een grote lancering** (kerst, mensen zijn weg). Zie het als zachte lancering; de echte push is 4 januari.
- **Week 10 (start Founding Partners) hangt af van Pjotter.** Zonder login en coachoverzicht verkoop je een demo; zet in dat geval week 10–13 om naar "demo-pilots" met maximaal 5 coaches, zonder betaling.
- **De prijsstap-communicatie moet kloppen met wat Skool technisch doet.** Eerst checken.

---

## 8. Juridische do's en don'ts in marketingtaal

Bronnen: `research_notes/.../juridisch_data.md`, Reclame Code, Claimsverordening 1924/2006, Wet BIG art. 34, Omnibusrichtlijn. **Laat de definitieve teksten (disclaimer, voorwaarden) door een jurist afronden.**

### 8.1 Zo wel / zo niet

| Onderwerp | Zo niet | Zo wel |
|---|---|---|
| Afvallen | "Val 10 kilo af in 8 weken" / "Gegarandeerd resultaat" | "Een menu dat past bij jouw doel" / "Helpt je om je plan vol te houden" |
| Ziekte | "Geschikt bij diabetes", "behandelt obesitas", "voor GLP-1-gebruikers" | "Voor gezonde volwassenen" / "Heb je een medische aandoening? Overleg eerst met je arts of diëtist" |
| Titel | "Diëtist", "door diëtisten ontwikkeld" (tenzij aantoonbaar), "voedingsdeskundige" voor coaches | "Voedingscoach", "leefstijlcoach", "coach" |
| Gezondheidsclaims | "Goed voor je weerstand", "verbrandt vet", "detox" | Gewoon getallen: "24 g eiwit", "540 kcal" |
| Voedingsclaims | "Eiwitrijk" bij alles | Alleen als het aan de wettelijke drempel voldoet; anders het getal noemen |
| Allergieën | "Allergeenvrij", "100% glutenvrij" | "Zonder [allergeen]-ingrediënten. Controleer altijd het etiket." |
| Mandje | "Bestel in één klik bij Picnic" (zolang dat niet live is) | "Je boodschappenlijst staat klaar. Bestellen bij je eigen supermarkt." / later: "Bestel in één keer bij [winkel]" |
| Supermarkten | Logo's van AH/Picnic/Jumbo gebruiken, "officieel partner" | Tekstnaam, en "geen officiële samenwerking" zolang die er niet is |
| Testimonials | Voor-en-na-foto's met "-15 kg in 6 weken" als kop; verzonnen of geknipte quotes | Echte verhalen, met schriftelijke toestemming, "resultaten verschillen per persoon", nadruk op gewoontes en gemak |
| Calorieën | "Eet maar 1.000 kcal" / ranglijsten op gewicht / "nog maar 120 kcal over" in rood | Ondergrenzen in de tool; optie om kcal te verbergen; neutrale taal |
| Schaarste | "Nog maar 2 plekken!" als het niet waar is | Echte deadline (1 maart), echte grens (10 Founding Partners) |

### 8.2 Affiliate- en reclamemeldingen

- Bij elke bestelknop: **"Als je via deze link bestelt, krijgen wij mogelijk een kleine vergoeding. Jij betaalt niets extra."**
- Bepaalt commissie de volgorde van supermarkten? Meld dat (Omnibus: betaalde rangschikking).
- Coaches die hun link met affiliatecode delen, markeren hun posts als reclame (#adv of "affiliatelink"), volgens de ACM-influencerrichtlijnen en de Reclamecode Social Media ([ACM](https://www.acm.nl/nl/publicaties/richtlijnen-voor-influencers)). Zet dat in de partnervoorwaarden.
- Gesponsorde producten in een menu: nooit zonder label, en uit te zetten per coach.

### 8.3 Privacy in marketing

- Gezondheidsgegevens (gewicht, doel, allergieën) nooit in advertentiepixels, analytics of URL's.
- Geen Meta- of Google-pixel in de ingelogde omgeving; op de marketingsite alleen met cookietoestemming.
- Ledenverhalen: schriftelijke toestemming, ook voor het noemen van kilo's (dat is gezondheidsdata).
- De Academie-editie slaat alles in de browser op: dat is een sterk privacyargument. Gebruik het ("je gegevens blijven op je eigen telefoon").

### 8.4 Standaard disclaimer (concept, jurist laten afronden)

> Deze tool geeft algemene voedingsinformatie en een schatting van je energiebehoefte voor gezonde volwassenen. Het is geen medisch advies en vervangt geen arts of diëtist. Ben je zwanger, geef je borstvoeding, ben je jonger dan 18, heb je (een geschiedenis van) een eetstoornis, diabetes, een nier- of leveraandoening, of gebruik je medicijnen die je eetlust of bloedsuiker beïnvloeden? Overleg dan eerst met je huisarts of een diëtist.

---

## 9. Wat waarschijnlijk niet werkt (en waarom)

| Idee | Waarom niet | Beter |
|---|---|---|
| Verkopen met "in één klik in je mandje" | Bestaat nog niet officieel; coach test het en voelt zich bedrogen; reclame-risico | Lijst + doorklik nu, mandje als roadmap |
| Picnic-BD benaderen voor een partnerschap zonder volume | Geen reden voor Picnic om te tekenen; je verspilt je eerste indruk | Awin nu, BD met cijfers (wekelijkse lijsten) |
| Onofficiële Picnic-API in het product | Breekt, schendt waarschijnlijk voorwaarden, kost de Awin-relatie | Alleen intern testen, nooit verkopen |
| Supermarktcommissie als verdienmodel | €1 per receptbestelling, eenmalige bonussen; tarieven AH/Jumbo onbekend | Bonus bovenop abonnementen |
| Ketens benaderen in 2027 | Centrale inkoop, koppelingen, audits, 6–12 maanden trajecten | Pas met 15+ studio-cases en koppeling |
| Diëtisten als eerste B2B-segment | Klein, kritisch, MDR- en privacyvragen die nog niet opgelost zijn | Na DPIA en MDR-check, vanaf zomer 2027 |
| Retentiebelofte aan sportscholen | Niet bewezen voor voedingstools | Upsell-omzet en challenge verkopen, retentie meten |
| Concurreren op prijs met FitChef | Zij zijn gratis voor de coach | Concurreren op "weinig koken, eigen producten, kloppende lijst" |
| Freemium voor coaches | Conversie ~2,6% | 14 dagen proef met machtiging, of €1-pilot |
| Betaalde advertenties vóór activatiecijfers | Je koopt verkeer voor een funnel die je niet kent | Eerst Academie-cijfers, dan kleine testbudgetten |
| Bulk cold e-mail | Opt-in-regels; lage respons; schaadt de naam | Persoonlijke DM's, telefoon, bezoek |
| Te veel segmenten tegelijk | Eén persoon, één dag per week sales | Eén segment per fase |

---

## 10. Open punten en eerstvolgende acties

**Pascal, deze week:**
1. FitChef-proefabonnement + Benefit-app + AH-planner testen; vastleggen of iemand een kloppend mandje levert.
2. Aanmelden bij Awin (Picnic, programma 102995) en Partnerize (AH). Vraag Awin: telt een door ons samengesteld mandje als "bestelling met recept"? Komt er een deeplink voor een hele lijst?
3. FIU mailen (tekst in PITCHES.md §2).
4. nevo@rivm.nl mailen voor bevestiging commercieel gebruik.
5. Kiezen tussen optie A/B/C voor de prijsstap; checken hoe Skool prijswijzigingen voor bestaande leden afhandelt.
6. Meting inrichten (cookieloos, zonder gezondheidsgegevens).

**Afhankelijk van Pjotter (voor maart):** login, coachoverzicht, gescheiden klantomgevingen, toestemmingsvinkje, Mollie-incasso, PDF-footer met referral-link, gedeelde versie zonder persoonlijke cijfers.

**Afhankelijk van een jurist (voor maart):** verwerkersovereenkomst, algemene voorwaarden B2B en eindgebruiker, disclaimer, rolverdeling; MDR-check vóór diëtisten.

**Onbekend en bepalend:** werkelijk ledental Academie, FitChef-mandje ja/nee, FIU-voorwaarden, AH-tarief, Skool-gedrag bij prijswijziging.

# Verdienmodel, kosten en go-to-market voor het Voedingsportaal (B2B2C voedings-SaaS, NL)

Scope: prijsmodel, unit economics, bouw- en hostingkosten, go-to-market richting sportscholen, diëtisten en coaches in Nederland, community-groei via Skool, en 3 omzetscenario's over 24 maanden. Peildatum: december 2026. USD-bedragen staan zoals de bron ze noemt; omrekening naar EUR is indicatief (aanname: 1 USD ≈ 0,92 EUR).

---

## 1. Hoe prijzen vergelijkbare B2B fitness- en voedings-SaaS? (en freemium/churn-benchmarks)

### Takeaway
De markt rekent per coach met een staffel op het aantal actieve cliënten (ongeveer $1 tot $4 per cliënt per maand), en voeding is bijna altijd een betaalde add-on van $20 tot $45 per maand bovenop het basisplan. Een NL-tool die menu, boodschappenlijst en winkelmand in één prijs levert, kan dus rond de €29 tot €59 per coach per maand zitten en blijft dan goedkoper dan "Trainerize/Everfit + voedings-add-on". Freemium converteert slecht (2 tot 5 procent); een proefperiode met betaalgegevens converteert het best. Goedkope SMB-SaaS verliest in de mediaan 6 tot 7 procent van de klanten per maand.

### Cited Findings
**Prijzen van concurrenten**
- ABC Trainerize: Basic gratis (1 cliënt), Grow $10/mnd ($9 bij jaarbetaling, 2 cliënten), Pro $25/mnd ($23, 5 cliënten), Pro 15 $50/mnd, Studio Plus vanaf $275/mnd ($248 jaarlijks, 500+ leden). Enterprise op offerte — [Coachful, okt 2026](https://www.coachful.co/blog/practice-better-vs-trainerize); [GymSoftwareHub](https://gymsoftwarehub.com/vendors/trainerize/)
- Add-ons van Trainerize: Advanced Nutrition Coaching $20/mnd (Grow, Pro 5, Pro 15) of $45/mnd (Pro 30 tot 200); Business $25/mnd; Video $10; Stripe-betalingen $10; Custom Branded App $169 eenmalig. Een coach met 15 cliënten betaalt in de praktijk ongeveer $115/mnd — [Coachful](https://www.coachful.co/blog/practice-better-vs-trainerize)
- Volgens Fitsly kost Trainerize bij 50 cliënten $135 (Pro 50) + $45 voeding + $25, tegenover $69 all-in bij Fitsly — [Fitsly](https://www.fitsly.com/blog/fitsly-vs-trainerize) (bron is een concurrent)
- Everfit: Starter gratis tot 5 cliënten. Pro $19/mnd voor 5 cliënten ($3,80 per cliënt), $29 voor 10, $49 voor 20, $95 voor 50, $140 voor 100, $290 voor 300 ($0,97 per cliënt). Studio vanaf $105 voor 50 tot $430 voor 500 cliënten. Jaarbetaling scheelt ongeveer 16 procent. Enterprise/white label vanaf 500+ cliënten — [Everfit pricing](https://everfit.io/pricing/)
- Bij Everfit zijn Meal Plans & Recipe Books een add-on "vanaf $39/mnd". Een coach met 20 cliënten betaalt in werkelijkheid $126/mnd, ongeveer 2,6 keer de planprijs — [Trainerize-blog over Everfit](https://www.trainerize.com/blog/everfit-review/) (bron is een concurrent); [Coachway](https://coachway.io/articles/everfit-pricing/)
- That Clean Life (maaltijdplannen voor professionals): Starter $30/mnd (10 shares), Plus $60/mnd of $420/jaar. Geen proefperiode en uitdrukkelijk geen prijs per cliënt ("Five clients or 50, the price is the same") — [That Clean Life pricing](https://thatcleanlife.com/pricing)
- Nutrium (software voor diëtisten): vanaf €15/mnd bij jaarbetaling (€179/jaar) of €49/mnd maandelijks, voor maximaal 10 cliënten per maand — [Vocenda 2026](https://vocenda.com/en/articles/best-software-dietitians-nutritionists); [Vitena](https://vitena.care/compare/nutrium-vs-nutriadmin)
- Coachway (EU, Scandinavië): $39/mnd tot 5 cliënten, daarna $4,99 per actieve cliënt, alles inbegrepen — [Coachway](https://coachway.io/articles/everfit-pricing/)
- UnitLift (EU): €59/mnd all-in voor maximaal 20 cliënten, tegenover Trainerize $79 + $45 maaltijdplannen = $124 — [UnitLift](https://www.unitlift.com/en/blog/best-personal-trainer-app-2026)
- Practice Better: Starter $35/mnd ($25 jaarlijks, 10 cliënten), Professional $69/mnd ($59) tot 300 cliënten — [Coachful](https://www.coachful.co/blog/practice-better-vs-trainerize)

**Conversie: freemium tegenover proefperiode**
- Freemium: 2,6 procent van gratis naar betaald (organisch). Proefperiode zonder betaalgegevens (opt-in): 18,2 procent. Proefperiode met betaalgegevens (opt-out): 48,8 procent — [First Page Sage via Flint](https://www.flint.com/articles/b2b-saas-free-trial-conversion-rate-statistics); [Userpilot](https://userpilot.com/blog/saas-average-conversion-rate/)
- Proefperiodes met betaalgegevens leveren 10,5 betalende klanten per 1.000 bezoekers op, tegenover 3,6 zonder betaalgegevens — [Flint/Pulseahead](https://www.flint.com/articles/b2b-saas-free-trial-conversion-rate-statistics)
- ChartMogul 2026 (via Userpilot): "goed" (p50) is 3 tot 5 procent voor freemium, 4 tot 6 procent voor een proef zonder betaalgegevens en 25 tot 35 procent met betaalgegevens; voor B2B 6 tot 10 procent. De verdeling is bimodaal, met een verschil van 10x tussen de beste en slechtste 20 procent — [Userpilot](https://userpilot.com/blog/saas-average-conversion-rate/)
- In een verticale niche met een kleine markt levert freemium met 3 procent conversie veel minder klanten op dan een proefperiode met 20 procent — [Kanopy Labs](https://kanopylabs.com/blog/freemium-vs-free-trial-vs-plg-saas-monetization)

**Churn-benchmarks**
- ChartMogul: mediane maandelijkse klantchurn is 6,0 procent bij een ARPA onder $25 en 7,1 procent bij $25 tot $100 (bruto MRR-churn 7,0 procent). Boven $1.000 ARPA is het 3,6 procent — [ChartMogul benchmarks](https://chartmogul.com/benchmarks/)
- Churnbuster 2026: 6,1 procent per maand onder $25 ARPA, 2,2 procent boven $500 — [Churnbuster](https://churnbuster.io/articles/b2b-saas-churn-rate/)
- Recurly (abonnementen in het algemeen): totale churn 3,84 procent bij $25 tot $50 per maand en 3,15 procent bij $50 tot $100, waarvan 0,7 tot 1,1 procentpunt onvrijwillig (mislukte betalingen) — [Recurly](https://recurly.com/research/churn-rate-benchmarks/)
- Jaarleden van een membership churnen effectief ongeveer half zo vaak als maandleden — [Skool classifieds-post](https://www.skool.com/classifieds/the-community-owners-earning-more-are-charging-less-this-is-how) (zwakke bron)

### Inferences
- **Aanbevolen prijsladder (aanname, gebaseerd op bovenstaande benchmarks):**
  - *Coach Start* €29/mnd, tot 15 actieve cliënten
  - *Coach Pro* €59/mnd, tot 50 cliënten, eigen logo, daarna €0,99 per extra actieve cliënt
  - *Studio/Locatie* €149 tot €249 per locatie per maand, tot 300 actieve leden, met dashboard en QR-onboarding
  - *Keten/white label* vanaf €750/mnd plus €1.500 tot €5.000 eenmalige setup
  - Jaarbetaling met 2 maanden gratis (net als Skool en Everfit, ongeveer 16 tot 17 procent korting)
- De belangrijkste concurrentiepositie is "voeding inbegrepen". De grote spelers rekenen er $20 tot $45 extra voor, en geen van hen levert een Nederlandse supermarktmand.
- Geen echte freemium voor coaches. Kies een proef van 14 dagen met betaalgegevens (SEPA-mandaat via Mollie), plus een gratis "coach-demo" met 1 cliënt als leadmagneet. Freemium past hooguit B2C (consument zonder coach) als instroomkanaal.
- Reken met 4 tot 6 procent churn per maand voor solocoaches en 1,5 tot 3 procent voor sportscholen met een jaarcontract (die laatste is een aanname). Jaarcontracten voor sportscholen zijn de grootste hefboom op LTV.
- Prijs per cliënt in plaats van per seat sluit aan op hoe coaches verdienen. That Clean Life laat zien dat een vaste prijs ook verkoopt, maar dan laat je bij grote klanten omzet liggen.

### Gaps
- De actuele prijs van Eat This Much Professional is niet gevonden: de /pro-pagina gaf een 404.
- PT Distinction- en Virtuagym-prijzen zijn niet opgehaald. Virtuagym publiceert sportschoolprijzen meestal alleen op aanvraag.
- Er zijn geen NL-specifieke churncijfers voor fitness-SaaS gevonden.

---

## 2. Retail media en affiliate in de supermarkt: hoe verdienen recepten- en menu-apps?

### Takeaway
Het bewezen model (VS) is affiliate-commissie per bestelling via een openbare API: het Instacart Developer Platform keert commissie uit via Impact aan menu- en recepten-apps (eMeals, Jow, Foodsmart en anderen). In Nederland heeft Albert Heijn een affiliateprogramma via Partnerize. Voor Picnic is geen openbare partner-API of affiliateprogramma gevonden. Retail-media-inkomsten (CPM/CPA van A-merken) zijn pas haalbaar bij een groot bereik. Supermarktomzet is dus een bonus, geen fundament.

### Cited Findings
- Instacart Developer Platform (IDP) laat apps van derden bestellen via Instacart en opent "new monetization avenues like affiliate commissions". Partners zijn onder meer eMeals, Jow, Foodsmart, Eatlove, Innit, Jupiter en Maple — [Instacart persbericht](https://www.prnewswire.com/news-releases/instacart-to-power-the-next-generation-of-interactive-food-experiences-with-introduction-of-the-instacart-developer-platform-302100628.html); [Grocery Dive](https://www.grocerydive.com/news/instacart-new-api-program-recipes-ge-appliances-nyt-cooking/711418/)
- IDP-partners melden zich via Impact aan voor het affiliateprogramma; Impact registreert conversies en betaalt de commissies uit — [Instacart docs](https://docs.instacart.com/developer_platform_api/guide/concepts/launch_activities/conversions_and_payments)
- Bij Instacart-affiliate krijg je commissie als een lezer alle ingrediënten met één klik in de mand legt — [Jupiter](https://www.jupiter.co/blog/instacart-affiliate-for-food-creators)
- Albert Heijn heeft een affiliateprogramma via Partnerize (aanmelding: join.partnerize.com/albertheijn). Commissiepercentages staan niet openbaar op de aanmeldpagina — [Partnerize AH](https://join.partnerize.com/albertheijn/en)
- In de NL-affiliatecommunity is onduidelijk of Jumbo nog een affiliateprogramma heeft — [Affiliateheld community](https://affiliateheld.nl/community/onderwerp/affiliate-programmas-van-supermarkten/)
- Samsung kocht Whisk (recepten en boodschappen) om commerce-scenario's te ontwikkelen — [The Spoon](https://thespoon.tech/samsung-fast-tracks-entry-into-food-tech-with-acquisition-of-whisk/). SideChef haalde een Series B van $6 mln op voor "connected recipes" — [PYMNTS](https://www.pymnts.com/commerce-connected/2023/shoppable-recipes-are-just-the-start-of-egrocery-connected-commerce/partial/)
- Hearst verkoopt shoppable recipes als advertentieproduct aan adverteerders: recepten zijn gekoppeld aan retailers, zodat lezers direct de ingrediënten kunnen kopen — [Hearst advertising](https://advertising.hearstmagazines.com/advertising/shoppable-recipes)
- Voor Picnic zijn alleen onofficiële, reverse-engineered API-clients gevonden ("not affiliated with, endorsed by, or supported by" Picnic) — [OpenStore Picnic Unofficial](https://open-store.io/nl/app/picnicunofficial.barrydegraaff/)

### Inferences
- Route in volgorde van haalbaarheid:
  1. **AH-affiliate via Partnerize**: deeplinks of een boodschappenlijst naar ah.nl, betaald per bestelling.
  2. **Picnic**: een partnerschap moet via business development worden afgesloten. Er is geen openbare route; een onofficiële API gebruiken is juridisch en technisch riskant en ongeschikt voor een product dat je verkoopt.
  3. **Jumbo, Plus, Crisp en andere**: navragen bij Awin, Daisycon en TradeTracker.
- Rekenvoorbeeld (alleen aannames, geen bron voor de NL-tarieven): bij een gemiddelde mand van €80, 1 tot 3 procent commissie en 2 bestellingen per maand per actieve eindgebruiker is dat €1,60 tot €4,80 per gebruiker per maand. Bij 2.000 actieve kopers komt dat neer op €3.200 tot €9.600 per maand. Neem het pas mee als het tarief contractueel vaststaat.
- Een retail-media- of A-merkdeal (gesponsord product in het menu, bijvoorbeeld kwark of eiwitproducten) vraagt meestal tienduizenden actieve gebruikers (aanname). Pas zinvol vanaf het ambitieuze scenario.
- Ethisch en voor vertrouwen: zet gesponsorde producten nooit ongemarkeerd in een menu dat een diëtist voorschrijft. Markeer ze als gesponsord en laat ze uitschakelen per coach.

### Gaps
- Geen openbare commissiepercentages gevonden voor AH Partnerize, Instacart IDP, Chicory of Whisk. Ook geen CPM-tarieven voor shoppable recipes.
- Geen bevestiging gevonden dat Picnic een partner- of affiliateprogramma heeft.

---

## 3. Kosten van bouwen en draaien (EU-hosting, betalingen, ontwikkeling)

### Takeaway
De infrastructuur is goedkoop: €25 tot €100 per maand tot enkele duizenden gebruikers. De echte kosten zitten in ontwikkel- en onderhoudsuren (NL-freelancers: €83 tot €106 per uur gemiddeld, IT €45 tot €125) en in betaalkosten per transactie. Voor B2B-abonnementen in NL is SEPA-incasso via Mollie (€0,35 per transactie) veruit het goedkoopst.

### Cited Findings
- Supabase Pro: $25/mnd inclusief eerste project en $10 compute-tegoed, genoeg voor 1 Micro-instance. Extra projecten vanaf $10/mnd. Team vanaf $599/mnd. Er is een gratis plan — [Damian Hodgkiss op basis van supabase.com/pricing](https://damianhodgkiss.com/tutorials/supabase-cost-what-you-really-pay-and-who-should-pay); [iFlow, 8 dec 2026](https://hub.iflow.bot/deals/supabase)
- Hetzner Cloud CX22: €3,79/mnd, uurfacturering zonder setupkosten — [ServerHunter](https://www.serverhunter.com/offer/hetzner-cx22-2/); [SaaSEuro nov 2026](https://saaseuro.com/deals/hetzner/). Een ander profiel noemt VPS vanaf €6,49 netto — [Kosten.org](https://kosten.org/en/providers/hetzner)
- Mollie-tarieven (NL-pagina): iDEAL | Wero €0,32; SEPA-incasso €0,35; SEPA-overboeking €0,35; EER-consumentenkaarten 1,80% + €0,25; EER-zakelijke kaarten 2,90% + €0,25; Bancontact 1,40% + €0,25; Klarna NL 2,99% + €0,45. Geen vaste maandkosten — [Mollie pricing](https://www.mollie.com/nl/pricing); bevestigd door [Octo-ecom, 21 dec 2026](https://octo-ecom.com/tools/payment-fee-comparison-calculator/)
- Stripe Billing (pay-as-you-go) rekent 0,7 procent van het Billing-volume bovenop de kaartkosten — [LicenseSeat](https://licenseseat.com/stripe-fee-calculator)
- Freelance-tarieven NL: opdrachtgevers op Freelance.nl bieden gemiddeld €87/uur, freelancers vragen gemiddeld €106/uur (Q2 2026) — [Freelance.nl](https://www.freelance.nl/community/minimum-uurtarief-zzp). Het Knab-onderzoek 2026 komt op een gemiddeld zzp-tarief van €83 exclusief btw — [Knab](https://www.knab.nl/financiele-tools/zzp-uurtarief-berekenen). Voor zzp-IT ligt de bandbreedte op €45 tot €125 — [Ubuntu Staffing](https://ubuntustaffing.nl/blog/wat-is-het-gemiddelde-uurtarief-voor-een-zzper-in-de-it/)
- Skool zelf: Hobby $9/mnd met 10% + 30¢ per verkoop; Pro $99/mnd met 2,9% + 30¢ (3,9% boven $900). Jaarbetaling: $90 of $990 — [Heartbeat](https://www.heartbeat.chat/compare/skool-pricing); [Skool pricing](https://www.skool.com/pricing)

### Inferences
**Maandelijkse vaste kosten, eerste 12 maanden.** Prijzen met (A) zijn aannames, die met (B) komen uit bovenstaande bronnen.

| Post | Laag | Midden | Toelichting |
|---|---|---|---|
| Statische frontend-hosting (Cloudflare Pages / GitHub Pages) | €0 | €20 | (A) gratis tiers volstaan voor een statische app |
| Backend + auth + database (Supabase Pro EU, of Hetzner + Postgres) | €4 | €50 | (B) Hetzner €3,79; Supabase $25 + compute |
| Transactionele e-mail (Resend, Postmark, Brevo) | €0 | €20 | (A) |
| Domein, monitoring, back-ups, foutlogging | €5 | €30 | (A) |
| AVG/GDPR: privacyverklaring, verwerkersovereenkomsten, cookieloos analyse (Plausible) | €10 | €40 | (A) zorg dat alle verwerkers DPA's in de EU hebben |
| Boekhouding (Moneybird of e-Boekhouden) | €15 | €30 | (A) |
| **Subtotaal infrastructuur en tools** | **~€35** | **~€190** | |
| Onderhoud en doorontwikkeling (8 tot 16 uur per maand × €85 tot €106) | €680 | €1.700 | (B) tarief; (A) aantal uren |

- **Betaalkosten per klant per maand (B):** een coach op €29 via SEPA-incasso kost €0,35, oftewel 1,2 procent. Via een EER-kaart is dat €0,77 (2,7 procent). Default dus op SEPA-incasso, of iDEAL voor de eerste betaling met daarna een mandaat.
- **Brutomarge:** met €35 tot €190 vaste infrastructuur en ongeveer €0,35 per betaling ligt de brutomarge vanaf ongeveer 30 betalende coaches boven 90 procent. Dat is typisch voor SaaS. De belangrijkste kostenpost is de tijd van de oprichter en de ontwikkelaar.
- **AVG/GDPR-aandachtspunt:** gezondheidsgegevens (gewicht, allergieën, doelen) kunnen bijzondere persoonsgegevens zijn onder art. 9 AVG. Dat vraagt om uitdrukkelijke toestemming, EU-hosting, een DPIA en verwerkersovereenkomsten met sportscholen en diëtisten, waarbij de sportschool verwerkingsverantwoordelijke is en het portaal verwerker. (Juridische inschatting, niet getoetst bij een jurist; zie Gaps.)
- **Eenmalig om van prototype naar verkoopbaar B2B-product te gaan** (auth, coachdashboard, multi-tenant, facturatie, AVG): naar schatting 150 tot 300 uur, oftewel €13.000 tot €32.000 tegen €85 tot €106 per uur. Dit is een aanname. Het kan grotendeels door de oprichter met AI-hulp, maar reken op minstens een security- en AVG-review door een externe partij (€1.500 tot €4.000, aanname).

### Gaps
- De officiële prijspagina's van Cloudflare, Resend en Postmark zijn niet opgehaald; die bedragen zijn aannames.
- Het officiële Stripe-tarief voor NL (iDEAL, SEPA) is niet geverifieerd.
- Het is juridisch niet getoetst of calorie- en gewichtsdata in deze context als gezondheidsgegevens onder art. 9 AVG vallen. Laat een privacyjurist kijken; ook de AP-richtlijnen kunnen dit verduidelijken.

---

## 4. Go-to-market richting sportscholen, diëtisten en coaches in Nederland

### Takeaway
De eerste klanten komen uit het eigen netwerk en de Academie (bewijs en case), daarna uit founder-led sales bij zelfstandige personal trainers en kleine boutique-gyms, waar de beslisser de eigenaar is. Diëtisten zijn een kleinere, beter georganiseerde groep die je via de NVD bereikt, maar ze zijn kritisch op wetenschappelijke onderbouwing en privacy. Grote ketens en partnerschappen met software-leveranciers komen pas met cases en een integratie.

### Cited Findings
- **Diëtisten:** ongeveer 5.250 geregistreerde of werkzame diëtisten in NL, waarvan ongeveer 2.800 lid van de NVD — [Paramedisch Platform](https://www.paramedischplatform.nl/over-ppn/profielen-leden/nederlandse-vereniging-van-dietisten). Een andere bron noemt ongeveer 2.600 leden, circa 80 procent van de werkzame diëtisten — [Diëtist met Visie](https://dietistmetvisie.nl/deskundigheid/)
- Aan de NVD-dataregistratie deden in 2024 112 praktijken en 274 diëtisten mee, samen goed voor bijna 84.000 cliënten per jaar. Dat is ongeveer 300 cliënten per diëtist per jaar — [NVD](https://nvdietist.nl/nieuws/nvd-data-zijn-cruciaal-voor-het-vakgebied/)
- **Personal trainers:** "meer dan 3.600 geregistreerde personal trainers in Nederland", waarbij het werkelijke aantal waarschijnlijk hoger ligt — [Opleidingen2000](https://opleidingen2000.nl/fitnesstrendsinnederland2024/)
- **Sportscholen:** de NL-markt voor gyms en health clubs had in 2022 een omzet van $2 mld, 6,3 procent van de Europese markt — [ResearchAndMarkets](https://www.researchandmarkets.com/reports/5928277/netherlands-gyms-health-fitness-clubs-market). In heel Europa was het in 2025 €39,1 mld omzet, 75 mln leden en meer dan 67.500 clubs (EuropeActive/Deloitte) — [FitTech Global](https://www.fittechglobal.com/fit-tech-features/Research-Record-highs/38441)
- NL Actief (de brancheorganisatie) publiceerde onderzoek van Virtuagym waaruit blijkt dat fitness-apps en personalisatie belangrijk zijn. 77 procent van de respondenten zag het ledenaantal stijgen of gelijk blijven sinds het begin van covid — [NL Actief](https://www.nlactief.nl/actueel/digitalisatie-en-personalisatie-onderzoek-van-virtuagym-toont-belang-fitness-apps-en-personalisatie-in-de-fitnessbranche-aan/)
- Beurzen: FIBO in Keulen is de grootste fitnessbeurs ter wereld (Technogym, Matrix, eGym) — [Instagram-post](https://www.instagram.com/p/DXQycT2DMZv/). In NL bestaat de Sport Ondernemers Expo (editie 2026), waar onder meer body-composition-leveranciers zich op sportschooleigenaren richten — [Instagram-post](https://www.instagram.com/p/DfTwzvYl4Tm/)
- Virtuagym heeft integraties met bijvoorbeeld Fitbit, Apple Health en Perkville. Perkville vereist een eigen betaalde licentie, dus derden kunnen naast Virtuagym worden aangesloten — [Virtuagym support](https://support.virtuagym.com/s/article/How-to-set-up-the-integration-with-Perkville); [Virtuagym integraties](https://support.virtuagym.com/s/topic/0TOQt0000004fEIOAY/device-integration-guides?language=en_US)
- Coaches verkopen voedingscoaching vaak als add-on van $50 tot $100 per maand bovenop training — [Gymkee](https://gymkee.com/blog/nutrition-coaching-for-personal-trainers/)

### Inferences (stappenplan; KPI's zijn aannames)
**Fase 0 (maand 0 tot 2): bewijs in eigen huis**
- De Academie-editie draait in Skool. Meet het gebruik: het percentage leden dat in week 1 een weekmenu maakt, wekelijks actieve gebruikers en de churn van leden die de tool gebruiken tegenover leden die dat niet doen.
- KPI: minstens 40 procent van de leden genereert een menu binnen 7 dagen, en tool-gebruikers churnen meetbaar minder.
- Maak 3 cases met cijfers (kilo's, volgehouden weken, tijdwinst bij boodschappen) als verkoopmateriaal.

**Fase 1 (maand 2 tot 6): 10 pilotcoaches, founder-led**
- Doelgroep: zelfstandige PT's en online coaches met 10 tot 60 cliënten. Die kampen al met het probleem "cliënt vraagt wat hij moet eten" en hebben vaak geen BIG- of diëtistenbevoegdheid voor een individueel dieetplan.
- Pilotstructuur: 60 dagen gratis of €1, in ruil voor een wekelijkse feedbackcall, een testimonial en het recht om de case te gebruiken. Daarna automatisch over naar Coach Start of Pro met 30 procent founding-member-korting voor het leven.
- Kanalen: het eigen netwerk, LinkedIn en Instagram-DM's (10 per dag, gepersonaliseerd), PT-opleidingen en PT-Facebookgroepen.
- KPI: 10 pilots, waarvan minstens 6 betalend na de pilot. Elke pilotcoach zet minstens 5 cliënten op het platform.

**Openingsscript (DM of call, aanname):** "Hoi [naam], ik zie dat je [X] begeleidt. Hoeveel tijd ben je per week kwijt aan cliënten die vragen 'wat moet ik eten'? Wij hebben een tool waarmee je cliënt in 2 minuten een weekmenu krijgt van zijn eigen favoriete producten, op zijn caloriedoel, met een boodschappenlijst erbij. In onze eigen afvalacademie gebruiken [N] leden het al. Mag ik je 10 minuten laten zien hoe het werkt met een van jouw cliënten?"
- Discovery-vragen: hoeveel cliënten, hoe doe je nu voeding, welke app gebruik je, wat kost die, waar haken cliënten af?
- Afsluiten met de pilotafspraak en meteen een cliënt samen onboarden.

**Fase 2 (maand 6 tot 12): boutique-gyms en diëtisten**
- Sportscholen: richt je op zelfstandige boutique- en PT-studio's (1 tot 3 locaties). Waardepropositie: voeding als lidmaatschapsupsell (bijvoorbeeld €10 tot €15 per maand extra per lid) plus retentie. Pilot: 1 locatie, 3 maanden, gezamenlijke challenge ("8 weken fit") met QR-code bij de balie.
  - KPI: minstens 10 procent van de leden activeert, en de gym houdt een positieve upsell-marge over.
- Diëtisten: positioneer de tool als hulpmiddel om tijd te besparen bij het uitwerken van een menu, waarbij de diëtist de grenzen bepaalt. Benader de NVD voor een webinar of een vermelding in de nieuwsbrief, en lever een AVG-dossier en een bronvermelding (NEVO/RIVM-voedingswaarden).
  - KPI: 15 diëtistenpraktijken betalend.
- Content: wekelijks een LinkedIn-post van de oprichter, korte Reels "menu in 2 minuten", een blog/SEO op "weekmenu afvallen boodschappenlijst" en een gratis caloriecalculator als leadmagneet.

**Fase 3 (maand 12 tot 24): kanalen en partnerschappen**
- Partner- of resellerdeals met leveranciers van sportschoolsoftware (Virtuagym, Sportivity, PerfectGym): begin met een "works with"-integratie (SSO of ledenimport), en vraag daarna om een plek in de marketplace of een rev-share van 20 tot 30 procent (aanname).
- Beurs: eerst bezoeken, nog geen stand (Sport Ondernemers Expo, NL Actief-evenementen), en pas exposeren als er cases zijn.
- Doorverwijsprogramma voor coaches: 1 maand gratis per aangebrachte coach, of 20 procent terugkerende commissie gedurende 12 maanden voor affiliates en PT-opleiders.
- Ingebouwde virale lus: op de PDF of boodschappenlijst van de cliënt staat "Gemaakt met [Portaal] via Coach X", met een link naar de coachpagina.
- Kernmetrics: CAC-terugverdientijd onder 6 maanden, MRR-groei per maand, logo-churn onder 4 procent per maand, activatie (eerste menu binnen 24 uur) boven 70 procent, NRR boven 100 procent via groei per cliënt.

**Waarom zou een sportschool, diëtist of coach dit willen?** (synthese)
- Coach: bespaart tijd, maakt van voeding een extra betaald product (de markt rekent er $50 tot $100 per maand voor, volgens Gymkee) en zorgt dat cliënten resultaat halen en blijven.
- Sportschool: extra omzet per lid, minder opzeggingen en onderscheid ten opzichte van budgetketens.
- Diëtist: sneller een praktisch weekmenu met boodschappenlijst, terwijl de diëtist de regie houdt.
- Alle drie: een Nederlandse productdatabase plus supermarktmand. Dat bieden de internationale spelers niet; Trainerize, Everfit en That Clean Life zijn Amerikaans en Engelstalig.

### Gaps
- Er is geen betrouwbaar actueel cijfer gevonden voor het aantal sportscholen in NL. De FitTech-cijfers 20,9 mln leden en 7.607 clubs gelden voor een niet-gespecificeerd land, waarschijnlijk niet NL.
- Data en voorwaarden van de Fitness Business Event zijn niet gevonden. Er is geen openbare partnerprogramma-pagina gevonden van Virtuagym, Sportivity of PerfectGym.
- Hoe sportschoolsoftware-leveranciers in NL rev-share met app-partners regelen, is niet openbaar.

---

## 5. Community-led growth via Skool

### Takeaway
Skool is een betaalde communitylaag met een eigen betaalsysteem. Tools van buiten worden in de praktijk als link of embed in de Classroom aangeboden. Voor de Academie is het portaal geen extra product maar een retentiewapen dat de prijsverhoging van €47 naar ongeveer €68 rechtvaardigt. Voor B2B-groei kan een aparte gratis Skool-community voor coaches ("Voeding voor coaches") als demo- en leadkanaal dienen.

### Cited Findings
- Skool kost $9/mnd (Hobby, 10% + 30¢ per verkoop) of $99/mnd (Pro, 2,9% + 30¢, en 3,9% boven $900). Pro voegt een eigen URL, een affiliateprogramma en plug-ins toe, zoals Zapier en de Google Ads-pixel — [Heartbeat](https://www.heartbeat.chat/compare/skool-pricing); [AI Funnel Insider](https://aifunnelinsider.com/skool-pricing-2026/)
- Vanaf ongeveer $1.268 omzet per maand is Pro goedkoper dan Hobby — [Ruzuku](https://www.ruzuku.com/compare/skool-pricing)
- Er zou "50.000 communities op Skool" zijn — [Facebook-post van een Skool-creator](https://www.facebook.com/aaroncivitareseofficial/posts/this-is-wild-%EF%B8%8F%EF%B8%8F%EF%B8%8F-shout-out-to-the-top-10-skool-communities-based-on-how-much-mon/1699425038375657/) (zwakke bron, ongedateerd)
- "Paid Skool groups average 300–600 members within 90 days of launch" — [Medium](https://medium.com/@aboda.bob7/from-zero-to-400-members-how-creators-are-using-skool-to-build-communities-that-actually-pay-224e2ca7cc63). Zwakke bron zonder methode; niet als benchmark gebruiken.
- Een vast contentritme (training, discussie, challenge, Q&A) en ledenenquêtes worden aangeraden als retentiesysteem — [Havstock](https://havstock.com/post/skool-community-recurring-revenue)

### Inferences
- Academie (B2C binnen Skool): zet het portaal in als belangrijkste voordeel van het lidmaatschap ("jouw persoonlijke weekmenu"). Koppel elke week een Skool-challenge aan het portaal, zoals "deel je weekmenu" of "boodschappenfoto". Meet retentie per cohort (gebruiker tegenover niet-gebruiker).
- Rekenvoorbeeld (aanname): bij 200 leden à €68 scheelt 1 procentpunt minder churn per maand ongeveer 2 leden per maand. Na 12 maanden is dat ongeveer €1.600 extra MRR.
- Coach-acquisitie via Skool: veel coaches draaien zelf een Skool-community. Bied hun een embed of link met white-label menu's, plus een "Skool-coach"-pakket (bijvoorbeeld Coach Pro met een Skool-setupgids). Het Skool-affiliateprogramma (Pro) kan bovendien dienen om andere Skool-coaches als affiliates te werven.
- Skool heeft geen open app-store. De integratie verloopt dus via een link of iframe in de Classroom, een Zapier-trigger bij nieuwe leden (Pro) en een magic-link-login in het portaal. Dat is technisch eenvoudig en stelt geen eisen aan Skool.

### Gaps
- Er is geen officiële Skool-statistiek gevonden over het gemiddelde aantal leden of de churn van fitnesscommunities.
- Niet geverifieerd of Skool iframe-embeds van externe apps in de Classroom ondersteunt; links ondersteunt het wel.

---

## 6. Drie omzetscenario's over 24 maanden (met expliciete aannames)

### Takeaway
Realistisch (base) eindigt maand 24 op ongeveer €7.800 MRR, ruim €90k ARR, vanuit B2B-abonnementen, met nauwelijks extra vaste kosten. Het voorzichtige scenario dekt alleen de kosten plus beperkte ontwikkeling. Het ambitieuze scenario (ongeveer €25k MRR) vraagt minstens één keten- of softwarepartnerdeal en een parttime salesmedewerker. Affiliate-inkomsten van supermarkten zijn in geen enkel scenario nodig om break-even te halen.

### Cited Findings (bouwstenen)
- Prijsankers: Everfit $29 tot $95 voor 10 tot 50 cliënten; Trainerize met voeding ongeveer $115 voor 15 cliënten; That Clean Life $30 tot $60; Nutrium €15 tot €49 — [Everfit](https://everfit.io/pricing/); [Coachful](https://www.coachful.co/blog/practice-better-vs-trainerize); [That Clean Life](https://thatcleanlife.com/pricing); [Vocenda](https://vocenda.com/en/articles/best-software-dietitians-nutritionists)
- Churn 6 tot 7,1 procent per maand (mediaan bij ARPA onder $100) — [ChartMogul](https://chartmogul.com/benchmarks/); 3,15 tot 3,84 procent bij abonnementen van $25 tot $100 — [Recurly](https://recurly.com/research/churn-rate-benchmarks/)
- Proef-naar-betaald: 18 procent (opt-in) tot 49 procent (opt-out) — [Flint/First Page Sage](https://www.flint.com/articles/b2b-saas-free-trial-conversion-rate-statistics)
- Doelgroepomvang: ongeveer 5.250 diëtisten, meer dan 3.600 geregistreerde PT's — [PPN](https://www.paramedischplatform.nl/over-ppn/profielen-leden/nederlandse-vereniging-van-dietisten); [Opleidingen2000](https://opleidingen2000.nl/fitnesstrendsinnederland2024/)

### Inferences (alle getallen hieronder zijn aannames)
**Prijzen in het model:** gemiddelde coach-ARPA €39 (conservatief) tot €49 (ambitieus); sportschoollocatie €149 tot €199; ketendeal €2.000/mnd. Churn: coaches 5 procent per maand, gyms 2 procent.

| | Conservatief | Base | Ambitieus |
|---|---|---|---|
| Nieuwe betalende coaches/diëtisten per maand (gemiddeld) | 2 → 3 | 5 → 8 | 10 → 20 |
| Actieve betalende coaches in maand 24 (na churn) | ~40 | ~120 | ~300 |
| Gemiddelde coach-ARPA | €39 | €45 | €49 |
| Sportschoollocaties in maand 24 | 3 × €149 | 12 × €199 | 40 × €199 |
| Keten- of white-label-deals | 0 | 0 | 1 × €2.000 |
| **MRR in maand 24** | **~€2.000** | **~€7.800** | **~€24.700** |
| ARR-run-rate in maand 24 | ~€24k | ~€93k | ~€296k |
| Cumulatieve omzet over 24 maanden (ongeveer 45 procent van eind-MRR × 24, door lineaire groei) | ~€22k | ~€85k | ~€265k |
| Affiliate (AH, zodra live; niet meegeteld) | €0 | €0–1.500/mnd | €3.000–9.600/mnd |
| Vaste kosten per maand (infra en tools) | €35–100 | €100–190 | €300–500 |
| Onderhoud en doorontwikkeling | eigen uren | €700–1.700/mnd | €1.700/mnd + sales-zzp'er €3–4k/mnd |
| Academie-effect (aanname: 1 tot 2 procentpunt minder churn bij ongeveer 200 leden à €68) | +€1.6k MRR | +€1.6–3.2k MRR | idem |

- Wat het base-scenario nodig heeft: ongeveer 20 tot 25 coachgesprekken per maand en 30 procent close-rate na de pilot, oftewel 6 tot 8 nieuwe coaches per maand. Dat vraagt structureel ongeveer 1 dag per week sales van de oprichter.
- Penetratiecheck base: 120 coaches is ongeveer 1,3 procent van de ruim 9.000 PT's en diëtisten samen (3.600+ PT's en 5.250 diëtisten). Dat is haalbaar in een niche.
- Ambitieus: 300 coaches is ongeveer 3,3 procent. Dat vraagt kanaalpartners (PT-opleidingen, software-leveranciers) en vermoedelijk uitbreiding naar Vlaanderen. Die is taalkundig eenvoudig, maar dan zijn Delhaize en Colruyt de supermarkten.
- Break-even voor infra plus €1.700 onderhoud: ongeveer 45 coaches à €39, rond maand 18 tot 24 in het conservatieve scenario en rond maand 8 tot 10 in base.

### Gaps
- De scenario's berusten op aannames. Er zijn geen NL-specifieke conversie- of verkoopcijfers voor fitness-SaaS gevonden. Herijk ze na fase 1 (10 pilots) met echte close-rate, churn en ARPA.
- Het actuele aantal leden van de Academie is onbekend in dit onderzoek, dus het Academie-effect is illustratief.

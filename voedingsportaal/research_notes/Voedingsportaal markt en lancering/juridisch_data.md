# Juridisch, datalicenties en veiligheid: Nederlandse voedingsapp (B2B voor sportscholen, diëtisten, coaches)

Scope: calorieberekening, persoonlijk weekmenu, allergie- en dieetfilters, boodschappenlijst, links naar winkelmand bij supermarkten, backend met gebruikersprofielen. Stand eind 2026. Geen juridisch advies; waar een jurist nodig is staat dat er.

Bronnotitie: bronnen met "(primaire wettekst, niet opgehaald in deze sessie)" zijn standaardvindplaatsen van wetsartikelen die ik ken maar in deze onderzoeksronde niet opnieuw heb ingelezen. Laat die artikelen door een jurist bevestigen.

## 1. AVG: zijn gewicht, caloriedoel, allergie, zwangerschap en dieet gezondheidsgegevens? Grondslag, DPIA, verwerkersovereenkomsten, cookies

### Takeaway
Ga ervan uit dat het profiel (gewicht, lengte, streefgewicht, allergieën, zwangerschap, medicatie- of ziektevragen) gezondheidsgegevens zijn in de zin van art. 4(15) en art. 9 AVG. De enige werkbare grondslag voor een commerciële app is uitdrukkelijke toestemming (art. 9(2)(a)). Een DPIA is vrijwel zeker verplicht zodra de app op schaal gezondheidsgegevens op een server opslaat. Rolverdeling: de coach of sportschool is meestal verwerkingsverantwoordelijke, de toolleverancier verwerker, de hostingpartij subverwerker. Analytics zonder cookies of met beperkt analytische cookies mag zonder toestemming, wel vermelden in de privacyverklaring.

### Cited Findings
- De AP zegt: "Hebben beperkt analytische cookies geen of geringe gevolgen voor uw privacy? Dan heeft een eigenaar van een website uw toestemming niet nodig om deze cookies te plaatsen." Het gebruik moet wel in de privacyverklaring staan. — [AP, Cookies](https://www.autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/cookies)
- Volgens de AP is toestemming ongeldig bij doorscrollen, en bij categorieën die standaard aangevinkt staan in een diepere laag van de cookiebanner. — [AP, Cookies](https://www.autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/cookies)
- Volgens de ACM mogen analytische cookies met weinig gevolgen voor de privacy zonder toestemming worden geplaatst. Voor privacygevoelige analytische cookies en tracking is toestemming verplicht. — [ACM, Cookies plaatsen](https://www.acm.nl/nl/verkoop-aan-consumenten/reclame-en-verleiden/online-beinvloeden/cookies-plaatsen); [Ondernemersplein](https://ondernemersplein.overheid.nl/wetten-en-regels/gebruik-van-cookies-op-uw-website/)
- De AP heeft gemeld dat bijzondere persoonsgegevens altijd via een beveiligde https-verbinding verwerkt moeten worden. Dit is een nieuwsbericht en niet de AP-bron zelf. — [Bright.nl](https://www.bright.nl/nieuws/1088173/privacywaakhond-bijzondere-persoonsgegevens-moeten-https.html)
- De AP heeft een besluit met een lijst van verwerkingen waarvoor een DPIA verplicht is. — [dpia.nu, met PDF van het AP-besluit](https://www.dpia.nu/dpia-publicaties/lijst-ap-verplichte-dpia-s-nl)
- Het AP-onderzoek naar wearables leidde ertoe dat werkgevers stopten met het verwerken van gezondheidsgegevens van werknemers. Dat is relevant als een sportschool of werkgever het tool aanbiedt. — [Zembla/BNNVARA](https://www.bnnvara.nl/zembla/artikelen/verwerking-gezondheidsgegevens-wearables-door-werkgevers-mag-niet)
- Primaire wettekst (niet opgehaald in deze sessie): art. 4(15) AVG definieert gegevens over gezondheid. Art. 9(1) verbiedt de verwerking ervan, art. 9(2)(a) maakt een uitzondering bij uitdrukkelijke toestemming. Art. 35 regelt de DPIA, art. 28 de verwerkersovereenkomst, art. 32 de beveiliging en art. 5(1)(c) dataminimalisatie. — [EUR-Lex, AVG 2016/679](https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32016R0679)
- Jurisprudentie (niet opgehaald in deze sessie): het HvJ EU legt "bijzondere gegevens" ruim uit. Gegevens waaruit indirect iets gevoeligs is af te leiden, vallen er ook onder (C-184/20, OT, 1 augustus 2022). Bestelgegevens voor apotheekgeneesmiddelen zijn gezondheidsgegevens, ook als de bestelling niet zeker over de besteller zelf gaat (C-21/23, Lindenapotheke, 4 oktober 2024). — [Curia C-184/20](https://curia.europa.eu/juris/liste.jsf?num=C-184/20); [Curia C-21/23](https://curia.europa.eu/juris/liste.jsf?num=C-21/23)
- De EDPB-richtlijnen over toestemming (05/2020) eisen voor "uitdrukkelijke" toestemming een uitdrukkelijke verklaring, bijvoorbeeld een apart aangevinkt vakje met een duidelijke tekst. Die toestemming moet even makkelijk in te trekken zijn als te geven. Niet opgehaald in deze sessie. — [EDPB Guidelines 05/2020](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en)
- Art. 11.7a Telecommunicatiewet is de Nederlandse cookiebepaling. Niet opgehaald in deze sessie. — [wetten.overheid.nl Tw](https://wetten.overheid.nl/BWBR0009950/)

### Inferences
- **Gezondheidsgegevens?** Allergieën, zwangerschap, medicatie, nierziekte en diabetes zijn gezondheidsgegevens. Gewicht, lengte en BMI samen met een afvaldoel worden door de meeste toezichthouders en juristen ook zo behandeld, gezien de ruime uitleg van het HvJ. Een losse calorie-uitkomst is twijfelachtig, maar is in de praktijk aan die gegevens gekoppeld. Behandel daarom het hele profiel als art. 9-data.
- **Dieetkeuzes:** "halal", "geen varkensvlees" en "koosjer" kunnen religieuze overtuiging onthullen. Dat is ook een bijzondere categorie onder art. 9. "Vegetarisch" ligt dichter bij een levensbeschouwing en is grijs gebied. Vraag ook hiervoor uitdrukkelijke toestemming, of formuleer de filters neutraal ("zonder varkensvlees") zonder het motief op te slaan.
- **Grondslag:** gebruik uitdrukkelijke toestemming via een apart vakje met een korte tekst over welke gegevens, waarvoor, wie ze ziet (de coach) en hoe lang. "Uitvoering van de overeenkomst" (art. 6) volstaat niet voor art. 9-gegevens.
- **Rollen (laat een jurist dit toetsen):** een coach of sportschool die zijn klanten op de tool zet en hun data inziet, is verwerkingsverantwoordelijke. De toolleverancier is verwerker en sluit een verwerkersovereenkomst met elke B2B-klant. De hosting- en e-mailpartijen zijn subverwerkers, met een lijst en een meldplicht bij wijziging. Gebruikt de leverancier data voor eigen doelen, zoals productanalyse over klanten heen of een eigen B2C-aanbod, dan wordt hij voor dat deel zelf verwerkingsverantwoordelijke of gezamenlijk verantwoordelijke (art. 26).
- **DPIA:** de criteria van de EDPB/WP29 zijn gevoelige gegevens, kwetsbare betrokkenen (mensen met eetproblemen) en profilering of geautomatiseerde adviezen. Daar scoort deze app op meerdere punten. Doe dus vóór lancering een DPIA, ook als je twijfelt. Kosten: een eigen DPIA met een sjabloon kost enkele dagen werk, een externe DPIA naar verwachting enkele duizenden euro's. Dat bedrag is een schatting, geen gevonden bron.
- **Opslag op het apparaat of op de server:** sla je alleen in de browser op (localStorage), dan heeft de leverancier geen toegang en vervalt het grootste deel van de verwerkersrol. De AVG blijft gelden voor wat de coach ontvangt, bijvoorbeeld een PDF. Het is de sterkste minimalisatiekeuze voor een eerste versie. Een backend met profielen trekt het volledige pakket aan: DPIA, verwerkersovereenkomst, versleuteling at rest, toegangslogging, procedure voor datalekken (melden binnen 72 uur, art. 33), bewaartermijnen en export en verwijdering (art. 15–20).
- **Hosting:** kies een EU-regio. Bij een Amerikaanse partij: check certificering onder het EU-US Data Privacy Framework plus SCC's. Vermeld de partij in de subverwerkerslijst.
- **Analytics:** Plausible, Umami of een zelfgehoste Matomo zonder cookies of met IP-anonimisering valt in de categorie "beperkt analytisch" en kan zonder banner, mits vermeld in de privacyverklaring. Stuur nooit profielvelden (gewicht, allergie) mee in analytics-events of URL's. Geen Meta Pixel of Google Ads-tags in de ingelogde app: die vereisen toestemming en lekken mogelijk gezondheidscontext.

### Gaps
- Een specifieke AP-publicatie die gewicht of caloriedoel letterlijk als gezondheidsgegeven aanmerkt, heb ik niet gevonden. De conclusie rust op de ruime uitleg van het HvJ en de definitie in art. 4(15).
- De inhoud van de AP-lijst met verplichte DPIA's (de PDF) heb ik niet ingelezen. De precieze categorieën, waaronder "gezondheidsgegevens op grote schaal", moet je zelf controleren.
- Of de leverancier verwerker of gezamenlijk verantwoordelijke is, hangt af van het contract en het datagebruik. **Jurist nodig.**

## 2. MDR (medisch hulpmiddel), claims (EU 1924/2006, Reclamecode), disclaimers, beschermde titel diëtist

### Takeaway
Een calorie- en menutool voor gezonde volwassenen, gepositioneerd als lifestyle of welzijn, is geen medisch hulpmiddel. Het risico ontstaat zodra je het tool aanprijst of bouwt voor het behandelen, beheersen of voorkomen van een ziekte: diabetes, nierziekte, obesitas als ziekte, PDS/FODMAP als therapie, of dosering rond medicatie zoals GLP-1. Het beoogde doel (tekst op de site, in de app en in marketing) bepaalt de kwalificatie. Gezondheidsclaims over voeding zijn alleen toegestaan als ze op de EU-lijst staan. "Diëtist" is een beschermde opleidingstitel.

### Cited Findings
- MDCG 2019-11 is de EU-richtlijn voor de kwalificatie en classificatie van software onder MDR en IVDR. Revisie 1 verscheen in 2025. — [EC, MDCG 2019-11 PDF](https://health.ec.europa.eu/system/files/2020-09/md_mdcg_2019_11_guidance_en_0.pdf); [Emergo by UL over Rev.1](https://www.emergobyul.com/news/european-revision-primary-software-guidance-mdcg-2019-11-revision-1-small-changes-meaningful); [Bioslice blog, juli 2025](https://www.biosliceblog.com/2025/07/revised-guidance-on-classification-of-medical-device-software-in-the-eu/)
- Samenvatting van MDCG 2019-11: "Usually not a medical device: General wellness and lifestyle apps without medical claims". Software die geneesmiddeldoses of behandelparameters voor een patiënt berekent, is meestal wel een medisch hulpmiddel. — [OpenRegulatory](https://openregulatory.com/mdcg/mdcg-2019-11)
- Apps voor lifestyle, welzijn of puur datamanagement vallen volgens VDE doorgaans niet onder MDR of IVDR. — [VDE](https://www.vde.com/topics-en/health/consulting/medical-software-and-medical-apps)
- De Claimsverordening (EG 1924/2006) legt vast onder welke voorwaarden voedings- en gezondheidsclaims zijn toegestaan. De lijst met toegelaten claims staat in Verordening 432/2012. — [Keuringsraad FAQ](https://keuringsraad.nl/faq/wat-is-de-claimsverordening/); [Reclame Code Commissie, uitspraak 2012/00073](https://www.reclamecode.nl/uitspraak/?uitspraakId=71506)
- In die zaak vond de Reclame Code Commissie een afslankclaim voor een product misleidend (art. 7 NRC). Ze verwees daarbij naar het oordeel van de Keuringsraad KOAG/KAG. — [Reclamecode uitspraak 2012/00073](https://www.reclamecode.nl/uitspraak/?uitspraakId=71506)
- Diëtist is een "artikel 34-beroep" in de Wet BIG met een beschermde opleidingstitel. Er is geen BIG-registratie; de beroepsvereniging is de NVD. — [BIG-register, Overige beroepen](https://www.bigregister.nl/registratie/overige-beroepen); [Kwaliteitsregister Paramedici](https://www.kwaliteitsregisterparamedici.nl/node/456)
- De titel diëtist mag alleen voeren wie de erkende opleiding heeft afgerond. Wie hem tijdens de opleiding gebruikt, handelt in strijd met de Wet BIG. — [IGJ, Beschermde titels](https://www.igj.nl/onderwerpen/themas-in-het-toezicht/controleren-arbeidsverleden/beschermde-titels)
- Primaire wettekst (niet opgehaald in deze sessie): art. 2(1) MDR definieert een medisch hulpmiddel aan de hand van het beoogde medische doel, zoals diagnose, preventie, monitoring of behandeling van ziekte. Software met zo'n doel valt onder regel 11 van bijlage VIII, meestal klasse IIa of hoger, en heeft dan een notified body nodig. — [EUR-Lex MDR 2017/745](https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32017R0745)

### Inferences
- **Binnen lifestyle blijven, wording die mag:** "berekent een indicatie van je energiebehoefte", "weekmenu en boodschappenlijst", "ondersteunt gezonde eetgewoonten", "voor gezonde volwassenen".
- **Wording die je vermijdt:** "behandelt obesitas", "geschikt bij diabetes", "dieet bij nierziekte", "medisch verantwoord afvallen", "verlaagt je bloedsuiker", "therapeutisch", "werkt samen met je GLP-1-medicatie", "diagnose", "voorkomt hart- en vaatziekten".
- **Functies die risico geven:** koolhydraatberekening voor insulinedosering, eiwit- of kaliumlimieten per stadium van nierziekte, low-FODMAP als behandeling voor PDS, menu's afgestemd op medicatie. Bouw die niet in versie 1, of alleen als "door de diëtist handmatig ingesteld", zonder dat de software een medisch advies berekent. Ook dan is een MDR-check door een regulatory-specialist verstandig.
- **Claims in marketing en in de app:** laat de tool geen gezondheidsclaims bij producten of recepten tonen, zoals "goed voor je weerstand", tenzij de claim letterlijk of in een toegestane variant op de EU-lijst staat. Voedingsclaims ("eiwitrijk", "vezelrijk", "zoutarm") hebben harde drempels in de bijlage van 1924/2006. Gebruik liever neutrale getallen (g eiwit per portie) dan claimwoorden. Beloftes over gewichtsverlies ("10 kilo in 8 weken") vallen onder de Nederlandse Reclame Code (misleiding) en de Wet oneerlijke handelspraktijken. Maak ze niet, of alleen onderbouwd en met "resultaten verschillen per persoon".
- **Titel diëtist:** in de app en de marketing mag een coach zich alleen "diëtist" noemen als hij dat is. De leverancier zet geen "door diëtisten ontwikkeld" in de marketing tenzij dat aantoonbaar klopt. "Voedingscoach" en "leefstijlcoach" zijn niet beschermd.
- **Disclaimer (voorbeeld, laat een jurist dit afronden):** "Deze tool geeft algemene voedingsinformatie en een indicatie van je energiebehoefte voor gezonde volwassenen. Het is geen medisch advies en vervangt geen arts of diëtist. Ben je zwanger, geef je borstvoeding, ben je jonger dan 18, heb je (een geschiedenis van) een eetstoornis, diabetes, een nier- of leveraandoening, of gebruik je medicijnen die je eetlust of bloedsuiker beïnvloeden? Overleg dan eerst met je huisarts of een diëtist."

### Gaps
- Ik heb de volledige tekst van MDCG 2019-11 Rev.1 niet ingelezen. Of er een voorbeeld over calorie- of dieetapps in staat, is niet geverifieerd.
- Ik vond geen Nederlandse IGJ-uitspraak specifiek over calorie-apps.
- Of een B2B-variant "voor diëtisten" met patiëntgroepen onder de MDR valt, is **een vraag voor een MDR-specialist** voordat die doelgroep actief wordt benaderd.

## 3. Datalicenties: NEVO, Open Food Facts, productdata en afbeeldingen van supermarkten, merknamen en logo's

### Takeaway
NEVO staat op data.overheid.nl onder CC-BY 4.0, maar RIVM stelt in de eigen achtergronddocumentatie dat gebruik alleen mag "if unchanged" en met een verplichte bronvermelding. Bij download accepteer je aanvullende voorwaarden. Vermeld daarom de bron precies en presenteer bewerkte waarden (porties, eigen recepten) als "berekend op basis van NEVO". Open Food Facts valt onder ODbL (share-alike voor de database). Productfoto's vallen onder CC BY-SA 3.0, maar de verpakkingsontwerpen erop kunnen auteursrechtelijk beschermd zijn. Scrapen van supermarktdata en -foto's is juridisch riskant: databankenrecht, auteursrecht en gebruiksvoorwaarden. Een merknaam noemen in een tekstlink mag in beginsel, een logo gebruiken zonder toestemming niet.

### Cited Findings
- NEVO op data.overheid.nl: licentie "CC-BY (4.0)". Toelichting: "Voor het downloaden van de dataset moet de gebruiker voorwaarden accepteren (deze staan op de website genoemd)." De download is een zip met XLSX, CSV en een toelichting. Contact: nevo@rivm.nl. — [data.overheid.nl, NEVO](https://data.overheid.nl/en/dataset/nederlands-voedingsstoffenbestand3)
- In het colofon van NEVO-online 2025 staat: "© Copyright RIVM 2025 … Use of the information from NEVO-online only is allowed if unchanged". Als bron noemt het "NEVO-online version 2025/9.0, RIVM, Bilthoven." — [RIVM, NEVO-online 2025 background information (PDF)](https://www.rivm.nl/sites/default/files/2025-11/NEVO-online-background-information-2025.pdf)
- NEVO 2025/9.0 bevat meer dan 2.300 voedingsmiddelen en meer dan 130 nutriënten. Nieuw zijn "vrije suikers". Het gaat vooral om generieke producten; merkspecifieke labeldata staan in de aparte database LEDA. — [RIVM NEVO (EN)](https://www.rivm.nl/en/dutch-food-composition-database); [NEVO-online 2021 background (PDF)](https://www.rivm.nl/sites/default/files/2021-12/20211115_NEVO%20online%202021.%20Background%20information_definitief.pdf)
- Volgens de FAO-catalogus is NEVO 2025 "Free access". — [FAO](https://www.fao.org/food-composition/tables-and-databases/detail/(netherlands--2025)-dutch-food-composition-database---nederlands-voedingsstoffenbestand-(nevo)/en)
- Open Food Facts: de database valt onder ODbL 1.0, de individuele inhoud onder de Database Contents License en productfoto's onder CC BY-SA 3.0. Volgens OFF "they may contain graphical elements subject to copyright or other rights". Er is een "non-compliance shamelist" van apps die zich niet aan de licentie houden. Contact: reuse@openfoodfacts.org. — [OFF, License - be on the legal side](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/); [OFF Data](https://world.openfoodfacts.org/data); [OFF Terms of use](https://world.openfoodfacts.org/terms-of-use)
- Primaire wettekst en jurisprudentie (niet opgehaald in deze sessie): de Databankrichtlijn 96/9/EG is in Nederland omgezet in de Databankenwet. Die beschermt een databank waarin substantieel is geïnvesteerd tegen het opvragen of hergebruiken van substantiële delen. Volgens HvJ C-30/14 (Ryanair/PR Aviation, 2015) mag een databankproducent het gebruik van een databank die niet door het databankenrecht beschermd is, contractueel beperken via gebruiksvoorwaarden. — [EUR-Lex 96/9/EG](https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:31996L0009); [Curia C-30/14](https://curia.europa.eu/juris/liste.jsf?num=C-30/14)

### Inferences
- **NEVO (aanbevolen basis):**
  - Vermeld zichtbaar, bijvoorbeeld in de footer en op de pagina met de bronnen: "Voedingswaarden: NEVO-online versie 2025/9.0, RIVM, Bilthoven".
  - Omdat RIVM "if unchanged" eist, label je eigen afgeleide waarden apart: "eigen berekening op basis van NEVO" bij portiegroottes, samengestelde recepten en afronding. Wijzig nooit een NEVO-waarde en presenteer die dan als NEVO.
  - CC-BY 4.0 staat commercieel gebruik toe. Toch is er een spanning tussen "CC-BY" (bewerking toegestaan) en "only if unchanged". **Mail nevo@rivm.nl** voor schriftelijke bevestiging van commercieel gebruik in een betaalde SaaS. Dat kost weinig en levert veel zekerheid op.
- **Open Food Facts:**
  - Gebruik je OFF-data intern, bijvoorbeeld voor allergenen of barcodes, dan is je app een "Produced Work". Bronvermelding volstaat ("Bevat data van Open Food Facts, ODbL").
  - Combineer je OFF-data met eigen data tot een databank die je publiek beschikbaar stelt (export, API), dan geldt share-alike: die afgeleide databank moet ook onder ODbL. Je eigen supermarktkoppelingen en recepten kunnen daardoor "besmet" raken. Houd OFF daarom in een aparte tabel of laag en publiceer geen gemengde export.
  - OFF-foto's: CC BY-SA met naamsvermelding, mogelijk met verpakkingsontwerp waarop het merk rechten heeft. Liever geen productfoto's tonen, of alleen eigen generieke iconen.
- **Supermarktdata (AH, Jumbo, Picnic, Plus):**
  - Scrapen van prijzen, assortiment of foto's kan het databankenrecht en de gebruiksvoorwaarden schenden. Productfoto's zijn vaak auteursrechtelijk beschermd, van de supermarkt of de fotograaf.
  - Gebruik alleen officiële affiliate- of partnerfeeds of een gesloten API-overeenkomst. Of werk zonder hun data: een eigen generieke productlijst plus een deeplink of zoeklink naar de winkel ("zoek 'magere kwark' bij [winkel]").
  - **Contract of jurist nodig** voordat je supermarktprijzen of -afbeeldingen toont.
- **Merknamen en logo's:**
  - Een supermarktnaam in een tekstlink noemen ("Bestel bij Picnic") is in beginsel toegestaan als beschrijvend gebruik, mits je geen samenwerking suggereert die er niet is.
  - Het logo of de huisstijl zonder toestemming gebruiken kan merkinbreuk opleveren. Vraag de partnerkit aan of gebruik alleen tekst.
  - Zet "geen officiële partner van X" erbij zolang er geen deal is.

### Gaps
- Ik heb de exacte voorwaarden die je bij de NEVO-download accepteert niet kunnen lezen: de RIVM-pagina "nevo-online" gaf een 404 en NEVO-online zelf laadt via JavaScript. **Vraag ze op bij RIVM.**
- Ik heb geen openbare API-voorwaarden of affiliateprogramma's van AH, Jumbo of Picnic gecontroleerd. Andere onderzoekers behandelen die waarschijnlijk.
- De licentievoorwaarden van LEDA, de merkdatabase, heb ik niet onderzocht.

## 4. Allergeneninformatie: aansprakelijkheid bij filteren, EU 1169/2011, disclaimers

### Takeaway
EU-verordening 1169/2011 legt de verplichte allergeneninformatie bij de exploitant van het levensmiddelenbedrijf (fabrikant of verkoper), niet bij een menutool. Een tool die belooft "allergeenvrij" te filteren, kan wel aansprakelijk worden voor misleiding of een onrechtmatige daad als de filter faalt. De filter is daarom een hulpmiddel, geen garantie. De gebruiker moet altijd het etiket controleren.

### Cited Findings
- Open Food Facts levert per product velden voor allergenen en "sporen van". Dit is door gebruikers ingevoerde data die van wisselende kwaliteit kan zijn. OFF heeft een tutorial over het bouwen van datakwaliteitscontroles. — [OFF API docs](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/)
- NEVO bevat een kolom "Sporen". Het gaat om generieke producten, niet om merkproducten. — [NEVO-online](https://nevo-online.rivm.nl/)
- Primaire wettekst (niet opgehaald in deze sessie): art. 9(1)(c) en bijlage II van Verordening 1169/2011 noemen 14 allergenen die verplicht vermeld en op het etiket benadrukt moeten worden: glutenbevattende granen, schaaldieren, ei, vis, pinda, soja, melk, noten, selderij, mosterd, sesam, sulfiet (>10 mg/kg), lupine en weekdieren. Volgens art. 8 ligt de verantwoordelijkheid bij de exploitant onder wiens naam het product in de handel wordt gebracht. — [EUR-Lex 1169/2011](https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32011R1169)

### Inferences
- **Wat de tool doet:**
  - Filter op de 14 EU-allergenen als categorie, op generieke productniveau.
  - Gebruik "zonder [allergeen]-ingrediënten" in plaats van "allergeenvrij" of "veilig voor allergie".
  - Sluit bij twijfel uit: een product met "kan sporen bevatten" niet tonen voor die allergie, of als optie "ook sporen vermijden" aanbieden.
- **Verplichte melding bij een actieve allergiefilter (concept):** "Allergeneninformatie is indicatief en gebaseerd op algemene productgegevens. Recepturen van merken veranderen. Controleer altijd het etiket van het product dat je koopt. Bij een ernstige allergie: volg het advies van je arts of diëtist."
- **Coeliakie en ernstige anafylaxie:** de app kan geen kruisbesmetting garanderen. Vermeld uitdrukkelijk dat de app niet bedoeld is als enige hulpmiddel bij ernstige voedselallergie.
- **Aansprakelijkheid:** beperk die in de algemene voorwaarden (zie sectie 6). Tegenover consumenten is uitsluiting van aansprakelijkheid voor letselschade bij opzet of grove schuld nietig of onredelijk bezwarend. Een disclaimer helpt, maar vervangt geen zorgvuldige datakwaliteit. Leg een testset vast: bijvoorbeeld 100 producten met handmatig gecontroleerde allergenen, opnieuw testen bij elke data-update.

### Gaps
- Ik vond geen Nederlandse rechtspraak over aansprakelijkheid van recepten- of menu-apps voor allergeenfouten.
- **Jurist nodig** voor de exacte grenzen van exoneratie tegenover consumenten (art. 6:237 BW, grijze lijst) als de app ook B2C wordt aangeboden.

## 5. Veiligheid van caloriedoelen: minimale inname, eiwitplafond, groepen die geen zelfstandig afvaltraject moeten volgen

### Takeaway
Hanteer een harde ondergrens van ongeveer 1.200 kcal per dag voor vrouwen en ongeveer 1.500 kcal per dag voor mannen. Dat is een gangbare praktijknorm; ik vond er in deze ronde geen officiële Nederlandse bron voor. Daaronder hoort de app te weigeren of naar een professional te verwijzen. Begrens het tempo (circa 0,5–1% lichaamsgewicht of ongeveer 0,5–1 kg per week) en het tekort (circa 500 kcal per dag). Hanteer een eiwitplafond rond 2,0–2,2 g/kg. Sluit risicogroepen uit van het zelfstandige pad of verwijs ze door.

### Cited Findings
- Een commerciële bron (Myprotein) noemt 1.200 kcal als "de minimale calorie-inname om je lichaam te voorzien van de eiwitten, koolhydraten en vetten die het nodig heeft". Dit is geen gezaghebbende bron, alleen een aanwijzing voor de gangbare praktijknorm. — [Myprotein NL](https://nl.myprotein.com/thezone/voeding/hoeveel-calorieen-moet-je-eten-om-af-te-vallen/)
- Vuistregel in de Nederlandse media: 500 kcal per dag minder levert ongeveer 0,5 kg per week op. — [Santé](https://www.sante.nl/gezondheid/lijstjes-en-tips/hoeveel-calorien-moet-ik-minder-eten-om-af-te-vallen/)
- Kwalitatief onderzoek beschrijft dat dieet- en fitness-apps eetstoornisgedrag kunnen versterken. De auteurs bespreken de gevolgen voor het ontwerp. — [ResearchGate, Effects of diet and fitness apps on eating disorder behaviours](https://www.researchgate.net/publication/354842756_Effects_of_diet_and_fitness_apps_on_eating_disorder_behaviours_qualitative_study); [Men's Health UK](https://www.menshealth.com/uk/health/a28897646/are-the-health-apps-on-your-phone-enabling-an-eating-disorder/)
- RIVM beheert NEVO; het Voedingscentrum richt zich met dezelfde data op consumenten. — [NEVO 2025 background PDF](https://www.rivm.nl/sites/default/files/2025-11/NEVO-online-background-information-2025.pdf)
- Niet opgehaald in deze sessie, ter controle: de Richtlijnen goede voeding 2015 van de Gezondheidsraad vormen de basis voor de Schijf van Vijf van het Voedingscentrum. — [Gezondheidsraad, Richtlijnen goede voeding 2015](https://www.gezondheidsraad.nl/documenten/adviezen/2015/11/04/richtlijnen-goede-voeding-2015)
- Niet opgehaald in deze sessie, ter controle: EFSA (2012, DRV eiwit) beschouwt een inname tot ongeveer twee keer de PRI (circa 1,7 g/kg per dag) bij volwassenen als veilig. Hogere innames zijn niet goed onderzocht. — [EFSA Journal 2012;10(2):2557](https://www.efsa.europa.eu/en/efsajournal/pub/2557)

### Inferences
- **Harde grenzen in de engine (aanbevolen):**
  - Minimumdoel van 1.200 kcal voor vrouwen en 1.500 kcal voor mannen, en nooit onder de geschatte rustmetabolisme-waarde (BMR).
  - Maximaal tekort van 25% van de TDEE of 500–750 kcal.
  - Weigeren bij een streefgewicht onder BMI 18,5.
  - Eiwit op 1,6–2,0 g/kg met een plafond van 2,2 g/kg, berekend op basis van het streef- of aangepast gewicht bij een hoog BMI.
  - Geen doelen onder 800 kcal: dat is een very-low-calorie diet, dat internationaal alleen onder medische begeleiding wordt toegepast (NICE, niet opgehaald).
- **Uitsluiten of doorverwijzen (screeningvragen bij de start):**
  - Jonger dan 18 jaar.
  - Zwanger of borstvoeding: geen tekortadvies, alleen onderhoud.
  - Eetstoornis, nu of in het verleden: niet doorgaan, verwijzen naar huisarts of Proud2Bme of Ixta Noa.
  - Diabetes met insuline of sulfonylureum: risico op hypo's.
  - Nier- of leverziekte: geen hoog-eiwitadvies.
  - GLP-1-medicatie: begeleiding door een arts of diëtist.
  - Lopende medische behandeling waarbij voeding een rol speelt.
  - Let op: deze screeningantwoorden zijn zelf gezondheidsgegevens. Vraag ze als ja/nee-poort en sla ze niet op, of alleen met toestemming.
- **Ontwerp tegen eetstoorniseffecten:** geen gewichtsranglijsten, geen streak-straffen, geen "nog maar X kcal" in rood, en een optie om calorieën te verbergen.

### Gaps
- Een officiële Nederlandse bron (Voedingscentrum, Gezondheidsraad, NDF-richtlijn obesitas) met een numerieke ondergrens in kcal voor zelfstandig afvallen heb ik in deze ronde niet gevonden. **Laat een diëtist of de NVD-richtlijn dit verifiëren.**
- Zoals vermeld zijn de EFSA- en NICE-waarden niet opnieuw opgehaald.

## 6. Algemene voorwaarden en aansprakelijkheid voor B2B-white-label (verantwoordelijkheid coach), affiliate-transparantie (ACM)

### Takeaway
B2B-voorwaarden: de coach of sportschool is verantwoordelijk voor het advies aan de eigen klant en voor de AVG-rol als verwerkingsverantwoordelijke. De leverancier levert software "as is" binnen een SLA, met een aansprakelijkheidsplafond (bijvoorbeeld de licentievergoeding van 12 maanden), een vrijwaring voor claims van eindklanten die voortkomen uit coachadvies, en een verwerkersovereenkomst als bijlage. Affiliatelinks naar supermarkten moeten herkenbaar zijn als commerciële link.

### Cited Findings
- De ACM-pagina's "online beïnvloeden" behandelen cookies en reclameregels voor ondernemers die aan consumenten verkopen. — [ACM, Cookies plaatsen](https://www.acm.nl/nl/verkoop-aan-consumenten/reclame-en-verleiden/online-beinvloeden/cookies-plaatsen)
- Primaire wettekst (niet opgehaald in deze sessie): art. 6:193a e.v. BW (oneerlijke handelspraktijken) verbiedt het verzwijgen van een commerciële bedoeling. Sinds de Omnibusrichtlijn (EU) 2019/2161 geldt verder dat betaalde rangschikking en betaalde plaatsing kenbaar moeten zijn. — [wetten.overheid.nl, BW Boek 6](https://wetten.overheid.nl/BWBR0005289/); [EUR-Lex 2019/2161](https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32019L2161)
- Niet opgehaald in deze sessie: de ACM-richtlijnen voor influencers (2022, herzien) en de Reclamecode Social Media & Influencer Marketing vragen om reclame-uitingen en betaalde links duidelijk te markeren, bijvoorbeeld met #adv of "affiliatelink". — [ACM Richtlijnen influencers](https://www.acm.nl/nl/publicaties/richtlijnen-voor-influencers); [Reclame Code RSM](https://www.reclamecode.nl/nrc/reclamecode-social-media-influencer-marketing-rsm/)

### Inferences
- **Onderdelen van het B2B-contract:**
  1. Licentie en white-label: het merkgebruik van de coach, het recht van de leverancier op naamsvermelding ("powered by").
  2. Rolverdeling: de coach beoordeelt of het tool past bij de klant en voert de screening uit (zie sectie 5). De leverancier geeft geen individueel voedingsadvies.
  3. Aansprakelijkheidsplafond en uitsluiting van indirecte schade.
  4. Vrijwaring door de coach voor claims die voortkomen uit diens advies of verkeerde instellingen.
  5. Verwerkersovereenkomst plus subverwerkerslijst plus beveiligingsbijlage.
  6. Bij einde contract: data export en daarna verwijdering binnen X dagen.
  7. Uptime/SLA en wijzigingen in de data (NEVO-updates).
  8. Verbod op het gebruik van het tool voor medische behandeling zonder aparte afspraak (MDR, zie sectie 2).
  9. Toepasselijk Nederlands recht.
- **Eindgebruikersvoorwaarden** (bij B2C of bij accounts op naam van de klant): kort en begrijpelijk, inclusief de disclaimer uit sectie 2. Exoneratie is tegenover consumenten beperkt (art. 6:237 BW). **Laat dit door een jurist opstellen.** Platforms als ICTRecht bieden standaard verwerkersovereenkomsten en SaaS-voorwaarden aan (niet geverifieerd in deze sessie).
- **Affiliate en winkelmand:**
  - Vermeld bij elke bestelknop of in de buurt: "Wij ontvangen mogelijk een vergoeding als je via deze link bestelt."
  - Wordt de keuze of volgorde van supermarkten beïnvloed door commissie, vermeld dat dan ook (Omnibus: betaalde rangschikking).
  - Geef geen commercieel gekleurde productkeuzes in het "gezonde" menu zonder transparantie.
  - Coaches die de tool delen met affiliatecode moeten hun eigen posts ook als reclame markeren.

### Gaps
- De ACM-richtlijnen voor influencers en de RSM-tekst heb ik in deze ronde niet opgehaald. Controleer de huidige versie van 2025/2026.
- De Nederlandse vereisten rond de EU AI Act zijn mogelijk relevant als menu's met een LLM worden gegenereerd. Vanaf augustus 2026 gelden transparantieplichten (art. 50) voor sommige AI-systemen. Niet onderzocht; **apart laten checken** als er generatieve AI in het product komt.

---

## Pre-launch checklist (samenvatting)

**Moet vóór lancering geregeld zijn**
1. Een privacyverklaring die gezondheidsgegevens noemt, plus een apart vakje voor uitdrukkelijke toestemming (art. 9(2)(a)) dat even makkelijk in te trekken is.
2. Een DPIA (zelf met sjabloon of extern) en een verwerkingsregister (art. 30).
3. Een verwerkersovereenkomst als standaardbijlage bij elk B2B-contract, een lijst met subverwerkers (hosting in de EU) en een procedure voor datalekken (melding binnen 72 uur).
4. Beveiliging: https overal, versleuteling at rest, rolgebaseerde toegang (de coach ziet alleen eigen klanten), logging, back-ups en bewaartermijnen.
5. Analytics zonder cookies (Plausible of Umami), vermeld in de privacyverklaring. Geen marketingpixels in de ingelogde omgeving.
6. Bronvermelding "NEVO-online versie 2025/9.0, RIVM, Bilthoven", afgeleide waarden gelabeld als eigen berekening, en een bevestigingsmail van nevo@rivm.nl over commercieel gebruik.
7. Bij gebruik van Open Food Facts: een ODbL-bronvermelding, data apart houden en geen gemengde publieke export.
8. Een veiligheidspoort met screeningvragen (18-, zwanger, eetstoornis, diabetes met medicatie, nier, GLP-1) en harde kcal-, tempo- en eiwitgrenzen in de engine.
9. Disclaimers: algemeen, allergenen en "geen medisch advies".
10. Woordkeuze getoetst op MDR- en claimrisico ("lifestyle", geen ziektetermen).
11. B2B-voorwaarden met aansprakelijkheidsplafond, vrijwaring en rol van de coach.
12. Affiliate-melding bij de bestelknoppen.

**Vermijden**
- Productfoto's, prijzen en logo's van supermarkten scrapen of tonen zonder overeenkomst.
- "Diëtist" of "medisch" in naam of marketing zonder grond.
- Functies voor diabetes, nieren, PDS of medicatie in versie 1.
- Gezondheidsclaims die niet op de EU-lijst staan, en beloftes van een aantal kilo's.
- Gezondheidsvelden in analytics of URL's.
- "Allergeenvrij" of "veilig".

**Waar een jurist of specialist nodig is**
- Verwerker versus gezamenlijk verantwoordelijke en het opstellen van de verwerkersovereenkomst.
- Consumentenvoorwaarden en exoneratie.
- Contracten met supermarkten en affiliates.
- Een MDR-check door een regulatory-specialist bij elke uitbreiding richting patiëntgroepen.
- Bevestiging van de NEVO-voorwaarden door RIVM.

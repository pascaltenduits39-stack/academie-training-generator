# Supermarket basket integrations for a third-party nutrition web app (NL first, BE second)

Research date: 23 December 2026. All figures come from the cited pages as they read on that date unless marked otherwise.

## 1. Picnic: affiliate terms, recipe-to-basket, and the unofficial API

### Takeaway
Picnic has an open, self-service affiliate programme on Awin (NL programme ID 102995) that pays fixed amounts per event rather than a percentage. Its published "stacked" maximum is about €25+ for a new family customer whose first order includes a recipe, plus €1 for every later order that contains a recipe. Tracking runs through Adjust inside the app and the cookie lasts 30 days in NL. Picnic has no official public or partner API for adding items to a basket. The only working way to fill a Picnic basket programmatically is the unofficial, reverse-engineered app API, which needs the end user's own Picnic login.

### Cited Findings
- **Awin programme "Picnic NL" (ID 102995):** cookie length (toewijzingslengte) is **30 days**. Sign-up is at ui.awin.com/publisher-signup/nl/awin?advertiser=102995 — [Awin Picnic NL](https://ui.awin.com/merchant-profile/102995)
- **Commission structure (labelled "Effective Immediately"; it is CPA, not a percentage):** — [Awin Picnic NL](https://ui.awin.com/merchant-profile/102995)
  - Layer 1, Acquisition (€8 total): First Visit (new registration or reactivation) €3. Family First Visit (in-app registration as a family household) €5. Layer 1 is paid "only for non Coupon/Cashback/Deal related sites".
  - Layer 2, Conversion (€17 total): First Order (new or long-churned) €12. First Order with Recipe (1+ recipes in the order) €5.
  - Layer 3, Retention: Recipe Purchase (any order that contains a recipe) €1, **repeatable**.
  - "Stacking Commissions: Earn up to 25€+ on a single new family customer who orders a recipe."
  - Commission is paid only for leads inside Picnic's active delivery area, defined by an auto-updated postcode list (Google Sheet). Leads from outside that area are not paid.
  - "Long churned" means a first payment after an ordering gap of 20+ weeks. "Reactivation" means returning after 12+ weeks of inactivity.
  - Tracking: "Mobile-first tracking via Adjust… Supported for all in-app events", with full postback support.
  - Restrictions: brand bidding, cookie stuffing, unauthorised incentives and spam emails are prohibited, as are intrusive formats (pop-unders, overlays, exit-intent).
  - "We are currently in a growth phase… cannot yet offer bespoke coupons, cashback-specific deals, or price feeds". There is **no product or price feed** yet.
  - Picnic describes itself as "a 'new player' in the affiliate space". It claims 3.5M+ users across NL, DE and FR, 10,000+ products and 1,000+ in-app recipes. Its stated ideal audience includes "Hobby Chefs… who love our integrated recipe-to-cart feature".
- **Picnic DE (Awin ID 116041):** same commission structure, but the cookie is only **7 days** — [Awin Picnic DE](https://ui.awin.com/merchant-profile/116041)
- **Unofficial APIs (several maintained forks):**
  - `python-picnic-api` by MikeBrink: "Unofficial Python wrapper… not affiliated with Picnic and retrieves data from the endpoints of the mobile application. Use at your own risk." Supports `add_product(id, count)`, `remove_product`, `clear_cart`, `get_delivery_slots` — [GitHub MikeBrink/python-picnic-api](https://github.com/mikebrink/python-picnic-api)
  - `python-picnic-api2` (codesalatdev fork, used by Home Assistant): "undergoing rapid changes as is the Picnic API itself… mainly intended for use within Home Assistant". It points to a Picnic blog post on architectural changes as the reason "interacting with Picnic is getting harder than ever" — [PyPI python-picnic-api2](https://pypi.org/project/python-picnic-api2/)
  - The Node.js `picnic-api` (mrvdh) and its companions `picnic-web` and `picnic-mcp` (an MCP server that lets AI assistants "search products, fill your cart and pick a delivery slot"). Endpoints are found by searching "the decompiled picnic-app" — [GitHub mrvdh/picnic-api](https://github.com/mrvdh/picnic-api); [AGENTS.md](https://github.com/mrvdh/picnic-api/blob/8f61d6665dcbc3f12818a7fc3c3effc70cc65764/AGENTS.md)
  - `JulesHuisman/picnic-api` (async Python port): includes `add_products_to_cart` (bulk add) — [GitHub JulesHuisman/picnic-api](https://github.com/JulesHuisman/picnic-api)
  - The Home Assistant `picnic.add_product` action accepts a product ID, a product name (it adds the first search result) or a **GTIN/EAN**. This means an EAN-to-Picnic-product lookup exists in the unofficial API (`get_article_by_gtin`) — [Home Assistant docs](https://www.home-assistant.io/actions/picnic.add_product/); [HA services.py](https://github.com/home-assistant/core/blob/afe939b47526e7a44d1489c869fd623914a91f9e/homeassistant/components/picnic/services.py)

### Inferences
- **Commission per user, rough model:** a new family user who orders with a recipe earns about €25 once (if they register as a family and order a recipe). After that, each order containing a "Picnic recipe" earns €1. Weekly orders could therefore add up to roughly €40–50 per retained user per year. This is only a ceiling estimate.
- **Unclear:** whether a basket filled by a third party (rather than with a Picnic in-app recipe) counts as "containing a recipe" under the €1/€5 recipe events. This needs confirming with the Awin/Picnic programme manager.
- **Recommended route for the app:** use the affiliate link (the app opens Picnic and the user adds products). An automated basket fill is not supported officially.
- **Legal and operational risk of the unofficial API:**
  - It requires handling users' Picnic credentials, which is a GDPR and security liability.
  - It can break at any time; the maintainers say so explicitly.
  - It likely violates Picnic's app terms. I did not retrieve the terms text; see Gaps.
  - It could jeopardise the Awin partnership.
  - It is acceptable for a personal or prototype tool, but not as a commercial product's core.
- **Commercial alternative:** a direct partnership with Picnic. Their existing recipe-to-cart feature and their stated affiliate roadmap make an approach via the Awin programme manager plausible.

### Gaps
- I found no official Picnic partner, recipe or deep-link API documentation. I also found no documented URL scheme for opening Picnic with a pre-filled list of products.
- I did not retrieve Picnic's terms of use on automated access. Legal risk is therefore assessed qualitatively, not quoted.
- I could not determine how influencers or recipe sites currently get products into Picnic baskets, beyond Picnic's own in-app recipes. Picnic does **not** appear among the retailers in the FIU/Zesty network (section 3).
- The Picnic blog post on "self-service APIs" was not read in full.

## 2. Albert Heijn: affiliate programme, widget/partner programme, retail media

### Takeaway
Albert Heijn runs its affiliate programme on **Partnerize**. Commission terms are visible only after applying. AH has offered an "add-to-list" widget to external recipe sites through an ah.nl partner programme since 2016. Today, recipe-to-basket for external sites runs mainly through **Food Influencers United (FIU)** and its consumer app **Zesty**. I found no public AH developer API for basket writes.

### Cited Findings
- **AH affiliate on Partnerize:** sign-up page "Sign Up to albertheijn Affiliate Program — Apply to the albertheijn affiliate program and start earning commission right away." Commission is not shown publicly — [Partnerize AH](https://join.partnerize.com/albertheijn/en)
- **Unverified third-party figures:** aggregator listings such as Sovrn Commerce and AffPlus list an "Albert Heijn Netherlands" CPA offer. AffPlus shows "$77.64 CPA", which is unverified and probably a reseller or network offer, not AH's own term — [Sovrn](https://merchants.sovrn.com/merchants/246642/albert-heijn-netherlands-affiliate-program); [AffPlus](https://www.affplus.com/o/albert-heijn-netherlands-nl-nl-cpa-other). Treat these as unreliable.
- **AH add-to-list widget (Dec 2016):** "Since 2015", the 14,000+ Allerhande recipes on ah.nl/recepten have let users add all ingredients to the shopping list with one press. AH then opened this "add-to-list widget" to recipe sites "via het partnerprogramma van ah.nl" (partner programme since October 2016). Smulweb was the first site to use it — [Adformatie, 27-12-2016](https://www.adformatie.nl/communicatie/reputatie-en-crisis/albert-heijn-stelt-add-to-list-widget-open-voor-externe-receptenwebsites)
- **AH links from 14 foodblogs:** AH started a collaboration with 14 foodblogs and culinary sites that put recipe ingredients into the online AH basket — [Levensmiddelenkrant](https://www.levensmiddelenkrant.nl/foodblogs-linken-nu-ook-naar-online-winkelmand-ah). The date was not retrieved; it was probably during the 2021–22 FIU pilot.
- **Unofficial AH MCP servers:** community-built MCP servers for AH exist, for example "albert-heijn-mcp" with meal-plan and recipe tools and an AH Belgium variant. These are unofficial — [Glama ah-mcp](https://glama.ai/mcp/servers/olekpuchka/albert-heijn-mcp/tools/ah_get_meal_plan); [Glama albert-heijn-be-mcp](https://glama.ai/mcp/servers/arnouthoebreckx/albert-heijn-be-mcp/tools/ah_search_recipes)

### Inferences
- **Most realistic AH routes:**
  - (a) Apply to the Partnerize affiliate programme for click-out commission.
  - (b) Join the FIU network for a real "one-click to AH basket" button (section 3).
- A direct AH API deal is unrealistic for a small startup.
- **AH Retail Media:** a paid advertising channel for brands, not a revenue source for a small app. I found no evidence that it pays publishers. See Gaps.

### Gaps
- Actual AH Partnerize commission (percentage or CPA) and cookie length: these require logging in.
- Whether the ah.nl "partnerprogramma"/widget from 2016 still exists independently, or has been replaced by FIU.
- I did not research AH Retail Media's terms or any publisher programme.
- I found no source on how 24Kitchen links to AH. Leukerecepten's founder appears in FIU-related search results, but its linking method was not confirmed.

## 3. Food Influencers United (FIU) / Zesty: the Dutch recipe-to-basket aggregator

### Takeaway
FIU is the de facto Dutch aggregator. Its software maps recipe ingredients to the best-matching supermarket SKUs and fills the **AH and Jumbo** online baskets. FIU also handles "the commercial settlement between all parties". In October 2025 the network grew to 56 recipe sites and launched the Zesty social-recipe app. **This is the closest existing route to "put my whole weekly list into an AH/Jumbo basket"** for a third party.

### Cited Findings
- **June 2021 Jumbo pilot:** 10 foodblogs (Uit Paulines Keuken, Voedzaam & Snel, Mind your Feed, Betty's Kitchen, Heerlijke Happen, Puur Suzanne, The Lemon Kitchen, Chef met Lef, Foodness, Simones Kitchen) got a direct link to the Jumbo online basket. FIU software "koppelt de ingrediënten uit het recept aan de best passende producten", taking account of brands, product properties, prices and required quantities. Servings can be scaled, for example from 3 to 5 people — [Emerce, 7-6-2021](https://www.emerce.nl/wire/food-influencers-united-plaatst-jumbos-bestelknop-populaire-foodblogs)
- **October 2025 expansion and Zesty launch:**
  - AH and Jumbo order buttons now appear on **56 recipe websites**, up from 10 in the 2021 pilot.
  - Those sites together account for **400M+ recipe pageviews per year and about 90% of independent online recipe traffic in NL**.
  - The pilot reached 3.5M+ unique monthly visitors.
  - Zesty lets users collect recipes from websites, social media and their own recipes, and turn them into a shopping list or online order.
  - "Food Influencers United draagt zowel zorg voor de technische koppeling van recept naar winkelmand als voor de commerciële afwikkeling tussen alle partijen."
  - Founders: Robert Tinke, Kees Meersman, Rob Derks.
  — [Food Inspiration, 28-10-2025](https://www.foodinspiration.com/be/albert-heijn-en-jumbo-gaan-direct-verkopen-via-nieuw-social-receptplatform-zesty/); [Distrifood, 21-10-2025](https://www.distrifood.nl/193323/ah-en-jumbo-gaan-rechtstreeks-verkopen-via-social-media); [AGF.nl](https://www.agf.nl/article/9776849/albert-heijn-en-jumbo-stappen-in-nieuw-receptenplatform/)
- FIU describes itself as "the leading platform that connects brands with culinary content creators in the Benelux, Germany, and France" — [FIU press page](https://foodinfluencersunited.com/nl/en/press)

### Inferences
- For a coach or dietitian weekly-menu app, FIU is the **highest-potential partner in NL**:
  - It already holds commercial contracts with the two largest supermarkets, AH and Jumbo.
  - It already solves ingredient-to-SKU matching and quantity scaling.
  - It already settles commission.
- A weekly menu is effectively a "multi-recipe basket", which is FIU's core use case. FIU also brings "brands" (sponsored products) as a second revenue line.
- **Risk:** FIU/Zesty is also a potential competitor in meal planning. Negotiate the partner terms, white-label versus button, and revenue share.

### Gaps
- FIU's publisher revenue share or commission per basket was not found publicly. Contact FIU directly via foodinfluencersunited.com.
- Whether FIU accepts apps or tools, rather than only content sites, and whether it supports multi-recipe or week-list baskets.
- Whether PLUS, Picnic, Dirk or Crisp have joined FIU since 2025. No evidence was found.

## 4. Other Dutch supermarkets (Jumbo, PLUS, Dirk, Crisp, Flink, Getir/Gorillas, Ekoplaza, Hoogvliet, bol)

### Takeaway
- **PLUS** has an open Awin programme ("PLUS NL – FamilyBlend", ID 12479, 7-day cookie). Orders are approved monthly, and only once they are delivered and paid.
- **Jumbo** is reachable for basket fill via FIU.
- For the other chains I found no public affiliate programme or basket API in this research. They are low priority.

### Cited Findings
- **PLUS:** "PLUS werkt samen met FamilyBlend. Ga naar ui.awin.com/merchant-profile/12479 en meld je aan."
  - Orders are approved monthly and "pas goedgekeurd als ze afgeleverd én betaald zijn".
  - Self-made PLUS creatives must be checked, and the brand may not be used as a subdomain.
  - Online ordering is possible at 320 of 440+ stores.
  — [PLUS affiliate page](https://www.plus.nl/organisatie/affiliate)
- **PLUS on Awin:** cookie 7 days. "Dit is een gemigreerd Family Blend programma." Email promotion requires Telecommunicatiewet art. 11.7 compliance. Commission was not shown publicly — [Awin PLUS NL](https://ui.awin.com/merchant-profile/12479)
- **Jumbo** joins AH in the FIU order buttons and Zesty — [Food Inspiration](https://www.foodinspiration.com/be/albert-heijn-en-jumbo-gaan-direct-verkopen-via-nieuw-social-receptplatform-zesty/)
- **Crisp:** app-only ordering with a €40 minimum order, according to SeniorWeb — [SeniorWeb](https://www.seniorweb.nl/artikel/boodschappen-bestellen-bij-crisp). Crisp's own site promises "Vandaag besteld, morgen gratis thuisbezorgd in heel Nederland" — [crisp.nl](https://crisp.nl/). I found no affiliate programme.

### Inferences
- **PLUS on Awin** is a quick, no-negotiation second affiliate. It is click-out only, with no basket fill.
- **Crisp's audience** (food lovers, nationwide delivery) fits well, but there is no programme. It would need a direct outreach.

### Gaps
- Jumbo's own affiliate programme (if any), and the PLUS and Jumbo commission rates.
- Dirk, Hoogvliet, Ekoplaza, Flink and bol groceries: affiliate and API status not researched (budget).
- Getir/Gorillas: current NL status not verified in this session. From memory, both exited NL around 2023–24, but this is **unverified**.

## 5. Belgium: Colruyt Collect&Go, Delhaize, Carrefour

### Takeaway
Colruyt's **Collect&Go** offers one-click recipe-to-basket on partner recipe sites, built by Colruyt Group's own food-tech unit **SmartWithFood**. This is the strongest Belgian route. Delhaize and Carrefour were not confirmed.

### Cited Findings
- **Collect&Go recipe sites (since 14-11-2023):** recipes on partner sites (15 gram, Lekker van bij ons, Goestjes, Een Lepeltje Lekkers, Met 5 Aan Tafel, Secretos Del Sur) can be added "met één klik" to the Collect&Go basket, "meteen aangepast, met de juiste hoeveelheden voor het aantal personen". More partners were to follow. The technology partner is SmartWithFood, part of Colruyt Group. Collect&Go has 240 pick-up points plus home delivery — [Colruyt Group press](https://press.colruytgroup.com/volledige-recepten-voortaan-met-een-klik-rechtstreeks-in-het-collectgo-boodschappenmandje)
- **Colruyt shopping-list transfer:** Colruyt also lets users move a shopping list from colruyt.be to Collect&Go — [Colruyt](https://www.colruyt.be/nl/over-colruyt/efficient-winkelen/winkelgemak/boodschappenlijst-naar-collectandgo)

### Inferences
- For a Belgian launch, approach SmartWithFood/Collect&Go as a recipe partner, using the same model as FIU in NL.

### Gaps
- Commercial terms for Collect&Go recipe partners.
- Delhaize (Ahold Delhaize) and Carrefour BE recipe-to-basket or affiliate options were not researched.
- AH Belgium: whether the FIU buttons work for ah.be.

## 6. International shoppable-recipe platforms (Whisk/Samsung Food, Instacart, others)

### Takeaway
None of the big international platforms currently connects to Dutch or Belgian supermarkets:
- Samsung Food (formerly Whisk) lists integrated stores only in Australia, Germany, the UK and the US.
- Instacart's Developer Platform is a North-American service with affiliate payouts through Impact.

They are useful as UX benchmarks, not as an NL route.

### Cited Findings
- **Samsung Food/Whisk "Integrated Stores":**
  - Australia (Woolworths); Germany (Amazon Fresh, REWE); UK (Tesco, Ocado, Amazon Fresh, Sainsbury's); US (Walmart, Instacart, Amazon Fresh, Kroger and others).
  - No NL or BE stores are listed.
  — [Samsung Food Help](https://support.samsungfood.com/hc/en-us/articles/360042706091-Integrated-Stores)
- **Whisk retailer integration:** retailers can "send the contents of Whisk-generated shopping lists straight to a store's ecommerce site". Integrated stores can sponsor the feature and become the default store. Whisk maps ingredients to "more than 140,000 store items" — [Samsung Food Retailer FAQ](https://support.samsungfood.com/hc/en-us/articles/360042277272-Retailer-FAQ)
- **Instacart Developer Platform (IDP):**
  - Lets developers "create recipe pages complete with ingredient matching and shopping list" — [Instacart docs](https://docs.instacart.com/developer_platform_api)
  - "IDP partners can apply to join our affiliate program through Impact, which tracks your conversions and pays commissions" — [Instacart conversions & payments](https://docs.instacart.com/developer_platform_api/guide/concepts/launch_activities/conversions_and_payments) (search snippet only; the page could not be scraped)

### Inferences
- The Instacart IDP model is the best design blueprint:
  - an API call with a list of ingredients returns a hosted, shoppable list URL;
  - the retailer handles matching;
  - affiliate commission flows to the developer.
- FIU plays that role in NL.
- There is no evidence of Instacart operating in the EU. See Gaps.

### Gaps
- Instacart IDP's country availability and commission rate were not confirmed from the docs. The scrape failed. It is believed to be US and Canada only.
- Chicory, Shoppable, Flavorwiki, Kitchen Stories, Rezeptwelt, Shopmium and Datablend: not researched (budget). I found no evidence of any NL supermarket integration through them.

## 7. Product data: matching ingredients to supermarket SKUs/EAN

### Takeaway
Open Food Facts is free for commercial use under the ODbL, with share-alike obligations for the database itself. It is a usable base for EAN-level nutrition data. Retailer-specific product IDs still have to come from the retailer or partner. The unofficial Picnic API supports lookup by GTIN.

### Cited Findings
- **Open Food Facts licensing:** the database is available under the Open Database License (ODbL). The licences "authorize the use and reproduction of the content for all purposes, including commercial use, under certain conditions" — [OFF terms of use](https://world.openfoodfacts.org/terms-of-use); [OFF data](https://world.openfoodfacts.org/data); [OFF licence guide](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/)
- **Picnic GTIN lookup:** the Picnic (unofficial) API can resolve a GTIN (8/12/13/14 digits, valid check digit) to a Picnic product — [Home Assistant docs](https://www.home-assistant.io/actions/picnic.add_product/)
- **FIU matching:** FIU matches on brand, product properties, price and quantity — [Emerce](https://www.emerce.nl/wire/food-influencers-united-plaatst-jumbos-bestelknop-populaire-foodblogs)
- **NEVO:** the Dutch food composition table (RIVM) is available as a structured data source (seen as a data provider during research; the licence was not checked).

### Inferences
- **Practical architecture:**
  - Keep generic ingredients in the app's own database, with NEVO or Open Food Facts nutrition data.
  - Hand the list to a partner (FIU) for SKU matching.
  - Or keep a hand-curated "generic ingredient → retailer product ID / EAN" table for the ~300 products in the menu engine. This is feasible at that scale.
- **ODbL share-alike:** this applies if you publish a derived database, not if you only use the data inside the app.

### Gaps
- GS1 Nederland data-access terms, Questionmark/Superwijzer licensing, and NEVO licence terms were not researched.

## 8. Commission benchmarks and ranking by NL launch potential

### Takeaway
Grocery affiliate pays mainly fixed CPA for new customers; recurring percentage commission is rare. Picnic's published €3–€25 per new customer plus €1 per recipe order is the only Dutch grocery rate found publicly. AH and PLUS rates are hidden behind network logins.

### Cited Findings
- **Picnic:** up to €25+ per new family customer with a recipe order, plus €1 per recurring recipe order. Cookie 30 days (NL) — [Awin Picnic NL](https://ui.awin.com/merchant-profile/102995)
- **PLUS:** Awin, 7-day cookie, rate not public — [Awin PLUS](https://ui.awin.com/merchant-profile/12479)
- **AH:** Partnerize, rate not public — [Partnerize AH](https://join.partnerize.com/albertheijn/en)
- **Instacart:** pays IDP partners through Impact, rate not retrieved — [Instacart docs](https://docs.instacart.com/developer_platform_api/guide/concepts/launch_activities/conversions_and_payments)

### Inferences
**Ranking for an NL launch (the author's judgement, based on the above):**

1. **FIU / Zesty partnership (AH + Jumbo):**
   - It is the only route found that gives real "whole list into basket" at the two largest Dutch chains, with ~90% of independent recipe traffic already connected and commercial settlement built in.
   - Action: email or call FIU for a partner/API conversation about multi-recipe weekly baskets.
   - Effort: medium. Potential: highest.
2. **Picnic Awin affiliate (click-out):**
   - Instant, self-service and transparent fixed CPA (€25+ per family plus €1 recurring). Its family/meal-planning audience fits.
   - Limits: users must add products themselves, unless Picnic grants a partner deep link. Only in-area postcodes are paid.
   - Action: join now. In parallel, ask the Picnic affiliate manager about a "recipe/list deep link".
3. **AH Partnerize affiliate:**
   - Click-out to ah.nl for the largest audience. Terms are unknown until approved.
   - Apply in parallel with Picnic.
4. **PLUS Awin affiliate:**
   - Easy add-on, but only a 7-day cookie and approval after delivery and payment. Low expected revenue.
5. **Unofficial Picnic API basket fill:**
   - Technically works today (bulk add, EAN lookup).
   - Fragile, credential handling, and likely terms-of-service risk.
   - Use only as an opt-in power-user beta, or not at all, in a commercial product.
6. **Belgium, Collect&Go via SmartWithFood:**
   - Best Belgian route, at phase 2.
7. **Whisk/Samsung Food and Instacart:**
   - Not available in NL/BE. Use as UX benchmarks only.

**Fallback that always works:** a nicely formatted shopping list (copy, print or PDF, grouped by aisle), plus affiliate click-outs per supermarket. This removes dependency on any one retailer.

### Gaps
- No public commission data for AH, Jumbo, PLUS or Crisp. No public FIU publisher revenue share.
- Amazon Fresh does not operate in NL; not researched further.

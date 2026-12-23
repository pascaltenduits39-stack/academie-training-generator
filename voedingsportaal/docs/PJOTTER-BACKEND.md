# Voedingsportaal: technische overdracht voor de backend

Voor: Pjotter (backend). Opdrachtgever: Pascal (Academie Overgewicht).
Stand: 23 december 2026, commit `527c7a8`. Vervangt de backendparagrafen in `ARCHITECTUUR.md` (§4–6) en de techniek in `SUPERMARKT-ROUTE.md`; die twee blijven staan als achtergrond.

---

## 1. Samenvatting voor Pascal

- De rekenmotor (menu's, porties, boodschappenlijst) is af, getest en draait zonder server. Die blijft het hart; de backend bouwt eromheen en verandert de rekenregels niet.
- De Academie-editie kan nu al live als losse website met een link vanuit Skool. Daar is geen backend voor nodig, en dat is de veiligste start: alle gegevens blijven op de telefoon van het lid.
- Voor coaches, diëtisten en sportscholen is wél een backend nodig: inloggen met een link per e-mail, per organisatie gescheiden klanten, eigen logo, abonnementen via Mollie, en een echte koppeling tussen coach en klant in plaats van de kopieercode.
- Gewicht, doelen en allergieën zijn gezondheidsgegevens. Daarom: hosting in de EU, een apart toestemmingsvinkje, een DPIA, verwerkersovereenkomsten en nooit gezondheidsgegevens in statistieken, logbestanden of links naar supermarkten.
- Het mandje gaat in drie stappen: (a) lijst en PDF (bestaat al), (b) doorkliklinks met affiliatecode (Picnic via Awin, AH via Partnerize), (c) een echt gevuld mandje via een partner (FIU voor AH en Jumbo, Picnic alleen met afspraak). Geen trucs met wachtwoorden van klanten.
- Schatting: 170 tot 240 uur tot een verkoopbare versie voor tien pilotcoaches (MVP plus beta), daarna 80 tot 120 uur voor studio's en white-label.
- Onderaan staan de open vragen waar Pjotter een besluit van Pascal nodig heeft (§12.2).

---

## 2. Huidige architectuur

### 2.1 Bestanden

| Bestand | Rol | Draait in |
|---|---|---|
| `js/products.js` | Samengestelde basislijst (~290 producten), `deriveFlags`, `addProduct`, `VP.P`, `VP.AISLES`, `VP.CATS` | browser én Node |
| `js/nevo.js` | Gegenereerd uit NEVO 2025/9.0 door `tools/nevo-build.py` (2.213 producten na ontdubbeling, id `n<NEVO-code>`, veld `nv: 1`). Niet met de hand bewerken | browser én Node |
| `js/engine.js` | Pure rekenmotor zonder DOM: `VP.engine` | browser én Node |
| `js/app.js` | Interface, staat `S`, `localStorage`, coachmodus, koppelcode, mandje-demo | alleen browser |
| `js/pdf.js` | `VP.pdf.maak(jsPDF, data, wat)`; los van de pagina, ook in Node te draaien | browser (Node mogelijk) |
| `index.html` | Opmaak; editie via `?editie=academie` of `data-editie` | browser |
| `tools/build-academie.py` | Zet Academie-editie klaar als losse map (index.html + js/) voor statische hosting | build |
| `tools/nevo-build.py` | NEVO-csv → `js/nevo.js` | build |
| `tests/engine.test.js` | Willekeurige profielen (standaard 1.500), regressie op vlaggen, NEVO, `setAmount`. Exit-code 1 bij fout | CI |
| `tests/porties.audit.js` | Rapport van onrealistische porties per product (geen pass/fail) | handmatig/CI-rapport |

Laadvolgorde is verplicht: `products.js` → `nevo.js` → `engine.js` (→ `app.js`). `engine.js` pakt bij het laden `VP.P` en `VP.products` vast (regels 15–17); `nevo.js` voegt toe aan dezelfde array en hetzelfde object.

Gemeten op deze machine: `buildWeek` kost ~7 ms per week, een menu is ~5 kB JSON. `node tests/engine.test.js 300` geeft 151.501 controles, 0 fout.

### 2.2 Datastroom nu

```
Stap 1 doel ──► profiel p (kcal, kg, act, struct, wensen)        ┐
Stap 2 favorieten ──► p.fav / p.nooit / p.aanbevolen             │  alles in S, S in localStorage
Stap 3 E.buildWeek(p, p.salt, p.menu) ──► p.menu (7×maaltijden)  │  sleutel 'vp2' of 'vp2-academie'
       swap / setAmount / regenerate* muteren p.menu in place    │
Stap 4 E.shopping(p.menu, p) ──► lijst ──► PDF / kopiëren / demo │
Coach: profiel ──► code(p) = 'VP1.' + base64(JSON) ──► klant plakt ──► importCode()
```

Er is geen server, geen account en geen synchronisatie. Twee browsers = twee losse werelden.

### 2.3 Productvorm (één object per product)

```js
{ id, n /*naam*/, c /*categorie*/, r /*rollen*/, kc, p, k, v, f /*per 100 g*/,
  u /*gram per stuk, 0 = wegen*/, pk /*verpakking g*/, a /*afdeling*/, fl /*vlaggen*/,
  un /*stuknaam*/, mx /*max portie g, 0 = automatisch*/, dp /*vaste portie*/,
  prep /*'pan:10' | 'oven:15' | 'kook:8' | 'stoom:5' | 'wok:5' | 'rauw' | 'koud' | 'blik'*/,
  al /*zoekwoorden*/, nv /*1 = NEVO*/ }
```

| Veld | Waarden |
|---|---|
| `c` | `p` eiwit · `k` koolhydraat · `v` vet · `g` groente · `f` fruit · `x` saus/smaakmaker · `t` zoet beleg |
| `r` | tekenreeks uit `o` ontbijtbowl · `b` brood · `l` lunch · `d` diner · `s` tussendoor. Leeg = alleen opzoeken, komt nooit in een menu |
| `fl` | letters uit `MGVFXNBZEPYK`: M lactose · G gluten · V vlees/vis · F vis/schaaldier · X varken · N noten · B bewerkt · Z melkeiwit · E ei · P pinda · Y soja · K schaal-/schelpdier |

Id-schema's:
- basislijst: korte mnemonics (`kip`, `kwark`, `hav`, `vbrood`). Worden hard gebruikt in `STARTER`/`VEGA` (`engine.js:305–316`) en in `TEMPLATES` (`app.js:19–28`). Hernoemen = menu's en sjablonen breken.
- NEVO: `n` + NEVO-code (`n14` = Bloemkool rauw). Stabiel zolang RIVM de code niet hergebruikt.
- eigen producten: `'eigen-' + Date.now().toString(36)` (`app.js:663`). Alleen uniek per apparaat.

### 2.4 Profielvorm (`newProfile`, `app.js:30–35`)

```js
{ id, naam, kcal, kg /*STREEFgewicht, voor eiwit*/, act /*'1.2'|'1.4'|'1.6'|'2.1' = g eiwit per kg, géén PAL*/,
  struct: { o, l, d: bool, s: 0..3 },
  calc: { sex:'v'|'m', age, cm, kg /*HUIDIG gewicht*/, pal /*PAL 1.2–1.9*/, doel:'af'|'on'|'aan', tempo },
  wensen: { veg, nopork, nofish, lf, gf, mp, nf, pf, ef, sf, kf },
  fav:[], nooit:[], aanbevolen:[], variatie:'laag'|'normaal'|'hoog'|'vast', restjes, mee /*0–6*/,
  locks:{ doel, meals, wensen }, viaCoach, notitie, menu, have:{[id]:bool}, undos:[json…], salt, stale, kmode, template }
```

### 2.5 Menuvorm

```js
menu = [ /* 7 dagen */ [ /* maaltijden in volgorde van structure(prof) */
  { type:'Ontbijt'|'Lunch'|'Tussendoor'|'Diner', share /*0..1, som per dag = 1*/,
    style:'bowl'|'brood'|'warm'|'diner'|'snackP'|'snackV'|'snackK'|'rest',
    locked, copy /*kopie bij 'vast'*/, from /*dagindex bron van restje*/, fs /*vetschaal 0.5|1|1.8*/,
    items:[ { id, g /*gram*/, r:'P'|'K'|'', fix /*door gebruiker ingesteld*/ } ] } ] ]
```

Een menu bevat alleen id's en grammen. Voedingswaarden worden steeds opnieuw uit `VP.P` gelezen. Zie §5.4 voor wat dat betekent.

### 2.6 De pure engine (`VP.engine`)

Publieke functies (`engine.js:763–769`), gegroepeerd:

| Groep | Functies | Muteert? |
|---|---|---|
| Doelen | `targets(prof)`, `tdee(calc)`, `clampKcal`, `structure`, `struct`, `mealCount`, `fiberMax` | nee |
| Filter/score | `allowed(x, prof)`, `score(x)`, `coverage`, `autopick` | nee |
| Bouwen | `buildWeek(prof, salt, prev)`, `regenerateMeal`, `regenerateDay`, `syncVast`, `syncLeftovers` | `regenerate*`/`sync*` muteren `menu` |
| Bewerken | `swapItem`, `removeItem`, `replaceEverywhere`, `setAmount`, `fixDay`, `solve`, `balance` | ja, in place |
| Lezen | `totals`, `dayStatus`, `shopping`, `recipe`, `mealRole` | nee |
| Tekst/maat | `portion`, `measure`, `amountStep`, `plural`, `round`, `hardCap`, `search`, `matchScore`, `norm` | nee (maar cachet, zie §13) |

Kern van het rekenwerk:
1. `targets`: kcal geklemd op 1.200–4.000 (`clampKcal`), eiwit = `kg × act` maar maximaal 35% van kcal, vet 30%, koolhydraten vullen aan, vezels 30 g.
2. `structure`: maaltijden aan/uit + 0–3 tussendoortjes → lijst `[type, share]` met genormaliseerde aandelen (`BASE_SHARE`).
3. `buildMeal` → `choose`: eerst favorieten/aanbevolen (`preferred`), anders `starters` (vaste basislijst per rol), anders best scorende. NEVO-producten alleen als ze favoriet of aanbevolen zijn (`pool`, regel 300). Lekkernijen max 1 per dag en 3 per week (`TREAT_WEEK`); eieren max 4, tonijn max 2, ander eiwit max 5 maaltijden per week.
4. `solve`: per maaltijd een 2×2-stelsel (eiwitbron `r:'P'` en koolhydraatbron `r:'K'`) zodat kcal én eiwit kloppen, begrensd door `minG`/`maxG`, daarna vet als buffer.
5. `balance`: verdeelt wat een maaltijd mist over de vrije maaltijden van die dag (4 rondes), stuurt vet (`m.fs`) en knipt vezels boven `fiberMax`.
6. Deterministisch: geen `Math.random` of `Date` in engine of products. Dezelfde invoer (profiel, `salt`, `prev`, productdatabase) geeft byte-gelijk dezelfde week. Variatie komt uit `seedFor(prof, type, d, i, salt)`; de app verhoogt `p.salt` bij elke "opnieuw" (`app.js:693–695`, bijv. `++p.salt * 7 + 1`).

Belangrijke invarianten die de backend moet respecteren:
- Porties zijn altijd grammen (`it.g`), geheel, > 0. Stukproducten (`x.u > 0`) altijd een veelvoud van `x.u` (`round`, regel 371).
- Weergave in keukenmaten is ¼-, ½- of hele stappen (`roundQ`, regel 170), alleen tekst. Rekenen gebeurt nooit op de afgeronde tekst.
- `setAmount` zet `it.fix = true`; `solve` en `balance` blijven daarna van dat item af. `swapItem` haalt `fix` weg. `fixDay` respecteert `fix`.
- `variatie: 'vast'`: alle maaltijden behalve diner en restjeslunch worden kopieën (`copy: true`) van de bron-dag; elke bewerking roept `syncVast` aan.
- `restjes`: lunch op dag d krijgt `style: 'rest'` en een kopie van het diner van dag d−1 (`syncLeftovers`). Zelf aanpassen maakt er `style: 'warm'` van.
- `locked` maaltijden overleven `buildWeek(prof, salt, prev)` alleen als dezelfde index hetzelfde type heeft (regel 561–562).

---

## 3. Doelarchitectuur

### 3.1 Keuze

| Laag | Keuze | Waarom |
|---|---|---|
| Database + auth | **Supabase, regio Frankfurt (eu-central-1)**, Pro-plan | Postgres met Row Level Security, magic link ingebouwd, back-ups, snel te bouwen. Alles is gewone Postgres: verhuizen naar eigen Postgres kan later |
| API met engine | **Kleine Node-service (Fastify, TypeScript) op Hetzner (Falkenstein/Neurenberg)** in Docker | Draait `engine.js` ongewijzigd, houdt zware of gevoelige logica server-side, eigen rate limiting. Geen Edge Functions voor gezondheidsdata tenzij de EU-regio vastgezet is |
| Frontend | Huidige `index.html`/`app.js` doorontwikkelen tot PWA, statisch op Cloudflare Pages of Netlify | Geen build-stap nodig nu; later Vite als het groeit |
| E-mail | Postmark of Brevo (EU-dataverwerking checken), eigen domein met SPF/DKIM/DMARC | Magic links moeten aankomen |
| Betalen | Mollie (NL, SEPA-incasso, iDEAL) | Zie §10 |
| Analytics | Plausible (EU) of zelf gehoste Umami, zonder cookies | Geen banner nodig, geen gezondheidsdata |
| Monitoring | Sentry (EU-regio) met scrubbing, Better Stack of UptimeRobot | §11 |

Alternatief zonder Supabase: Postgres 16 op Hetzner + dezelfde Node-API + eigen magic link (token-tabel, zie §8). Meer werk (±30 uur), wel volledig eigen beheer. Beslispunt voor Pascal (§12.2).

```
 Klant-PWA (eigen domein)        Coach-/studio-dashboard        Skool-les (alleen link)
        │  magic link                    │                              │
        └──────────────┬─────────────────┘                              │
                       ▼                                                ▼
             Supabase Auth (EU)  ◄── uitnodiging ── Node-API ◄── webhook Plug&Pay / Mollie
                       │                   │
            Postgres + RLS (EU) ◄──────────┘  engine.js + products.js + nevo.js (versie-gepind)
                       │
            RetailerAdapters (deeplink, Awin, later FIU / Picnic-partner)
```

### 3.2 Tenancy, rollen en rechten

```
organisation (coachpraktijk, diëtistenpraktijk, sportschool, 'Academie Overgewicht')
  └── memberships (user ↔ org, rol)
        owner     facturatie, branding, coaches beheren, alles zien
        coach     eigen klanten (en gedeelde klanten van de org als org.share_clients = true)
        assistant lezen + notities, geen doelen wijzigen (optioneel, later)
        client    alleen eigen profiel, menu's en lijsten
```

Regels:
- Een gebruiker kan in meerdere organisaties zitten (coach bij twee studio's; klant die van coach wisselt). Daarom rol op `memberships`, niet op `users`.
- Een klantprofiel (`client_profiles`) hoort bij precies één organisatie. Wisselt een klant van coach in een andere organisatie, dan komt er een nieuw profiel; het oude wordt na de bewaartermijn verwijderd of op verzoek meegenomen (export/import).
- Vergrendelingen (`locks.doel/meals/wensen`) worden server-side afgedwongen: een klant kan via de API geen veld wijzigen dat de coach vergrendeld heeft. Nu staat dat alleen in de interface (`bindGoal`, `app.js:146–147`) en zit het onbeveiligd in de koppelcode.
- Veiligheidsgrenzen (kcal-ondergrens, tempo, eiwit) staan in de server. Alleen een rol `coach` met een vinkje "professioneel begeleid" mag onder de standaardgrens, en de engine moet dat dan ook doen (nu niet, zie §13 punt 4).

### 3.3 White-label

`organisations.brand`: `{ name, logo_path, color_hex, support_email, pdf_footer }`.
- Kleur alleen `^#[0-9a-f]{6}$` (zoals `applyBrand`, `app.js:92`); contrastcheck (WCAG AA tegen wit) bij opslaan.
- Logo in Supabase Storage, bucket per organisatie, alleen PNG/SVG ≤ 200 kB; SVG saneren of omzetten naar PNG (SVG kan script bevatten).
- PDF-voet: "Gemaakt via {org} · bron o.a. NEVO 2025 (RIVM)". De bronvermelding mag de coach niet weghalen.
- Later: eigen subdomein per organisatie (`{slug}.voedingsportaal.nl`) via wildcard-certificaat. In v1 volstaat `app.domein.nl/o/{slug}`.

### 3.4 Koppeling coach ↔ klant (vervangt `VP1.`-code)

Nu: `code(p)` (`app.js:493–496`) is base64 van onversleutelde, niet-ondertekende JSON met naam, kcal, gewicht, wensen, notitie. Iedereen die de code ziet, ziet gezondheidsdata; de klant kan de vergrendelingen eruit halen.

Straks:
1. Coach maakt klant aan (alleen naam + e-mail, of alleen naam).
2. API maakt `invitations`-rij: `token` = 32 bytes random, in de database alleen `sha256(token)`, geldig 14 dagen, eenmalig.
3. Link: `https://app.domein.nl/i/{token}` (in e-mail, WhatsApp of QR). Het token bevat géén gegevens.
4. Klant opent link → toestemmingsscherm (§8.2) → magic link naar eigen e-mail → bij eerste login koppelt de API `user_id` aan `client_profiles.user_id` en zet `memberships(role='client')`.
5. Studio-variant: één QR per locatie (`invitations.kind = 'open'`, max N gebruiken, verloopdatum); klant vult zelf e-mail in.

De oude `VP1.`-import blijft in de Academie-editie werken zolang daar geen backend is, maar verdwijnt uit de coachversie.

---

## 4. Datamodel

Postgres 15 of hoger (Supabase-versie). Alle tabellen `id uuid primary key default gen_random_uuid()`, `created_at timestamptz default now()`, `updated_at` via trigger. Geldbedragen in centen (`integer`). Tijden in UTC.

### 4.1 Tabellen

```sql
-- organisaties en gebruikers -----------------------------------------------
create table organisations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9-]{3,40}$'),
  kind text not null check (kind in ('coach','dietist','studio','academie','keten')),
  name text not null,
  brand jsonb not null default '{}',             -- name, color_hex, logo_path, pdf_footer
  settings jsonb not null default '{}',          -- share_clients, default_template, allow_below_floor
  billing_status text not null default 'trial',  -- trial|active|past_due|canceled
  seat_limit int not null default 15,
  awin_clickref text unique,                      -- publieke, niet-persoonlijke code voor affiliate
  created_at timestamptz default now(), updated_at timestamptz default now(),
  deleted_at timestamptz
);

-- users = auth.users (Supabase). Eigen tabel alleen voor niet-gevoelige meta.
create table user_meta (
  user_id uuid primary key references auth.users on delete cascade,
  display_name text, locale text default 'nl-NL', last_seen_at timestamptz
);

create table memberships (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('owner','coach','assistant','client')),
  status text not null default 'active' check (status in ('invited','active','suspended')),
  unique (org_id, user_id, role)
);

create table invitations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations on delete cascade,
  client_profile_id uuid references client_profiles on delete cascade, -- null bij open QR
  created_by uuid not null references auth.users,
  token_hash bytea not null unique,           -- sha256(token); token zelf nooit opslaan
  kind text not null default 'personal' check (kind in ('personal','open')),
  max_uses int not null default 1, uses int not null default 0,
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

-- klantprofiel (gezondheidsdata) ---------------------------------------------
create table client_profiles (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations on delete cascade,
  coach_user_id uuid references auth.users,    -- verantwoordelijke coach
  user_id uuid references auth.users,          -- null tot de klant de uitnodiging accepteert
  display_name text not null,                  -- voornaam of bijnaam, geen achternaam nodig
  settings jsonb not null,                     -- struct, variatie, restjes, mee, wensen (zie 4.2)
  locks jsonb not null default '{"doel":false,"meals":false,"wensen":false}',
  coach_note text check (length(coach_note) <= 500),
  template_id text,
  health_enc bytea,                            -- versleuteld: calc {sex, age, cm, kg}, notities klant
  status text not null default 'active' check (status in ('active','paused','archived')),
  last_active_at timestamptz,
  created_at timestamptz default now(), updated_at timestamptz default now(),
  deleted_at timestamptz
);

create table goals (                           -- historie; actueel = hoogste valid_from
  id uuid primary key default gen_random_uuid(),
  client_profile_id uuid not null references client_profiles on delete cascade,
  kcal int not null check (kcal between 800 and 5000),
  target_kg numeric(5,1) check (target_kg between 35 and 250),
  protein_factor numeric(3,1) not null check (protein_factor in (1.2,1.4,1.6,2.1)), -- = profiel.act
  set_by uuid not null references auth.users,
  set_by_role text not null,                   -- 'coach'|'client'
  professional_override boolean not null default false,
  valid_from timestamptz not null default now()
);

create table product_prefs (                   -- favorieten, nooit, aanbevolen
  client_profile_id uuid not null references client_profiles on delete cascade,
  product_id text not null,                    -- 'kip' | 'n14' | 'eigen-<uuid>'
  kind text not null check (kind in ('fav','never','recommended')),
  set_by_role text not null,
  created_at timestamptz default now(),
  primary key (client_profile_id, product_id, kind)
);

create table custom_products (
  id text primary key check (id ~ '^eigen-[0-9a-f-]{36}$'), -- uuid, nooit hergebruiken
  org_id uuid not null references organisations on delete cascade,
  owner_user_id uuid references auth.users,    -- null = organisatiebreed (van de coach)
  scope text not null check (scope in ('private','org')),
  data jsonb not null,                         -- exact de productvorm uit §2.3
  superseded_by text references custom_products, -- bewerken = nieuwe rij, oude blijft voor oude menu's
  created_at timestamptz default now()
);

-- menu's en lijsten ---------------------------------------------------------
create table menus (
  id uuid primary key default gen_random_uuid(),
  client_profile_id uuid not null references client_profiles on delete cascade,
  week_start date not null,                    -- maandag
  revision int not null default 1,             -- optimistic locking
  engine_version text not null,                -- bijv. '2026.12.23-527c7a8'
  catalog_version text not null,               -- bijv. 'base-2026.12.23+nevo-2025.9.0'
  salt int not null default 0,
  input_snapshot jsonb not null,               -- profiel zoals de engine het kreeg (zonder calc/naam)
  menu jsonb not null,                         -- exact de menuvorm uit §2.5
  product_snapshot jsonb not null,             -- {id: {n,kc,p,k,v,f,u,un,pk,a,fl}} van gebruikte producten
  totals jsonb not null,                       -- per dag kc/p/k/v/f, voor coach-overzicht zonder engine
  status text not null default 'active' check (status in ('draft','active','archived')),
  created_by_role text not null,
  created_at timestamptz default now(), updated_at timestamptz default now(),
  unique (client_profile_id, week_start, status) deferrable
);

create table menu_undo (                       -- vervangt p.undos in localStorage, max 15 per menu
  menu_id uuid references menus on delete cascade, seq int, menu jsonb,
  primary key (menu_id, seq)
);

create table shopping_lists (
  id uuid primary key default gen_random_uuid(),
  menu_id uuid not null references menus on delete cascade,
  menu_revision int not null,
  items jsonb not null,                         -- [{id, g, packs, have}]
  have jsonb not null default '{}',             -- {productId: true}
  retailer text,                                -- 'picnic'|'ah'|'jumbo'|null
  created_at timestamptz default now()
);

-- toestemming, audit, events -------------------------------------------------
create table consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  org_id uuid references organisations,
  purpose text not null check (purpose in ('health_data','coach_access','marketing_email','terms')),
  text_version text not null,                   -- 'gezondheid-v1.0'
  text_hash text not null,                      -- sha256 van de getoonde tekst
  granted boolean not null,
  ip_hash text,                                 -- hmac(ip), geen ruw ip
  created_at timestamptz default now()
);                                              -- append-only: intrekken = nieuwe rij granted=false

create table audit_log (                        -- wie zag of wijzigde welke gezondheidsdata
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor_user_id uuid, actor_role text, org_id uuid,
  action text not null,                         -- 'profile.read','goal.update','export','delete',...
  subject_type text, subject_id uuid,
  meta jsonb                                    -- alleen veldnamen, nooit waarden
);

create table events (                           -- productanalytics, geen gezondheidsdata
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  org_id uuid,
  actor_hash text,                              -- hmac(user_id, roterende sleutel per maand)
  name text not null check (name in ('menu_created','menu_regenerated','swap','amount_set',
       'list_opened','list_pdf','retailer_click','invite_sent','invite_accepted','login')),
  props jsonb not null default '{}'             -- whitelist per event, zie 4.4
);

create table retailer_links (                   -- generiek product → winkelartikel
  product_id text not null,
  retailer text not null,                       -- 'ah'|'jumbo'|'picnic'|'plus'
  sku text, ean text, title text,
  pack_g int, pack_unit text,                   -- 'g'|'ml'|'stuk'
  units_per_pack int,
  price_cents int, price_checked_at timestamptz,
  search_term text not null,                    -- terugval als sku onbekend
  confidence smallint not null default 2,       -- 1 handmatig, 2 regel, 3 gok
  verified_by uuid, verified_at timestamptz,
  primary key (product_id, retailer)
);

create table affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  at timestamptz not null default now(),
  org_id uuid not null,
  retailer text not null, network text,         -- 'awin'|'partnerize'|null
  clickref text not null,                        -- = organisations.awin_clickref (+ korte random)
  list_id uuid,                                  -- geen user_id
  n_items int
);

create table subscriptions (                    -- §10
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organisations,
  plan text not null, seats int not null, interval text not null check (interval in ('month','year')),
  mollie_customer_id text, mollie_mandate_id text, mollie_subscription_id text,
  status text not null, trial_ends_at timestamptz, current_period_end timestamptz,
  created_at timestamptz default now()
);
create table webhook_inbox (                     -- idempotentie voor Mollie/Plug&Pay
  provider text, external_id text, received_at timestamptz default now(),
  processed_at timestamptz, payload jsonb,
  primary key (provider, external_id)
);
```

### 4.2 Wat waar staat (minimalisatie)

| Gegeven | Waar | Waarom zo |
|---|---|---|
| Caloriedoel, streefgewicht, eiwitfactor | `goals` (gewone kolommen, encryptie-at-rest van de schijf) | Engine en coach-overzicht hebben het nodig; historie voor de coach |
| Geslacht, leeftijd, lengte, huidig gewicht (`calc`) | `client_profiles.health_enc` (app-level encryptie) | Alleen nodig voor de TDEE-calculator. Optie: helemaal niet opslaan, alleen het resultaat (aanrader voor v1) |
| Wensen/allergieën | `client_profiles.settings.wensen` | Engine filtert erop; kan geloof verraden (geen varken) → telt als bijzonder gegeven |
| Screeningvragen (zwanger, eetstoornis, medicatie, <18) | **Niet opslaan.** Alleen `consents` met `purpose='terms'` en tekstversie van de poort | Ja/nee-poort, zie §8.6 |
| Naam | `display_name` (voornaam) | Achternaam is niet nodig |
| Menu | `menus.menu` | Bevat geen gewicht, wel kcal-doel impliciet → zelfde bescherming als profiel |
| Events/analytics | `events` | Alleen whitelist-props, gehashte actor |

App-level encryptie: `pgsodium`/Supabase Vault of in de Node-API met `libsodium` `crypto_secretbox`, sleutel per organisatie (DEK) versleuteld met een master key (KEK) uit de secret store. Verwijderen van een organisatie = DEK weggooien (crypto-shredding), ook in back-ups.

### 4.3 Row Level Security

Helperfuncties (security definer, `search_path` vastzetten):

```sql
create function app.is_member(o uuid, roles text[]) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships m
                 where m.org_id = o and m.user_id = auth.uid()
                   and m.status = 'active' and m.role = any(roles));
$$;

create function app.can_see_client(cp client_profiles) returns boolean
language sql stable security definer set search_path = public as $$
  select cp.user_id = auth.uid()
      or app.is_member(cp.org_id, array['owner'])
      or (app.is_member(cp.org_id, array['coach','assistant'])
          and (cp.coach_user_id = auth.uid()
               or coalesce((select (settings->>'share_clients')::boolean from organisations where id = cp.org_id), false)));
$$;
```

Policies (alles `enable row level security` + `force row level security`; standaard niets):

```sql
alter table client_profiles enable row level security;
create policy cp_select on client_profiles for select using (deleted_at is null and app.can_see_client(client_profiles));
create policy cp_update_coach on client_profiles for update
  using (app.is_member(org_id, array['owner','coach']) and app.can_see_client(client_profiles));
-- klant wijzigt eigen profiel alleen via de API (locks!), dus geen update-policy voor role client

create policy menus_rw on menus for all
  using (exists (select 1 from client_profiles cp where cp.id = menus.client_profile_id and app.can_see_client(cp)))
  with check (exists (select 1 from client_profiles cp where cp.id = menus.client_profile_id and app.can_see_client(cp)));

create policy goals_select on goals for select
  using (exists (select 1 from client_profiles cp where cp.id = goals.client_profile_id and app.can_see_client(cp)));
-- goals insert alleen via API (servicerol) zodat grenzen en locks gecontroleerd worden

create policy orgs_select on organisations for select using (app.is_member(id, array['owner','coach','assistant','client']));
create policy orgs_update on organisations for update using (app.is_member(id, array['owner']));

create policy cprod_select on custom_products for select
  using ((scope = 'org' and app.is_member(org_id, array['owner','coach','assistant','client']))
         or owner_user_id = auth.uid());

-- audit_log, events, consents, webhook_inbox, affiliate_clicks, subscriptions: geen policies
-- voor authenticated; alleen de servicerol (Node-API) schrijft en leest.
```

Regels voor de servicerol: de Node-API gebruikt de service key alleen in de server, nooit in de browser. Elke route die de servicerol gebruikt, controleert zelf `org_id` en rol en schrijft `audit_log`. Test RLS met pgTAP (§11): voor elke tabel een test "coach A ziet klant van coach B niet".

### 4.4 Events zonder gezondheidsdata

Whitelist per event, de rest wordt geweigerd (in de API, niet in de client):

```ts
const EVENT_PROPS = {
  menu_created:     ['variatie', 'n_meals', 'has_favs', 'restjes'],   // geen kcal, geen wensen
  menu_regenerated: ['scope'],                                         // 'meal'|'day'|'week'
  swap:             ['category'],                                      // 'p'|'k'|… geen product-id
  retailer_click:   ['retailer', 'n_items'],
  list_pdf:         [], login: ['method'], invite_sent: ['kind'], invite_accepted: [],
} as const;
```

Product-id's in events zijn verleidelijk ("welke producten worden het meest geswapt"), maar `lactosevrije kwark` verraadt een intolerantie. Aggregeer dat alleen server-side per organisatie met k ≥ 10 en zonder actor.

---

## 5. API-contract

REST + JSON onder `/v1`. Auth: `Authorization: Bearer <Supabase JWT>`. Organisatiecontext in het pad. Foutformaat altijd:

```json
{ "error": { "code": "locked_field", "message": "Je coach heeft je caloriedoel vastgezet.", "field": "kcal" } }
```

### 5.1 Endpoints

| Methode en pad | Wie | Doel |
|---|---|---|
| `POST /v1/auth/magic-link` | iedereen | `{email, redirect}` → altijd 202 (geen e-mail-enumeratie) |
| `GET /v1/me` | ingelogd | gebruiker, memberships, open toestemmingen |
| `POST /v1/consents` | ingelogd | `{purpose, text_version, granted}` |
| `GET /v1/catalog/version` | iedereen | `{catalog_version, engine_version, etag}` |
| `GET /v1/catalog/{version}.js` | iedereen | statisch, immutable, `Cache-Control: max-age=31536000` |
| `POST /v1/orgs` | ingelogd | organisatie + owner-membership + trial |
| `PATCH /v1/orgs/{org}` | owner | naam, branding, settings |
| `GET /v1/orgs/{org}/clients` | coach/owner | lijst met kerncijfers (geen calc) |
| `POST /v1/orgs/{org}/clients` | coach/owner | klant aanmaken (+ sjabloon) |
| `GET/PATCH /v1/clients/{id}` | coach/klant | profiel; locks afgedwongen |
| `POST /v1/clients/{id}/goals` | coach/klant | nieuw doel (grenzen server-side) |
| `PUT /v1/clients/{id}/prefs` | coach/klant | volledige set fav/never/recommended |
| `POST /v1/clients/{id}/invitations` | coach/owner | uitnodigingslink, `{url}` eenmalig in de response |
| `POST /v1/invitations/accept` | ingelogd | `{token}` → koppelen |
| `POST /v1/clients/{id}/menus` | coach/klant | nieuw weekmenu (server draait `buildWeek`) |
| `GET /v1/menus/{id}` | coach/klant | menu + snapshot |
| `POST /v1/menus/{id}/ops` | coach/klant | bewerking (swap, setAmount, regenerate, lock, remove, fixDay) |
| `PUT /v1/menus/{id}` | coach/klant | volledig menu opslaan dat de client al berekende (offline-modus), wordt gevalideerd |
| `GET /v1/menus/{id}/shopping-list` | coach/klant | lijst + `have` |
| `POST /v1/menus/{id}/pdf` | coach/klant | PDF (server-side met `pdf.js`) |
| `POST /v1/lists/{id}/retailer-link` | klant | `{retailer}` → `{url, disclosure}` (§7) |
| `POST /v1/clients/{id}/export` | klant/owner | AVG-export (JSON + PDF), §8.5 |
| `DELETE /v1/clients/{id}` | klant/owner | verwijderen, §8.5 |
| `POST /v1/webhooks/mollie` | Mollie | §10 |
| `POST /v1/webhooks/plugandpay` | Plug&Pay | §9 |

### 5.2 Voorbeeld: menu maken

```http
POST /v1/clients/7c1…/menus
Idempotency-Key: 5f0e2a8e-…
Content-Type: application/json

{ "week_start": "2027-01-04", "salt": 0, "keep_locked_from": "a91…" }
```

```json
201 Created
ETag: "menu-3b2…-r1"
{
  "id": "3b2…", "revision": 1, "week_start": "2027-01-04",
  "engine_version": "2026.12.23-527c7a8",
  "catalog_version": "base-2026.12.23+nevo-2025.9.0",
  "menu": [[{ "type": "Ontbijt", "share": 0.25, "style": "bowl", "locked": false,
              "items": [{ "id": "yog", "r": "P", "g": 450 }, { "id": "mues", "r": "K", "g": 30 }] }]],
  "totals": [{ "kc": 1792, "p": 104, "k": 190, "v": 61, "f": 41, "kcOff": false, "pLow": false }],
  "warnings": []
}
```

### 5.3 Voorbeeld: bewerking

Bewerkingen gaan als commando's, zodat server en client dezelfde enginefunctie aanroepen en de server kan controleren:

```http
POST /v1/menus/3b2…/ops
If-Match: "menu-3b2…-r4"
Idempotency-Key: 0c9…

{ "op": "swap", "d": 2, "mi": 1, "ii": 0, "new_id": "kalk", "mode": "k", "never_again": false }
```

| `op` | Enginefunctie | Extra velden |
|---|---|---|
| `swap` | `swapItem(menu,d,mi,ii,newId,mode,prof)` (+ `replaceEverywhere` bij `never_again`) | `new_id`, `mode: 'k'|'g'` |
| `remove` | `removeItem` | |
| `set_amount` | `setAmount(menu,d,mi,ii,g,prof)` | `g` |
| `reset_amount` | `delete fix` + `fixDay` | |
| `regenerate` | `regenerateMeal` / `regenerateDay` / `buildWeek(prof, salt, prev)` | `scope`, server bepaalt nieuwe `salt` |
| `lock` | `m.locked = !m.locked` | `value` |
| `fix_day` | `fixDay` | |
| `undo` | uit `menu_undo` | |

Antwoord: `200` met nieuwe `revision` en `ETag`, of `412 Precondition Failed` als een andere sessie (coach en klant tegelijk) het menu al wijzigde. De client haalt dan opnieuw op en toont "Je coach heeft je menu net aangepast".

Idempotentie: `Idempotency-Key` (uuid) verplicht op alle POST's die iets aanmaken of muteren. Tabel `idempotency(key, user_id, route, response_hash, response jsonb, created_at)`, 24 uur bewaren; zelfde key + andere body = `422`.

### 5.4 Versiebeheer van engine en productdatabase

Probleem: een menu bewaart alleen `{id, g}`. Verandert de kcal van `kwark` in een nieuwe catalogus, dan klopt een oud menu achteraf niet meer, en `buildWeek` met dezelfde seed geeft een ander menu. Verdwijnt een id, dan crasht `totals` (`P[it.id]` is `undefined`).

Afspraken:
1. **Engine-versie** = datum + git-sha (`2026.12.23-527c7a8`). Bundel `products.js`, `nevo.js` en `engine.js` als één artefact per versie (`catalog/2026.12.23-527c7a8/*.js`), immutable, met SHA-256 in een manifest. De server laadt per versie één instantie (zie §13 punt 1 voor isolatie).
2. **Catalogusversie** apart, want productdata verandert vaker dan rekenregels.
3. Bij opslaan schrijft de server `product_snapshot` (alleen de gebruikte producten, ~30–60 stuks) en `totals`. Oude menu's tonen en printen altijd uit de snapshot, nooit uit de live catalogus.
4. Bewerken van een oud menu = eerst migreren naar de huidige versie: alle id's moeten bestaan (anders vervangen via een `product_redirects(old_id, new_id)`-tabel), daarna `fixDay` per dag. Daarna nieuwe revisie met de nieuwe versies.
5. Id's worden nooit hergebruikt. Product weg = `retired: true` in de build (niet in menu-pool, wel opzoekbaar voor oude menu's) plus redirect.
6. Reproduceerbaarheid testen: CI bewaart 50 vaste profielen + salt en de resulterende `buildWeek`-JSON als golden files. Een PR die een golden file wijzigt, moet dat expliciet zeggen ("menu-uitkomst verandert") en de engine-versie ophogen.

### 5.5 Waar draait de engine

- **Interactief (klant tikt op −/+)**: in de browser, direct, zoals nu; de client stuurt daarna het `op`-commando. De server voert hetzelfde commando uit en slaat zijn eigen uitkomst op (bron van waarheid). Bij verschil (zou niet mogen, zelfde code en versie) wint de server en logt een `engine_divergence`-fout (zonder data) in Sentry.
- **Server-only**: menu aanmaken door coach, batch voor alle klanten van een studio, PDF, validatie van `PUT` uit offline-modus (`allowed` voor elk item, `g > 0`, aantal dagen/maaltijden = `structure(prof)`).
- Offline-modus (geen netwerk in de supermarkt): service worker cachet catalogus en laatste menu; mutaties in een wachtrij met `Idempotency-Key`, bij terugkomst afspelen met `If-Match`.

---

## 6. Productdatabase-pijplijn

### 6.1 Bronnen

| Bron | Bestand | Wie past aan |
|---|---|---|
| NEVO-online 2025/9.0 (RIVM) | `NEVO2025_v9.0.csv`, `NEVO2025_v9.0_Recepten_Recipes.csv` (scheidingsteken `|`) | niemand; alleen nieuwe RIVM-release |
| Samengestelde basislijst | `js/products.js` (`RAW`) | Pascal/diëtist via PR |
| Synoniemen | `ALIAS` (products.js), kolom 18, `SYN` (nevo-build.py), `QALIAS` (engine.js:253) | via PR, met zoektest |
| Vlaggen | handmatig in `RAW` + `deriveFlags` (`ALG`, products.js:370) + `own_flags`/`flags` (nevo-build.py:83–130) | via PR, met regressietest |
| Porties | `PORTIE`, `CAT_PORTIE` (engine.js:96–151) | via PR, `porties.audit.js` |
| Winkelkoppeling | `retailer_links` (database) | beheerscherm |

### 6.2 Build

```bash
# eenmalig per NEVO-release: csv's in data/nevo-2025-9.0/ (niet in git als RIVM dat vraagt)
python3 -I tools/nevo-build.py data/nevo-2025-9.0 js/nevo.js
node tests/engine.test.js 1500
node tests/porties.audit.js 40 > reports/porties.txt
python3 -I tools/build-academie.py dist/academie
```

Gewenste uitbreiding (Pjotter): `tools/catalog-build.mjs` die na de NEVO-build
1. `products.js` + `nevo.js` laadt en een `catalog.json` schrijft (genormaliseerd, één formaat), met `catalog_version`, aantal, SHA-256;
2. controleert: unieke id's, unieke namen, `kc > 0` voor alles met een rol, `pk > 0`, `fl` bevat alleen `[MGVFXNBZEPYK]`, `M ⇒ Z`, `F ⇒ V`, `X ⇒ V`, `P ⇒ N`, macro's ≤ 100 g, kcal ≈ 4p+4k+9v+2f (±35%, zoals de check bij eigen producten in `app.js:650–654`);
3. een diff maakt tegen de vorige catalogus: nieuwe/verdwenen id's, gewijzigde vlaggen (vooral vlaggen die verdwijnen: dat is een allergierisico), kcal-wijzigingen > 10%. Verdwenen vlaggen blokkeren de build tot iemand ze expliciet goedkeurt.

### 6.3 Vlaggen: principe en bekende fouten

Principe uit de build: bij twijfel een vlag zetten ("liever te vaak verbergen dan te weinig"). Daarom zijn valse positieven acceptabel maar wel hinderlijk; valse negatieven zijn een veiligheidsprobleem.

Gevonden bij deze review (gecontroleerd in Node):
- `tools/nevo-build.py:113` `PROC_WORD` bevat `ijs` zonder woordgrens. Daardoor krijgen **alle 31 NEVO-rijstproducten** vlag `B` (bewerkt), bijv. `n5` Witte rijst rauw. Gevolg: label "Bewerkt", score −4. Fix: `\bijs\b|ijs-|roomijs` zoals in `MILK`. Ook `vla` raakt `vlaai` (daar wel terecht bewerkt).
- `tools/nevo-build.py:69` `GLUTEN` bevat `(?<!zonne)bloem\b`; NEVO-naam "Kool bloem rauw" matcht. **Bloemkool rauw/gekookt (`n14`, `n15`) krijgen `G`** en verdwijnen voor glutenvrije gebruikers. Fix: `(?<!zonne)(?<!kool )bloem\b` of `bloem\b(?!kool)` plus regressietest.
- `n5609` Champignon gebakken zonder vet heeft `MGBZE`: komt via de NEVO-receptuur (recursieve `flags`). Handmatig nakijken; kandidaat voor een `OVERRIDE`-tabel in de build.
- NEVO-producten gaan niet door `deriveFlags`; alleen door de Python-regels. Twee regelsets die uit elkaar kunnen lopen. Advies: één bron (de Python-build) en `deriveFlags` alleen voor eigen producten.

### 6.4 Licentie en bronvermelding

- Vermeld in app, PDF en over-pagina: "NEVO-online versie 2025/9.0, RIVM, Bilthoven. Licentie CC BY 4.0." Afgeleide waarden (porties, menu-totalen) labelen als eigen berekening op basis van NEVO.
- RIVM schrijft elders dat gebruik "ongewijzigd" moet; wij schrijven namen uit ("Kwark magere" → "Magere kwark"). Schriftelijke bevestiging vragen via nevo@rivm.nl (actie Pascal). Bewaar die mail in de repository-documentatie.
- Open Food Facts (ODbL) alleen in een aparte tabel voor EAN-matching, nooit mengen met de NEVO-catalogus die we publiceren.

### 6.5 Update-proces

1. RIVM publiceert nieuwe NEVO → csv's ophalen → build → diff-rapport (§6.2).
2. Review door Pascal of diëtist van alle vlagwijzigingen en kcal-wijzigingen > 10%.
3. Nieuwe `catalog_version`; golden files bijwerken als menu's veranderen.
4. Deploy: nieuwe versie naast de oude, oude blijft beschikbaar voor bestaande menu's (§5.4).
5. Release-notitie voor coaches als iets zichtbaar verandert.

### 6.6 CI

```yaml
# .github/workflows/voedingsportaal.yml
name: voedingsportaal
on: [push, pull_request]
jobs:
  engine:
    runs-on: ubuntu-latest
    defaults: { run: { working-directory: voedingsportaal } }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: node tests/engine.test.js 1500          # faalt bij fout (exit 1)
      - run: node tests/porties.audit.js 40 | tee porties.txt
      - run: node tools/catalog-check.mjs              # nieuw: invarianten §6.2
      - run: node tests/golden.test.js                 # nieuw: reproduceerbaarheid §5.4
      - uses: actions/upload-artifact@v4
        with: { name: porties, path: voedingsportaal/porties.txt }
  api:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
      - run: supabase start && supabase db reset && supabase test db   # pgTAP RLS-tests
      - run: npm ci && npm test                                     # API-tests
```

`tests/engine.test.js` gebruikt een eigen LCG (`rnd = 7`), dus het is deterministisch; een fout is altijd reproduceerbaar.

---

## 7. Supermarktkoppeling

### 7.1 Abstractielaag

```ts
type Retailer = 'ah' | 'jumbo' | 'picnic' | 'plus';

interface ListLine { productId: string; grams: number; packsHint: number; }   // uit E.shopping()

interface RetailerMatch {
  productId: string;
  sku?: string; ean?: string; title?: string;
  packG: number; units: number;        // hoeveel verpakkingen
  priceCents?: number; priceCheckedAt?: string;
  searchUrl: string;                   // altijd aanwezig: terugval
  confidence: 1 | 2 | 3;
}

interface BasketResult {
  kind: 'deeplink' | 'search_links' | 'basket_url' | 'filled';
  url?: string;                         // één link (Awin/partner) of null
  lines: RetailerMatch[];
  disclosure: string;                   // "Via deze link ontvangt {org}/het portaal mogelijk een vergoeding."
}

interface RetailerAdapter {
  id: Retailer;
  capabilities(): { search: boolean; ean: boolean; basket: boolean; prices: boolean; affiliate: boolean };
  match(lines: ListLine[]): Promise<RetailerMatch[]>;       // via retailer_links, cache, dan zoekterm
  packSize(match: RetailerMatch, grams: number): number;    // hele verpakkingen
  createBasket(matches: RetailerMatch[], ctx: { orgClickref: string; listId: string }): Promise<BasketResult>;
}
```

Het menu en de engine weten niets van winkels. De adapter krijgt alleen product-id's en grammen, nooit profiel, doel of wensen.

### 7.2 Fasen

**(a) Lijst en PDF (bestaat).** `E.shopping` → `shopText` → PDF of klembord. Per afdeling in looproute-volgorde (`VP.AISLES`). Server-side hetzelfde met `pdf.js` in Node (`jspdf` als npm-pakket).

**(b) Affiliate-deeplinks met disclosure.**
- Picnic via Awin (programma 102995, cookie 30 dagen). Linkformaat:
  ```
  https://www.awin1.com/cread.php?awinmid=102995&awinaffid={PUBLISHER_ID}&clickref={org.awin_clickref}&clickref2={random8}&ued={encodeURIComponent(picnicUrl)}
  ```
  `clickref` = publieke code van de organisatie (nooit een klant-id, e-mail of iets over gezondheid). Zo kan per coach de opbrengst toegerekend en eventueel gedeeld worden. Er is geen officiële manier om het Picnic-mandje te vullen: de klant vult zelf. Vraag de Awin-programmamanager of een lijst-deeplink bestaat en of een bestelling via het portaal als "bestelling met recept" telt (actie Pascal).
- AH via Partnerize, PLUS via Awin (cookie 7 dagen): zelfde patroon. Zoeklinks per product als terugval, bijvoorbeeld `https://www.ah.nl/zoeken?query={term}` (formaten per winkel controleren en in de adapter vastleggen, niet hardcoden in de frontend).
- Disclosure verplicht (ACM): direct bij de knop, niet alleen in de voorwaarden: "Bestel je via deze link, dan krijgt {org} mogelijk een kleine vergoeding. Jij betaalt niets extra."
- Elke klik → `affiliate_clicks` (zonder user-id) en event `retailer_click`.
- Geen supermarktprijzen, productfoto's of logo's tonen zonder overeenkomst (databanken-/auteurs-/merkenrecht). Tekstlink "Bestel bij Picnic" mag.

**(c) Partner-API.**
- FIU/Zesty voor AH en Jumbo: echte mandjes, matching en afrekening bij FIU. Adapter stuurt een lijst (product-id + gram, of zoektermen + hoeveelheid) en krijgt een `basket_url`. Contract en API-formaat onbekend tot het gesprek (actie Pascal).
- Picnic-partnerschap: alleen met een schriftelijke afspraak. Als die er komt: OAuth of een door Picnic uitgegeven token, nooit wachtwoorden.
- Colruyt Collect&Go (België) later, zelfde interface.

### 7.3 Matching generiek → artikel

- Begin klein: alleen de producten die in menu's terechtkomen. Dat zijn de ~290 basislijstproducten plus NEVO-favorieten die vaker dan N keer gekozen worden (te meten met een aggregaat, niet per klant).
- `retailer_links` handmatig vullen voor de top-150 (confidence 1), de rest via zoekterm (`search_term`, confidence 3). Beheerscherm voor Pascal: product, winkel, EAN, titel, pakgrootte, "geverifieerd op".
- Pakgroottes: `x.pk` in de catalogus is een gemiddelde. Per winkel geldt `retailer_links.pack_g`. Aantal = `max(1, ceil(g / pack_g − 0.05))` (zelfde regel als `shopping`, engine.js:667). Stukproducten (eieren, fruit met `u ≥ 20`) in stuks → doosjes (`units_per_pack`, bijv. 6 of 10 eieren).
- Wat de klant al in huis heeft (`have`) gaat niet mee.
- Prijzen alleen uit een officiële feed of partner-API, met `price_checked_at`; ouder dan 7 dagen niet tonen.
- Caching: `match()`-resultaat per (catalog_version, retailer) in Redis of een Postgres-tabel, TTL 24 uur; zoek-URL's hoeven niet gecachet.

### 7.4 Wat we níet doen

- Geen onofficiële Picnic-API (`python-picnic-api` en varianten) in productie. De makers zeggen zelf "use at your own risk", het is in strijd met de voorwaarden, en het vraagt wachtwoorden of sessietokens van klanten. Een gelekte database zou dan toegang geven tot betaalgegevens en adressen van klanten. Hooguit een interne test met Pascals eigen account, nooit in de codebase van het product.
- Geen scraping van ah.nl/jumbo.com voor prijzen of foto's.
- Geen gezondheidsgegevens (doel, gewicht, wensen) in URL's, `clickref`, of naar een winkel/partner.
- Geen "allergeenvrij" naast een winkelartikel: het etiket van de fabrikant is leidend (EU 1169/2011). Toon bij actieve allergiefilters altijd "Controleer altijd het etiket."

---

## 8. Privacy en beveiliging

### 8.1 Rolverdeling AVG

- Organisatie (coach, studio) = verwerkingsverantwoordelijke voor haar klanten. Het portaal (bv. Pascals bv) = verwerker. Verwerkersovereenkomst als bijlage bij elk abonnement (accepteren bij aanmelden, versie opslaan in `consents` met `purpose='terms'`).
- De Academie-editie: Pascal is zelf verwerkingsverantwoordelijke.
- Gebruikt het portaal data voor eigen doelen (productverbetering met aggregaten), dan is het voor dat deel zelf verantwoordelijke: in de privacyverklaring zetten, of niet doen.
- Subverwerkers (lijst publiceren): Supabase (EU), Hetzner (DE), Postmark/Brevo, Mollie, Sentry (EU), Plausible (EU), Cloudflare (alleen statische bestanden). Supabase is een Amerikaans bedrijf: DPA + SCC's van Supabase opnemen en noemen in de DPIA.

### 8.2 Expliciete toestemming (art. 9(2)(a))

- Apart scherm vóór het eerste gezondheidsveld, niet vooraf aangevinkt, niet gebundeld met de algemene voorwaarden:
  "Ik geef toestemming dat {org} en het Voedingsportaal mijn caloriedoel, streefgewicht en voedingswensen of allergieën gebruiken om mijn weekmenu te maken. Ik kan dit altijd intrekken in Instellingen."
- Opslaan in `consents` met tekstversie en hash. Intrekken = even makkelijk (één knop) → profiel bevriezen, coach ziet "toestemming ingetrokken", data na 30 dagen verwijderd tenzij de klant opnieuw toestemt.
- Zonder toestemming werkt alleen de lokale modus (zoals de Academie-editie nu): niets naar de server.

### 8.3 DPIA

Vrijwel zeker verplicht (gezondheidsdata op schaal, nieuwe technologie, kwetsbare groep met mogelijk eetstoornisgeschiedenis). Pjotter levert de technische bijlage: datastromen (dit document §2–§7), maatregelen (§8.4–8.9), bewaartermijnen, subverwerkers. Pascal laat de DPIA afronden met een privacyjurist (§12.2).

### 8.4 Bewaartermijnen

| Gegeven | Termijn |
|---|---|
| Actief profiel, menu's | zolang het account actief is |
| Menu's ouder dan 12 maanden | archiveren, na 24 maanden verwijderen (coach kan export maken) |
| Inactief account (geen login) | na 12 maanden e-mail, na 13 maanden verwijderen |
| Opgezegde organisatie | 30 dagen inzage/export voor de owner, daarna verwijderen + crypto-shredding |
| `audit_log` | 24 maanden |
| `events` | 13 maanden, daarna alleen aggregaten |
| Back-ups | 30 dagen rollend |
| `consents` | zolang account + 5 jaar (bewijsplicht) |

Uitvoeren met een nachtelijke job (`pg_cron` of een cron in de Node-service), met eigen test.

### 8.5 Export en verwijdering

- `POST /v1/clients/{id}/export`: JSON (profiel, doelen-historie, prefs, menu's met snapshot, consents) + PDF van het laatste menu, als zip, link 24 uur geldig. Audit-log.
- `DELETE /v1/clients/{id}`: zachte verwijdering direct (`deleted_at`, niet meer zichtbaar), harde verwijdering na 7 dagen (herstel bij vergissing), inclusief Storage-bestanden. Back-ups lopen binnen 30 dagen vanzelf leeg; documenteer dat in de privacyverklaring.
- Klant verwijdert account terwijl coach nog betaalt: profiel weg, seat vrij.

### 8.6 Veiligheidspoort en minderjarigen

- Bij eerste start: "Ben je 18 jaar of ouder?", "Ben je zwanger of geef je borstvoeding?", "Heb je (gehad) een eetstoornis?", "Gebruik je medicijnen voor diabetes of GLP-1 (zoals Ozempic/Wegovy)?", "Heb je een nierziekte?". Elk 'ja' (of 'nee' bij 18+) → geen zelfstandig afvaltraject, doorverwijzing naar huisarts/diëtist, alleen onderhoud (zoals `tdee` nu al doet bij <18 en BMI < 18,5, `engine.js:76–80`).
- Antwoorden niet opslaan; alleen `consents(purpose='terms', text_version='poort-v1')` dat de poort doorlopen is. Een coach kan de poort voor een klant markeren als "professioneel begeleid" (`goals.professional_override`), met audit-log.
- Kinderen onder 16: geen account (AVG art. 8). 16–17: alleen onderhoud, geen tekort.
- Harde grenzen server-side: kcal 1.200 (v) / 1.500 (m) zonder override, tekort ≤ 25% en ≤ 1.000 kcal (zoals `tdee`), eiwit ≤ 35% van kcal (`targets`), streefgewicht niet onder BMI 18,5.

### 8.7 Logging zonder gezondheidsdata

- Request-logs: methode, route-template (`/v1/clients/:id`), status, duur, `org_id`, `request_id`. Geen body, geen querystring, geen e-mail.
- Pino met `redact: ['req.headers.authorization','req.body','*.kcal','*.kg','*.wensen','*.calc','*.email']`.
- Sentry: `sendDefaultPii: false`, `beforeSend` dat `request.data`, `extra` en breadcrumbs met URL-parameters leegt.
- Geen gezondheidsvelden in URL's (dus geen `?kcal=1600`), ook niet in de frontend-router.

### 8.8 Cookieloze analytics

Plausible of Umami, script alleen op marketingpagina's en optioneel in de app met alleen paginatitels (geen klant-id in pad: `/app/menu`, niet `/app/clients/7c1…/menu`). Geen Meta Pixel, Google Ads of Hotjar in de ingelogde omgeving. Productmetingen via eigen `events` (§4.4).

### 8.9 Technische maatregelen

| Onderwerp | Maatregel |
|---|---|
| Transport | HTTPS overal, HSTS (incl. preload na stabiel), TLS 1.2+ |
| At rest | Supabase/Hetzner schijfversleuteling + app-level encryptie voor `health_enc` (§4.2) |
| Secrets | Nooit in git. Supabase service key, Mollie key, Awin-id, encryptie-KEK in de secret store van het platform (Doppler, 1Password Secrets Automation of Hetzner + `sops`). Rotatie elk jaar en bij vertrek van iemand |
| Back-ups | Supabase PITR (Pro) of `pg_dump` elke nacht versleuteld naar een tweede EU-locatie (Hetzner Storage Box). Elk kwartaal een hersteltest, verslag in de repo |
| Rate limiting | Magic link: 5 per uur per e-mail en 20 per uur per IP. Uitnodiging accepteren: 10 per uur per IP. API algemeen: 120/min per gebruiker. Menu genereren: 30/min per gebruiker (engine kost CPU) |
| Auth | Magic link 15 min geldig, eenmalig. Sessie: JWT 1 uur + refresh token 30 dagen, roteren. Coaches/owners: optioneel TOTP (verplicht voor owners vanaf studio-plan) |
| OWASP | Broken access control: RLS + API-checks + tests. Injectie: alleen parameterized queries. XSS: alles door `esc()` (al consequent in `app.js`), CSP `default-src 'self'; script-src 'self'; img-src 'self' data: https://*.supabase.co; connect-src 'self' https://*.supabase.co https://plausible.io; frame-ancestors 'none'`. Google Fonts zelf hosten (map `fonts/` bestaat al) zodat er geen derde partij in de CSP hoeft. CSRF: Bearer-tokens, geen cookies voor de API. SSRF: geen door gebruikers opgegeven URL's ophalen (logo = upload, geen URL). Mass assignment: per route een zod-schema met whitelist. Bestanden: logo's alleen PNG, SVG omzetten |
| Afhankelijkheden | Dependabot/Renovate, `npm audit` in CI. `js/vendor/jspdf.umd.min.js` versie vastleggen en via npm laten bijwerken |
| Datalek | Procedure: binnen 24 uur intern, binnen 72 uur melding AP door de verantwoordelijke (de coach/org), wij informeren hen direct. Contactpersoon en sjabloon klaarzetten |
| Pentest | Externe check vóór de studio-fase (€1.500–4.000, zie rapport) |

---

## 9. Integratie met Skool en de Academie

- Skool kan geen eigen tools inbedden met gedeelde login en heeft geen SSO voor derden. Het portaal blijft een eigen domein; in de Skool-Classroom komt een link (en de lestekst in `skool/lestekst.md`).
- **Fase 0 (nu):** Academie-editie statisch hosten (`tools/build-academie.py dist/academie`, uploaden naar Cloudflare Pages). Geen login, geen server, data in `localStorage` (`vp2-academie`). Dat is privacytechnisch de lichtste vorm. Wel: privacyverklaring en disclaimers op de pagina, Plausible voor bezoeken.
- Nadeel fase 0: iedereen met de link kan het gebruiken. Acceptabel als bewijsfase. Wil Pascal het afschermen zonder backend, dan een simpele toegangscode in Cloudflare Access (e-mail-OTP, gratis tot 50 gebruikers) of een gedeeld wachtwoord via Netlify. Geen gezondheidsdata op de server, dus geen DPIA-last.
- **Fase 1 (met backend):** toegang via magic link. Toegangsrecht komt niet uit Skool maar uit de betaalprovider:
  - Betaalt het lidmaatschap via Plug&Pay: webhook of Zapier-zap "nieuwe/opgezegde abonnee" → `POST /v1/webhooks/plugandpay` → `memberships(role='client', org='academie')` aanmaken of op `suspended` zetten. Controleer in Plug&Pay welke events beschikbaar zijn en hoe ze ondertekend worden; zonder handtekening een geheim pad + gedeeld token + IP-filter gebruiken en elk event terugverifiëren via de Plug&Pay-API.
  - Betaalt het via Skool zelf: Skool Pro heeft een Zapier-trigger op nieuwe leden (volgens het onderzoek); zelfde webhook. Opzeggingen zijn daar minder betrouwbaar te volgen → elke maand een handmatige controlelijst of een "leden-code" die maandelijks wisselt.
- E-mailadres in Skool en in het portaal kunnen verschillen. Koppelen op e-mail met een "koppel je Academie-lidmaatschap"-stap (code uit de Skool-les) als terugval.
- Data uit de Academie-editie meenemen naar een account: knop "Bewaar mijn menu in mijn account" die `S` (alleen het actieve profiel) via `PUT` naar de server stuurt na toestemming. `load()` in `app.js` kan oude `v: 2`-staat al lezen; schrijf daar een importer voor met dezelfde schoonmaak (onbekende id's eruit, `struct` afleiden).

---

## 10. Betalingen en abonnementen

Prijsmodel komt uit het rapport (Coach Start €29 tot 15 klanten, Coach Pro €59 tot 50 met eigen logo, diëtist ~€24, studio €149–249 per locatie, jaar = 2 maanden gratis, 14 dagen proef met mandaat). Technisch:

1. **Aanmelden**: organisatie aanmaken → Mollie `customers.create` → eerste betaling `sequenceType: 'first'` (bijv. €0,01 iDEAL of kaart, terugboeken mag) om een SEPA-mandaat te krijgen. Controleer actuele Mollie-regels voor bedrag en methodes.
2. **Proef**: `subscriptions.create` met `startDate = vandaag + 14` en `interval: '1 month'` of `'12 months'`. Status `trial` in `organisations.billing_status`.
3. **Webhook** `POST /v1/webhooks/mollie`: Mollie stuurt alleen `id=tr_…`. Nooit de body vertrouwen: altijd `payments.get(id)` ophalen en daarop handelen. Idempotent via `webhook_inbox(provider, external_id)` met de combinatie payment-id + status. Altijd 200 terug (anders blijft Mollie herhalen), fouten zelf loggen en opnieuw verwerken.
4. **Statussen**: `paid` → `active`, `current_period_end` bijwerken. `failed`/`charged_back` → `past_due`, mail naar owner, 7 dagen grace; daarna alleen-lezen (klanten zien hun laatste menu, coach kan niets nieuws). Nooit klantdata wissen bij een mislukte betaling.
5. **Seats**: telt `client_profiles` met `status='active'` en `last_active_at` < 60 dagen. Boven de limiet: nieuwe klant aanmaken geblokkeerd met duidelijke melding; geen automatische meerprijs zonder bevestiging. Upgrade = nieuwe subscription, oude annuleren, pro rata via eenmalige betaling of tegoed (eenvoudig houden: upgrade per volgende periode, behalve als de coach direct wil).
6. **Klant betaalt zelf** (variant uit het rapport, consumentenprijs €7–10 met 30–50% voor de coach): pas in v1. Vraagt Mollie Connect of uitbetalingen aan coaches (en dus KYC en btw-administratie). Eerst handmatig per kwartaal uitbetalen op basis van een rapport.
7. **Facturen**: Mollie maakt geen facturen voor subscriptions. Koppel Moneybird of e-Boekhouden via API (factuur per betaling, btw 21%, KvK/btw-id van de organisatie, verlegde btw binnen de EU buiten NL). B2B-gegevens (bedrijfsnaam, btw-nummer, adres) in een aparte `billing_details`-tabel, niet in `brand`.
8. **Academie**: geen Mollie in het portaal; toegang via Plug&Pay/Skool (§9).

---

## 11. Teststrategie, monitoring, deploy

### 11.1 Tests

| Laag | Wat | Tool |
|---|---|---|
| Engine | bestaand `tests/engine.test.js` (eigenschappen), golden files (§5.4), vlaggen-regressie uitbreiden met bloemkool en rijst | Node, geen framework nodig |
| Catalogus | invarianten en diff (§6.2) | `tools/catalog-check.mjs` |
| Database | RLS per tabel: coach A ↔ coach B, klant ↔ andere klant, ingetrokken membership, verwijderde org | pgTAP via `supabase test db` |
| API | contracttests per endpoint, locks, grenzen, idempotentie, `If-Match`, webhook-herhalingen | Vitest + supertest, testcontainers |
| Privacy | test die faalt als een log-regel of event een verboden veld bevat (`kcal`, `kg`, `wensen`, `@`) | Vitest, log-capture |
| E2E | klantflow 1→4, coachflow uitnodigen→accepteren→menu, offline swap → sync | Playwright, mobiel viewport |
| Belasting | 50 gelijktijdige `buildWeek` (engine is CPU-gebonden, ~7 ms) | k6 |

### 11.2 Monitoring

- Uptime: `GET /healthz` (geen DB) en `/readyz` (DB + catalogus geladen) elke minuut.
- Sentry (EU) met scrubbing, release = engine-versie.
- Metingen (Prometheus of Better Stack): p95 latency per route, enginetijd, aantal `412`'s, webhookfouten, mislukte magic links.
- Wekelijkse e-mail aan Pascal met aggregaten: actieve klanten, menu's per week, klikken per winkel. Geen persoonsgegevens.

### 11.3 Omgevingen en deploy

| Omgeving | Doel | Data |
|---|---|---|
| `local` | `supabase start` + `npm run dev` | seed met nepklanten (zoals `freshState`) |
| `staging` | elke merge naar `main` | alleen synthetische data, nooit een kopie van productie |
| `production` | tag `v*` | echt |

- Database-migraties met `supabase db diff`/`migration new`, alleen vooruit, elke migratie omkeerbaar beschreven. Nooit handmatig in productie.
- Node-API als Docker-image, deploy met GitHub Actions naar Hetzner (Coolify of `docker compose` + Caddy voor TLS). Twee containers achter Caddy voor zero-downtime.
- Frontend: Cloudflare Pages, preview per PR.
- Feature flags (simpele tabel) voor winkeladapters, zodat een kapotte adapter uit kan zonder deploy.

---

## 12. Fasering en open vragen

### 12.1 Fasen en uren

| Fase | Periode | Inhoud | Uren |
|---|---|---|---|
| 0. Academie-editie live | nu – maart 2027 | statisch hosten, privacyverklaring + disclaimers, Plausible, CI met tests, fixes `nevo-build.py` (rijst, bloemkool), golden files, catalogusversie in de build, eigen fonts (geen Google Fonts) | 16–24 |
| 1. MVP-backend | maart – mei 2027 | Supabase-schema + RLS + pgTAP, magic link, organisaties/memberships, uitnodigingslink, profielen + doelen + prefs, menu-opslag met snapshot en revisies, ops-endpoint, engine-isolatie (§13.1), toestemming + veiligheidspoort, export/verwijderen, logging/Sentry, Mollie-trial + webhook, deploy | 110–150 |
| 2. Beta (10 pilotcoaches) | mei – juli 2027 | coachdashboard met klantoverzicht en weekbalken, sjablonen per organisatie, eigen producten per org, branding + logo, server-PDF, offline-wachtrij, Awin/Partnerize-links met disclosure, `retailer_links`-beheer (top-150), events + weekrapport, bewaartermijn-jobs, back-up-hersteltest | 60–90 |
| 3. v1 (studio's, diëtisten) | juli 2027 – maart 2028 | studio-plan met locaties en QR-aanmelding, seats en upgrades, facturatie-koppeling, TOTP voor owners, subdomeinen, FIU-adapter (na contract), klant-betaalt-zelf-variant, externe pentest-fixes, Plug&Pay/Skool-webhook voor Academie | 80–120 |

MVP + beta = 170–240 uur, binnen de 150–300 uur uit het rapport. Daarna 8–16 uur onderhoud per maand (catalogus, afhankelijkheden, support).

Beslismoment vóór fase 1 (uit het rapport): ≥ 40% van de Academie-leden maakt in week één een menu, en gebruikers zeggen minder op.

### 12.2 Open vragen voor Pascal

1. **Hosting**: Supabase (sneller, Amerikaans bedrijf met EU-regio en SCC's) of alles op Hetzner (volledig EU, ~30 uur extra)?
2. **TDEE-gegevens bewaren?** Alleen het berekende doel opslaan (aanrader) of ook leeftijd/lengte/gewicht voor voortgang?
3. **Gewichtsverloop** (wegen per week) in v1: ja (meer waarde voor coaches, meer gezondheidsdata) of later?
4. **Ondergrens met coach**: mag een coach onder 1.200 kcal gaan (de app staat nu 800 toe, de engine rekent toch met 1.200)? Advies: alleen diëtisten, met `professional_override` en audit-log.
5. **Wie is verantwoordelijke** voor de Academie-data: Pascal persoonlijk, of een bv? Bepaalt de naam in privacyverklaring en verwerkersovereenkomst.
6. **Betaalt de klant of de coach** in de pilot? Bepaalt of Mollie Connect nodig is.
7. **Plug&Pay of Skool-betaling** voor de Academie, en welke events zijn daar beschikbaar?
8. **Affiliate-opbrengst delen** met coaches (per `clickref`), en zo ja welk percentage?
9. **Domeinnaam en productnaam** (white-label hoofdmerk) voor e-mail, magic links en Awin-registratie.
10. **Wie valideert vlaggen en grenzen**: welke diëtist tekent de veiligheidsgrenzen en het allergie-diffrapport af?
11. **"Vast" als variatie** voor coaches: de coach-editor en de koppelcode kennen alleen laag/normaal/hoog (`app.js:508`, `app.js:559`). Moet een coach "elke dag hetzelfde" kunnen voorschrijven?
12. **Eigen producten van een coach** delen met al zijn klanten (`scope='org'`) of alleen per klant?

---

## 13. Valkuilen en rare fratsen

Allemaal gezien in de huidige code (bestand:regel), met wat je ermee moet.

1. **Globale, muteerbare productlijst.** `products.js` en `nevo.js` schrijven naar `globalThis.VP`; `engine.js` pakt `VP.P`/`VP.products` bij laden vast (`engine.js:15–17`). `VP.addProduct` voegt toe aan dezelfde array (`products.js:397–403`). In een Node-server betekent dat: een eigen product van organisatie A staat daarna in `pool()` van organisatie B (`engine.js:300` filtert alleen NEVO op `nv`, eigen producten niet) en verschijnt in `search()`. Oplossing: kleine refactor naar een fabriek `createEngine({ products })` die per catalogusversie één basisinstantie maakt en per request een lichte overlay voor eigen producten; tot dan per request een `vm.createContext` of een workerpool zonder `addProduct` op de gedeelde instantie.
2. **Caches op id.** `portieCache` (`engine.js:180`) is een `Map` op `x.id` en wordt nooit geleegd. Een eigen product bewerken met hetzelfde id geeft de oude portie. `addProduct` negeert een bestaand id helemaal (`products.js:398`). Dus: id's nooit hergebruiken, bewerken = nieuw id (`superseded_by`). `idx` (`engine.js:220`) is op objectreferentie: veilig.
3. **Engine muteert in place.** `balance`, `solve`, `swapItem`, `setAmount`, `syncVast` wijzigen het menu dat je meegeeft, en `solve` zet ook `meal.fs`. Altijd `structuredClone(menu)` vóór een bewerking op de server, en het resultaat als nieuwe revisie opslaan.
4. **Twee kcal-grenzen.** De app staat een coach 800 kcal toe (`app.js:113`, `app.js:177`), maar `targets()` klemt altijd op 1.200–4.000 (`engine.js:275–276`). Een coach die 1.000 invult, ziet een menu van 1.200 kcal zonder melding. `KCAL_MIN` is ook voor mannen 1.200, terwijl `tdee` voor mannen 1.500 als ondergrens gebruikt (`engine.js:72`). Eén bron van waarheid maken (server), en de engine een expliciete `floor` laten accepteren.
5. **`act` is geen activiteitsfactor.** `prof.act` (`'1.2'…'2.1'`) is gram eiwit per kg streefgewicht (`engine.js:281`). De PAL voor calorieën zit in `calc.pal`. En `prof.kg` is het streefgewicht, `calc.kg` het huidige gewicht. Noem ze in de database `protein_factor`, `target_kg`, `current_kg`.
6. **Letters met dubbele betekenis.** Vlag `P` = pinda, maar item-rol `r: 'P'` = eiwitbron. Vlag `K` = schaaldieren, rol `r: 'K'` = koolhydraatbron, categorie `k` = koolhydraat. Nooit vlaggen en rollen in één veld of één regex mengen.
7. **Vlagvolgorde is niet vast.** NEVO-vlaggen staan in de volgorde `MGVFXNBZEPYK`, de basislijst heeft handmatige volgorde plus afgeleide letters achteraan (`'VXB'`, `'MZ'`). Altijd `includes`, nooit string-gelijkheid of sorteren op `fl`.
8. **`M` impliceert `Z`, `F` impliceert `V`, `X` impliceert `V`, `P` impliceert `N`.** De build en `deriveFlags` doen dit; eigen producten in `app.js:659–662` ook. Een backend-endpoint voor eigen producten moet dezelfde regels toepassen (gebruik `deriveFlags`), en altijd `B` zetten zoals de app doet.
9. **Vergrendelde maaltijd verdwijnt bij een andere structuur.** `buildWeek(prof, salt, prev)` houdt een `locked` maaltijd alleen als dezelfde index hetzelfde type heeft (`engine.js:561–562`). Wie van 1 naar 2 tussendoortjes gaat, verliest stil een bewaard diner (getest: Ontbijt,Lunch,Tussendoor,Diner → Ontbijt,Tussendoor,Lunch,Tussendoor,Diner, diner weg). Server: match op type + volgnummer binnen type, of waarschuw de gebruiker.
10. **Menu verwijst naar id's, niet naar waarden.** Zie §5.4. Bij een ontbrekend id gooit de app het hele menu weg (`app.js:76`), maar `p.undos` niet (`app.js:351`): ongedaan maken kan dan een menu terugzetten met een onbekend id en crashen op `P[it.id].c`.
11. **`salt` is staat.** Opnieuw genereren hangt af van `p.salt` en van de vorige week (`prev`). Je kunt een menu niet "opnieuw afleiden" uit profiel + seed na bewerkingen. Sla altijd de volledige menu-JSON op, `salt` alleen als hint.
12. **`variatie: 'vast'` raakt de hele week.** Elke bewerking aan een niet-diner op welke dag ook wordt via `syncVast` naar alle dagen gekopieerd (`engine.js:538–553`). Een `ops`-endpoint dat alleen dag `d` terugstuurt, mist wijzigingen; stuur altijd de hele week terug.
13. **Restjes koppelen dagen.** Een wijziging in het diner van dag d verandert de lunch van dag d+1 (`syncLeftovers`). Zelfde advies: hele week terug, en `from` is een dagindex, geen datum.
14. **Eigen-product-id's zijn niet uniek.** `'eigen-' + Date.now().toString(36)` (`app.js:663`). Twee apparaten, zelfde milliseconde of gewoon een import, geven botsingen. Server genereert `eigen-<uuid>`; bij import van lokale data id's hernummeren en menu's mee-hernummeren.
15. **Koppelcode is geen beveiliging.** `VP1.` + base64 (`app.js:495`) bevat naam, kcal, streefgewicht, wensen en notitie, onversleuteld en niet ondertekend; de klant kan `locks` aanpassen. Eigen producten van de coach in `aanbevolen` vallen bij de klant weg (`app.js:507`, filter op `P[id]`). `importCode` accepteert `variatie: 'vast'` niet (`app.js:508`). Niet nabouwen op de server; vervangen door §3.4.
16. **NEVO-ontdubbeling op naam.** `nevo.js` slaat een NEVO-product over als de basislijst dezelfde naam heeft (laatste regels van `nevo.js`). Hernoemt iemand een basisproduct, dan verschijnt er ineens een `n…`-product, en een basisproduct dat een NEVO-naam krijgt, laat een `n…`-id verdwijnen waar klanten favoriet op hebben. Naamwijzigingen in `products.js` via de catalogus-diff laten lopen.
17. **NEVO alleen als favoriet.** `pool()` laat `nv`-producten alleen toe als ze `preferred` zijn (`engine.js:300`). Een server-endpoint "beste producten voor klant" moet dezelfde regel houden, anders duiken 2.200 NEVO-producten op in basismenu's (getest in `engine.test.js`, "NEVO alleen als favoriet").
18. **Producten zonder rol.** `r: ''` betekent "alleen opzoeken". Zulke producten mogen nooit via `swap` of `PUT` in een menu komen (16 hebben `kc = 0`; `swapItem` in modus `'k'` deelt door `y.kc`, `engine.js:589`). Valideer `y.r` en `y.kc > 0` server-side.
19. **Grammen versus pakken.** `shopping` rondt af met `ceil(g / pk − 0.05)` (`engine.js:667`): tot 5% van een pak tekort wordt geaccepteerd. Mee-eters tellen alleen bij het diner (`engine.js:662`). `pk` is een gemiddelde; per winkel geldt `retailer_links.pack_g`.
20. **¼-afronding is alleen tekst.** `measure`/`unitText` geven "± 4 plakken" (`engine.js:197–202`); nooit terugrekenen naar grammen uit die tekst. Stukproducten zijn wél altijd hele stuks (`round`, `setAmount` met `x.u`).
21. **`setAmount` en `fix`.** Een item met `fix: true` wordt door `solve`/`balance` niet meer geschaald, ook niet na `fixDay`. Alleen `swapItem` of `reset_amount` haalt het weg. Een server die "porties opnieuw berekent" moet `fix` respecteren, anders zet je de handmatige keuze van de klant terug.
22. **Stale-vlag.** De app bouwt het menu pas opnieuw bij stap 3 als `p.stale` waar is (`app.js:128`). Op de server bestaat die vlag niet; een doelwijziging van de coach moet expliciet een nieuwe menurevisie (of een melding "menu verouderd") opleveren.
23. **`have` leeft langer dan het menu.** `p.have` is per product-id, niet per week (`app.js:699`). Kwark die vorige week "in huis" was, staat volgende week nog afgevinkt. In de database hoort `have` bij `shopping_lists`.
24. **localStorage-limiet.** `p.undos` bewaart tot 15 volledige menu's als JSON per profiel (`app.js:350`), en de coachversie heeft meerdere profielen. Bij ~5 MB faalt `save()` stil (`app.js:64`, lege catch). Op de server undo in een aparte tabel en beperken.
25. **Twee opslagsleutels.** `vp2` (winkelmandversie) en `vp2-academie` (`app.js:15`). Een importer moet beide herkennen, plus de oude `vp-state` (v1, `app.js:82`).
26. **Determinisme over platformen.** De engine gebruikt geen random of tijd; sorteren is stabiel in moderne engines. Toch is de server de bron van waarheid (zie §5.5), want afronding in `Math.pow` (alleen in `tdee`) en toekomstige wijzigingen kunnen verschillen geven.
27. **Vlagfouten in de NEVO-build.** Alle rijst `B` door `ijs` in `PROC_WORD` (`tools/nevo-build.py:113`); bloemkool `G` door `bloem\b` (`tools/nevo-build.py:69`); champignon gebakken zonder vet `MGBZE` via receptuur. Zie §6.3.
28. **Kleine rest.** `app.js:457` verwijst naar `docs/supermarkt-koppeling.md`, dat bestand heet `docs/SUPERMARKT-ROUTE.md`. `pdf.js` laat tekens buiten Latin-1 vallen (`veilig`), dus productnamen met bijzondere tekens worden in de PDF stil ingekort; met een ingebed lettertype oplossen als er ooit Turkse of Poolse namen bij komen. Google Fonts wordt extern geladen (`index.html`, `<link … fonts.googleapis.com>`): dat stuurt IP-adressen naar Google en past niet in een strikte CSP; de map `fonts/` is er al.

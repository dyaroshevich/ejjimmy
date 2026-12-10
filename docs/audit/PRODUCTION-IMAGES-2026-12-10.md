# Production images — inventory and scrape plan (2026-12-10)

Status: **inventory + plan. No production data changed.** All 79 `ejjimmy_solar_products`
rows have `images = []`, so every card on `/` and `/catalog` currently renders
`/assets/placeholder-solar.svg`. Detail pages (`/products/[id]`, `/systems/[id]`)
render no product image at all.

Site: `https://ej-jimmy.vercel.app` · Supabase `gfdbmxhtvhivoztgckit` · table `ejjimmy_solar_products`.

Companion CSV with one row per product: `docs/audit/PRODUCTION-IMAGE-TARGETS.csv`.

## 1. What production looks like now

| Page | Cards | Real images | Placeholders | Notes |
|---|---:|---:|---:|---|
| `/` (systems) | 8 | 0 | 8 | brand logo fallback only |
| `/catalog` | 12 | 0 | 12 | prices render, images do not |
| `/products/[id]` | — | 0 | — | **no image element in markup** |
| `/systems/[id]` | — | 0 | — | hero uses `/images/system-assembly.jpg`, not the product |
| `/blog` | 33 posts | 0 | 33 | `featured_image = null` on all rows |

Prices are present on all 79 rows (`original_price_thb` also set on all). One anomaly:
`SYS-14` (PPA) is priced `2.5` THB and renders as `฿3` — it is a per-kWh rate, not a
product price, and should not go through the product price formatter.

Russian text still reaches the browser on detail pages: `name`, `category` and
`description` for 19 names / 61 categories, and `description` + `specifications` on
all 79 rows contain Cyrillic.

## 2. What is already on disk (no scrape needed)

### Exact product photos — `public/content/products/**`

31 legacy SKUs, 213 files (`.webp` main + `gallery/N.webp`), plus `.png` twins.

| Product id | Local folder | Match |
|---|---|---|
| `INV-GW-5ES` | `goodwe-5kw-inverter` | exact |
| `BAT-SIG-10` | `sigen-battery-stack-10kwh` | exact |
| `BOS-METER-GM3K` | `smart-meter-goodwe-3ph` | exact |
| `CAB-MC4` | `mc4-connector-set` | exact |
| `MNT-CPAC` | `mounting-cpac` | exact |
| `INV-GW-10ET` | `goodwe-10kw-3phase` | near (10 kW, different series) |
| `BOS-METER-DTSU` | `smart-meter-huawei-1ph` | near (DTSU is 3-phase) |
| `CAB-PV6` | `solar-cable-4mm` | near (4 mm² vs 6 mm²) |
| `BOS-COMB-2S` | `combiner-box-dc-2string` | near (generic box) |

Rule: use **exact** matches only until someone eyeballs the near ones. A wrong photo
on a GoodWe/Huawei SKU is worse than a placeholder.

### Alternative source — `K:\code\Solar1EnergyKrabi\media-source`

736 images, already cut per SKU. Useful for parts that have no `public/content` folder:

- `inverters/`: goodwe-5kw, goodwe-10kw, huawei-100kw, solaredge-100kw
- `batteries/`: sigen 5/6/10/16/20/30 kWh
- `panels/`: jinko 630/635/715
- `accessories/`: combiner-box-dc-2string, mc4, mounting-cpac, mounting-metal-sheet,
  smart-meter-goodwe-3ph, smart-meter-huawei-1ph, solar-cable-4mm
- `chargers/`: ev-charger-12kw, ev-charger-25kw
- `systems/`: 19 system scenes (goodwe 5/10/20/30 kW, huawei 100/200/500 kW/1 MW,
  sigenergy 5–30 kWh, solaredge 100/200/500 kW/1 MW)

Same brand/model caveat applies — these are the *old* catalog SKUs, not the new 79.

### Own installation photos — `public/images/crew/` (12 real photos)

`batt-0584.jpg`, `crew-inverter.jpg`, `crew-paint.jpg`, `crew-portal.jpg`,
`crew-shirt.jpg`, `crew-shirtwide.jpg`, `crew-showroom.jpg`, `crew-smile.jpg`,
`eng-1518.jpg`, `roof-1103.jpg`, `roof-1904.jpg`, `sigen-batt.webp`.

Use these for **system hero cards** and `SYS-14` (PPA) — a real roof beats a render
and cannot be wrong about the brand.

### Blog covers — already in repo

`public/images/blog-covers/` (10) + `public/images/blog-fallbacks/` (4):
`abstract-energy.jpg`, `battery-wall.jpg`, `crew-install.jpg`, `engineer.jpg`,
`hex-cells.jpg`, `house-water.jpg`, `resort-panels.jpg`, `shop-day.jpg`, …
All 33 posts have `featured_image = null`; assigning from this set needs **no scrape**
and no external rights.

## 3. Systems (15) — priority order

These are Ejjimmy bundles (`brand = Ejjimmy Solar`, no `model`). A photo must show a
plausible bundle, not a single component.

| ID | Bundle | Use | P |
|---|---|---|---|
| SYS-01 | Deye SUN-5K-SG04LP1 + LVTOPSUN 5.12 kWh | render Deye+LVTOPSUN, or own photo `crew/batt-0584.jpg` | P0 |
| SYS-02 | Deye SUN-12K-SG04LP3 + Dyness DL5.0C | render, or own photo `crew/roof-1904.jpg` | P0 |
| SYS-03 | Deye SUN-16K-SG01LP1 + Dyness | render Deye 16K | P1 |
| SYS-04 | Huawei SUN2000-20KTL-M5 | render Huawei 20KTL-M5 | P0 |
| SYS-05 | Hoymiles HMS-2000-4T | render Hoymiles micro | P1 |
| SYS-06 | Enphase IQ8P | render Enphase IQ8P | P1 |
| SYS-07 | Huawei LUNA2000-10KW-C1 + 7-E1 | render Huawei LUNA, or own `crew/batt-0584.jpg` | P0 |
| SYS-08 | Thai-AgroTech / SUNTECH pump 750 W | pump photo + own plantation shot | P1 |
| SYS-09 | carport (no SKU) | real carport: own project or licensed stock | P1 |
| SYS-10 | floating PV (no SKU) | real floating PV: own project or licensed stock | P2 |
| SYS-11 | Deye 5–16K + ATS 100A | render Deye+ATS, or own island project | P2 |
| SYS-12 | Huawei SCharger-7KS / 22KT | render Huawei SCharger | P0 |
| SYS-13 | Huawei 50KTL-M3 / 150KTL + SmartLogger | render Huawei C&I | P2 |
| SYS-14 | PPA, rate 2.50–3.20 THB/kWh | own roof photo `crew/roof-1103.jpg` | P1 |
| SYS-15 | Huawei 30KTL-M3 + 48 panels | render Huawei 30KTL-M3 | P1 |

P0 = 5 systems (SYS-01, 02, 04, 07, 12) — covers the whole top of the landing page.

## 4. Parts (64)

Full list with model and local-asset column: `docs/audit/PRODUCTION-IMAGE-TARGETS.csv`.

Counts by category:

| Category | Rows | Local exact | Local near | Need scrape |
|---|---:|---:|---:|---:|
| Инвертор | 15 | 1 | 1 | 13 |
| Батарея | 8 | 1 | 0 | 7 |
| Панель | 7 | 0 | 0 | 7 |
| BOS | 16 | 1 | 2 | 13 |
| Крепёж | 8 | 1 | 0 | 7 |
| EV-зарядка | 6 | 0 | 0 | 6 |
| Кабель | 3 | 1 | 1 | 1 |
| Пумпа | 1 | 0 | 0 | 1 |
| **Total** | **64** | **5** | **4** | **55** |

P0 detail (visible on the first catalog screen): all 15 inverters, 8 batteries, 7 panels.
P1: BOS, EV. P2: mounting, cable, pump.

## 5. Scrape targets

78 of 79 rows carry `specifications.source_urls` (`SYS-10`, floating PV, has none).
They fall into three groups:

1. **Manufacturer product pages** — best for a clean front shot on white:
   `deyeinverter.com`, `huawei.com` (digitalpower), `goodwe.com`, `sigenergy.com`,
   `enphase.com`, `hoymiles.com`, `solisinverters.com`, `sungrowpower.com`,
   `jinkosolar.com`, `longi.com`, `trinasolar.com`, `aikosolar.com`, `ja-solar.com`,
   `bydbatterybox.com`, `dyness.com`, `lvtop sun`, `wallbox.com`, `autelenergy.com`,
   `abb.com`, `schneider-electric.com`, `tigoenergy.com`, `solaredge.com`.
2. **Thai retailers** — already in `source_urls`, have real in-stock photos and often a
   local price for cross-check: `thaiagrotech.com`, `saimaisolar.com`, `aspsolar.co.th`,
   `thaisolarsystem.com`, `supersolarz.com`, `ideasolarshop.com`, `kgsolar.com`,
   `capsolar.co.th`, `shop.sirichaielectric.com`.
3. **Own photo** — systems and PPA. Preferred whenever the bundle is ours.

Do not hotlink retailer images into production. Download, check brand/model matches the
row, then store locally under `public/content/products/<slug>/main.webp`.

## 6. File naming and wiring

Target layout (same as the existing legacy folders):

```
public/content/products/<slug>/main.webp         1200x1200, white bg
public/content/products/<slug>/gallery/1.webp    optional
```

`<slug>` = lowercase `id` or brand-model, e.g. `inv-deye-5`, `bat-hw-10c1`,
`pan-lon-585`.

Wiring options, cheapest first:

1. **No DB change**: add a `LOCAL_IMAGES: Record<string, string>` map in
   `src/lib/catalog.ts` and let `firstImage()` fall back to it before the placeholder.
   Works today, no service-role key needed.
2. **DB change**: fill `images` (array) on `ejjimmy_solar_products`. Blocked — the
   service-role key is hidden in Vercel and cannot be read.

Path 2 is where this ends up; path 1 unblocks the client demo now. Both go through
`firstImage()`, so the components do not need to change.

## 7. Code fixes this audit surfaced (separate from images)

1. `/products/[id]` renders **no product image**. Add a hero image block using
   `firstImage(product)` (already exists in `src/lib/catalog.ts`).
2. `displayNameTh()` is applied on `/` and `/catalog` but **not** on
   `/products/[id]` or `/systems/[id]` — that is why Russian titles reappear there.
3. `category` and `description` are raw Russian from the DB on all detail pages.
   Needs either translated columns or a `hasCyrillic()` guard + Thai fallback.
4. `SYS-14` price `2.5` is a THB/kWh rate, not a product price. Either exclude it from
   the price formatter or render "2.50–3.20 ฿/kWh".
5. 15 systems have `model = null`; cards fall back to brand only, so their alt text and
   filenames must be generated from `id`.

## 8. Recommended order of work

1. Wire the 5 exact local photos (inverters/battery/meter/MC4/CPAC) — ~30 min, no scrape.
2. Assign blog covers from `public/images/blog-covers/` to the 33 posts — no scrape.
3. Use own crew photos for SYS-01, 02, 07, 14.
4. Scrape P0 manufacturer shots: 14 inverters, 7 batteries, 7 panels.
5. Scrape P1 (BOS, EV), then P2 (mounting, cable, pump) — lowest visual impact.
6. Only then move everything from the code map into `images` in the DB.

## 9. Blockers

- `SUPABASE_SERVICE_ROLE_KEY` is `Hidden` in Vercel; no SQL backup and no `UPDATE`
  is possible from here. All DB writes wait on the owner.
- Vercel project has no Git link — every deploy is manual.
- Legal data (tax ID, address, phone) and `/privacy`, `/terms` remain placeholders;
  they are `noindex` and out of the sitemap.

# Lungs of Your City

One year of breathing your city's air — visualized as lungs filling with
dark air, measured in cigarettes and years of life.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy (Vercel)

```bash
npx vercel
```

Then set one environment variable in the Vercel dashboard:

- `NEXT_PUBLIC_SITE_URL` — your production URL (e.g. https://lungsofyourcity.com).
  Used for absolute OG image URLs.

## How it works

- `data/cities.json` — the entire dataset: 90 cities with annual mean PM2.5
  (µg/m³) and national life expectancy. **This file is the product.** To add a
  city, add a row.
- `components/LungsApp.jsx` — the whole UI (client component).
- `app/api/og/route.jsx` — dynamic share card. `?a=Delhi&b=Tokyo` renders the
  comparison as a 1200×630 image; `generateMetadata` in `app/page.jsx` wires it
  into link previews automatically.
- State lives in the URL (`?a=…&b=…`), so every comparison is a shareable link
  whose preview image shows that exact comparison.

## Data & method (also shown in-app under "sources & method")

- Annual PM2.5: WHO Ambient Air Quality Database + IQAir World Air Quality
  Report. Values in `cities.json` are curated approximations — verify against
  the latest reports before launch and update yearly.
- Cigarette equivalence: Berkeley Earth (22 µg/m³ ≈ 1 cigarette/day).
- Life-expectancy impact: AQLI, University of Chicago (~0.98 yrs per 10 µg/m³
  above the WHO guideline of 5).
- Life expectancy: UN World Population Prospects.

Deliberate choice: the tool uses **annual means, not live AQI** — the claims
(cigarettes/year, years of life) are annual claims, and live readings swing
wildly with seasons.

## Later upgrades

1. **Any city on Earth**: Open-Meteo Geocoding API (free, no key) to resolve
   city → lat/lon, then Open-Meteo Air Quality API historical daily PM2.5 →
   compute annual mean server-side, cache 24h (route handler + `revalidate`).
2. **"Right now" badge**: same API, current PM2.5, displayed as a secondary
   garnish — never as the driver of the main numbers.
3. Put your handle in the footer + OG card before launch.

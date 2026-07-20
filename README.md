# Civic Tools

A monorepo of small, single-purpose civic data tools, each deployed as its own
Vercel project.

| App | Path | What it is | Deploy |
|---|---|---|---|
| **Lungs of Your City** | [`apps/lungs`](apps/lungs) | Annual air-quality comparison between two cities, visualized as lungs filling with dark air. | city-lungs.vercel.app |
| **Bharat Nagar Ratings** | [`apps/futcard`](apps/futcard) | FIFA Ultimate Team-style civic rating cards for Indian cities, composited from public Government of India indices. | city-futcard.vercel.app |

Each app is an independent Next.js project with its own `package.json` — they
share nothing at build time, so they can be deployed, versioned, and scaled
separately.

## Run locally

```bash
cd apps/lungs && npm install && npm run dev     # http://localhost:3000
# or
cd apps/futcard && npm install && npm run dev    # http://localhost:3000
```

## Deploy (Vercel)

Each app is its own Vercel project pointed at this one repo, with **Root
Directory** set to the app's folder:

- `city-lungs` project → Root Directory: `apps/lungs`
- `city-futcard` project → Root Directory: `apps/futcard`

Set `NEXT_PUBLIC_SITE_URL` per project to that project's production URL (used
for absolute OG image URLs / metadata).

## Adding a new tool

1. `mkdir apps/<name>` and scaffold a self-contained Next.js app there (own
   `package.json`, `app/`, etc.) — copy the shape of `apps/lungs` or
   `apps/futcard`.
2. Add a row to the table above.
3. Create a new Vercel project with Root Directory `apps/<name>`.

# მზა · MZA

Next.js App Router site for **მზა** — Georgian café & restaurant in Tbilisi. Built with React Server Components; only the mobile nav header is a Client Component.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, philosophy, signature dishes, coffee, press, CTA |
| `/menu` | Seasonal menu |
| `/about` | Story, values, team, coffee program |
| `/contact` | Address, hours, map |

## RSC structure

- **Server Components** — all pages, footer, menu data (`src/lib/menu.ts`)
- **Client Component** — `SiteHeader` only (mobile menu + active route)

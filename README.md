# მზა · MZA

Next.js App Router site for **მზა** — Georgian café & restaurant in Tbilisi. Menu and contact settings are editable via Supabase + `/admin`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin: [http://localhost:3000/admin](http://localhost:3000/admin).

## Supabase setup (one-time)

1. Add env vars (already in `.env.local` locally; also set in Vercel):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
2. In Supabase SQL Editor, run:
   - `supabase/schema.sql`
   - `supabase/seed.sql`
3. **Authentication → Users → Add user** (email + password) for admin login.
4. Ensure Email provider is enabled under Authentication → Providers.

## Admin

| Route | Purpose |
| --- | --- |
| `/admin/login` | Sign in |
| `/admin` | Dashboard |
| `/admin/menu` | Edit menu sections/items |
| `/admin/settings` | Phone, address, hours, Facebook, map |

Public site falls back to static defaults if tables are empty or unreachable.

## Translations

1. Run `supabase/translations.sql` in the SQL Editor.
2. Edit copy at `/admin/translations` (textareas, grouped by page).
3. Use `*emphasized*` for italic highlights; `{year}` / `{address}` where noted.

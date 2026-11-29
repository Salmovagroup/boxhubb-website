# Boxhubb London website

Next.js website for Boxhubb London, a removals company covering Greater London.

Built by Salmova Group Ltd under agreement SG/BXH/2026/03.

## Running it

```bash
npm install
cp .env.example .env.local   # fill in the site URL and lead webhook
npm run dev                  # http://localhost:3000
npm run build && npm run check:content   # build, then check every page
```

## How it is organised

- **Design**: the approved lime and forest design from boxhubb.salmovagroup.com, in `app/globals.css`, `components/Header.tsx`, `components/Footer.tsx` and `components/Fab.tsx`.
- **Page plan**: `content/pages.json`, `blogs.json` and `faqs.json` are exports of the project Google Sheet. Meta titles, descriptions, H1s and H2 outlines all come from there.
- **Copy**: `content/services.ts`, `storage.ts`, `routes.ts`, `areas.ts` and `sectors.ts`.
- **Routes**: `app/[slug]` (services, storage, long distance routes, regional pages), `app/areas/[slug]` (areas and region hubs), `app/sectors/[slug]`, plus a folder for each core page.
- **Forms**: `components/QuoteForm.tsx` and `components/ContactForm.tsx` post to `app/api/lead/route.ts`.
- **SEO**: unique titles and descriptions, canonicals, JSON-LD on every page, `sitemap.xml` and `robots.txt`. `scripts/check-content.mjs` fails the build check on duplicate meta, missing H1 or schema, broken internal links or en and em dashes.

Facts still waiting for Boxhubb are listed in `CONTENT-TO-CONFIRM.md`.

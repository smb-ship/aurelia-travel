# Aurelia Travel — "Travel Beyond the Ordinary."

A premium travel brand and multi-page website built with **Astro, TypeScript and Tailwind CSS**.
It is a portfolio project: all prices, availability and enquiries are **demonstration data**.

## Quick start (details in `docs/WINDOWS-SETUP.md`)
```
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into /dist
npm run preview    # preview the production build
```

## Pages
Home · Destinations (search + region filter) · 11 destination detail pages · Stays (search + type/price filters) · 12 stay detail pages · Experiences (search + category filter) · Curated journeys (expandable itineraries) · About · Contact (validated form + confirmation) · Brand guidelines (`/brand`) · 404 · `sitemap-index.xml` · `robots.txt`.

## Folder structure
```
src/data/         All content: destinations, stays, experiences, journeys, inspiration, site settings
src/components/   Header, Footer, Logo, Scene, Card, FilterBar, Gallery, EnquiryForm, Newsletter, Icon, SectionHead
src/layouts/      Layout.astro (SEO, Open Graph, fonts, scripts)
src/pages/        One file per route; [slug].astro files generate detail pages from the data
src/scripts/      ui.ts (menu, reveal, lightbox) · filter.ts · forms.ts
src/styles/       global.css (Tailwind + brand component classes)
public/           favicon.svg, og.svg
docs/             Brand, content, Windows, deployment and Webflow guides
```

## Editing content
Open a file in `src/data/`, edit or add an entry, save. Pages, filters and detail routes update automatically. See `docs/CONTENT-GUIDE.md`.

## Images (drop-in photos)
Put photos in `public/images/<folder>/` named after the item's slug, e.g. `public/images/destinations/kyoto.jpg`. They appear automatically on every page that shows that item; no code changes. Folders: `destinations` (plus optional gallery `kyoto-1.jpg` … `kyoto-6.jpg`), `stays` (same), `experiences`, `journeys`, `site` (`hero.jpg`, `story.jpg`, `about.jpg`). Each folder has a `README.txt` listing exact file names, and `docs/PHOTO-CHECKLIST.md` lists everything. Items without a photo keep their illustration. Free sources: Unsplash, Pexels (check licences).

## Forms
Forms validate in the browser and show a confirmation. By default they run in **demo mode** (nothing is sent). To make them real, create a free Formspree form and put its URL in `.env` (see `.env.example`).

## Known limitations
- No real bookings, payments or live availability (by design).
- Placeholder illustrations instead of photography until you add photos.
- `og.svg` works for most previews, but some networks (e.g. Facebook, LinkedIn) require a PNG/JPG: replace with a 1200×630 PNG and update `image` in `Layout.astro`.
- Photos placed in `public/` are not auto-optimised; use `src/assets` with Astro's `<Image>` for that.
- This is an Astro site, not a native Webflow project (see `docs/WEBFLOW-MIGRATION.md`).

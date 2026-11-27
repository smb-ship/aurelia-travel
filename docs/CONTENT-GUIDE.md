# Content guide

All content is in `src/data/`. Each file exports an array; add an object to add a page.

| File | Creates |
|---|---|
| `destinations.ts` | Destination cards, `/destinations/<slug>` pages, filters by region |
| `stays.ts` | Stay cards, `/stays/<slug>` pages; `destination` must equal a destination `slug` |
| `experiences.ts` | Experience cards; `destination` links to that destination page |
| `journeys.ts` | Journey sections with itineraries on `/journeys` |
| `inspiration.ts` | Homepage "Travel inspiration" tiles |
| `site.ts` | Site name, tagline, navigation, demo note |

Key fields: `slug` (URL, lowercase-with-dashes, unique), `kind` (illustration style: dunes, mountains, coast, city, jungle, islands), `seed` (any number; changes the illustration), `photo` (optional real image path), `featured: true` (shows on homepage/featured areas).
Stay prices: `from` is a **sample** nightly USD rate; `band` is `$$$`, `$$$$` or `$$$$$`.

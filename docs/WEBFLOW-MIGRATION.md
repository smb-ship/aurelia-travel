# Webflow migration guide

**Important:** this project is an **Astro** website. It is *not* a native Webflow project and cannot be imported into Webflow. Webflow is a visual builder with its own hosting and CMS; the guide below explains how to recreate the same design and content there.

## 1. Recreate the design system
- **Variables / Style guide:** create colour variables (ivory, champagne, sand, gold, espresso, olive) from `docs/BRAND-GUIDELINES.md`.
- **Fonts:** add Cormorant Garamond and Inter via Site settings → Fonts (Google Fonts).
- **Classes:** create classes mirroring `src/styles/global.css`: `container-x`, `eyebrow`, `display`, `h2`, `lead`, `btn-primary`, `btn-gold`, `btn-ghost`, `chip`, `field`.
- Set body to ivory background, espresso text, Inter 17px.

## 2. Build the CMS (Collections)
| Webflow Collection | From | Fields |
|---|---|---|
| Destinations | `destinations.ts` | Name, Slug, Country, Region (Option), Tagline, Intro (Rich text), Best time, Highlights (Multi-reference or Rich text), Hero image, Gallery (Multi-image), Featured (Switch) |
| Stays | `stays.ts` | Name, Slug, Type (Option), Destination (Reference), Location, Price band (Option), Sample rate, Amenities (Multi-reference/text), Description, Images |
| Experiences | `experiences.ts` | Title, Category (Option), Destination (Reference), Duration, Summary, Image |
| Journeys | `journeys.ts` | Title, Destination (Reference), Days, Summary, Highlights, Itinerary (Rich text) |
Import the data through CSV (Collection → Import). Convert each TS array to a spreadsheet first.

## 3. Rebuild pages
- **Templates:** Destination, Stay pages = Collection Template pages bound to fields. "Related" and "Featured stays" = Collection Lists filtered by Region / Destination reference.
- **Listing pages:** Collection List + Finsweet *CMS Filter* (free) for search and chips, equivalent to `filter.ts`.
- **Nav:** Webflow Navbar with a mobile menu; **Reveal animations:** Interactions → "Scroll into view".
- **Gallery lightbox:** native Lightbox element.
- **Forms:** native Form block (name, email, destination select, dates, travellers, message) with Webflow's success state; newsletter as a second form.
- **SEO:** page and CMS template settings for titles, descriptions, Open Graph; sitemap is automatic.

## 4. Astro vs native Webflow
| | Astro (this project) | Native Webflow |
|---|---|---|
| Editing | Code and data files | Visual Designer + CMS Editor for clients |
| Content for clients | Needs a developer or a headless CMS | Non-technical editors can update |
| Performance | Static HTML, minimal JS | Good, but ships Webflow runtime JS |
| Hosting | Anywhere (Netlify, Vercel, …), free | Webflow hosting, paid plans |
| Forms | Self-wired (e.g. Formspree) | Built in |
| Customisation | Unlimited | Limited to Webflow's capabilities |
| Version control | Git | Site backups |
Use Astro when you want full control and speed; use Webflow when the client needs to edit visually. This portfolio shows both the brand system (portable) and engineering ability.

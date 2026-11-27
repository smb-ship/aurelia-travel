# Deployment guide

Before deploying, open `astro.config.mjs` and change `site` to your real URL (e.g. `https://www.yourdomain.com`). Save, then run `npm run build`.

## Option A: Netlify (easiest)
1. Run `npm run build`. A `dist` folder appears.
2. Go to https://app.netlify.com/drop and drag the `dist` folder onto the page. Done: you get a live URL.

## Option B: Vercel / Cloudflare Pages / Netlify via GitHub
1. Upload the project to a GitHub repository (do not upload `node_modules`).
2. Create a new project on the host and import the repository.
3. Settings: **Framework: Astro** · **Build command:** `npm run build` · **Output directory:** `dist`.
4. Deploy. Add your custom domain in the host's Domains settings.

## Real form submissions (optional)
Create a free form at formspree.io, copy the endpoint URL, and add it to the host's Environment Variables as `PUBLIC_ENQUIRY_ENDPOINT` (and `PUBLIC_NEWSLETTER_ENDPOINT`). Redeploy.

## After launch
Check `/sitemap-index.xml` and `/robots.txt` load; replace `og.svg` with a PNG; add real photos; run Lighthouse in Chrome DevTools.

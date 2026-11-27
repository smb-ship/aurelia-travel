import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// IMPORTANT: change `site` to your real domain before deploying (used for sitemap, canonical URLs, Open Graph).
export default defineConfig({
  site: 'https://aurelia-travel.example',
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
  prefetch: { prefetchAll: true },
});

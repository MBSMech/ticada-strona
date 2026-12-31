// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL i BASE_PATH ustawia workflow wersji testowej (GitHub Pages).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://ticada.pl',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  // CSS w samej stronie: stara strona z pamięci przeglądarki nie traci wyglądu po publikacji.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
});

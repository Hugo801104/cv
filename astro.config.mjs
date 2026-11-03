// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse publique : https://hugo801104.github.io/cv/
// Si le dépôt est renommé, changer `base` (nom du dépôt) ici.
export default defineConfig({
  site: 'https://hugo801104.github.io',
  base: '/cv',
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/og/') }),
  ],
  build: { inlineStylesheets: 'auto' },
});

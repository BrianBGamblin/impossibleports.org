import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://impossibleports.org',
  trailingSlash: 'always',
  integrations: [
    // /ports/ and the like only forward to the catalogue.
    sitemap({ filter: (page) => !/\/(ports|emulators|homebrew|independent)\/$/.test(page) }),
  ],
});

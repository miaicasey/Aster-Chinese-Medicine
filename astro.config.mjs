// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.asterchinesemedicine.com.au',
  trailingSlash: 'always',
  integrations: [sitemap()],
});

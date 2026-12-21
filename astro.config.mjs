import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://alessandro-leanza.github.io',
  output: 'static',
  integrations: [sitemap()],
  trailingSlash: 'always',
});

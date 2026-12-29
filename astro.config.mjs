import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.SITE_URL || 'https://roshaneataylor.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

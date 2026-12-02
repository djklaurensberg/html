// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://djklaurensberg.github.io/html/
// build.format "file" erzeugt tischtennis.html usw. – GitHub Pages liefert
// /html/tischtennis ohne Umleitung aus, die URLs bleiben wie bisher.
export default defineConfig({
  site: 'https://djklaurensberg.github.io',
  base: '/html',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});

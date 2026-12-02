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
  markdown: { syntaxHighlight: false }, // kein Shiki (inline styles, CSP-inkompatibel)
  // Content-Security-Policy als <meta>-Tag; Hashes für eingebettete Skripte/Styles erzeugt Astro selbst.
  // frame-ancestors und Sicherheits-Header lassen sich per <meta> bzw. auf GitHub Pages nicht setzen.
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        'upgrade-insecure-requests',
      ],
    },
  },
});

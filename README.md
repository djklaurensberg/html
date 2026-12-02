# DJK Laurensberg 1954 e.V. – Website

Statische Website mit [Astro](https://astro.build) und Tailwind CSS.
Live: https://djklaurensberg.github.io/html/

## Inhalte ändern

| Was | Wo |
|-----|----|
| Seiten (Texte, Trainingszeiten) | `src/pages/*.astro` (eine Datei je Seite) |
| E-Mail-Adressen, Navigation, myTischtennis-Saison | `src/lib/site.ts` |
| Bilder (werden beim Build automatisch verkleinert) | `src/assets/` |
| PDFs und Dateien, die unverändert ausgeliefert werden | `public/downloads/` |
| Farben | `src/styles/global.css` |

Die Saison im myTischtennis-Link (`MYTT_SAISON` in `src/lib/site.ts`) jedes Jahr anpassen.

## Lokal starten

Voraussetzung: Node.js 22 (`nvm use`).

```bash
npm ci            # einmalig: Pakete installieren
npm run dev       # Entwicklungsserver: http://localhost:4321/html/
npm run build     # Seite nach dist/ bauen
npm run preview   # gebaute Seite ansehen
```

## Veröffentlichen

Jeder Push auf `main` baut die Seite über GitHub Actions (`.github/workflows/static.yml`)
und veröffentlicht `dist/` auf GitHub Pages.

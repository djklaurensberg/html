/** Zentrale Vereinsdaten und Navigation. */

const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // "/html"

/** Interne URL mit Basis-Pfad: url('/') → "/html/", url('/turnen') → "/html/turnen". */
export function url(path: string): string {
  return path === '/' ? `${BASE}/` : `${BASE}${path}`;
}

/** Normalisierter Pfad der aktuellen Seite ohne Basis, ".html" und Schrägstrich am Ende. */
export function currentPath(pathname: string): string {
  let p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  p = p.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '');
  return p === '' ? '/' : p;
}

export const SITE = {
  name: 'DJK Laurensberg 1954 e.V.',
  title: 'DJK Laurensberg 1954 e.V. - Tischtennis & Turnen',
  description:
    'DJK Laurensberg 1954 e.V. - Ihr Verein für Tischtennis und Turnen. Tradition, Teamgeist und Sport seit 1954.',
};

export const MAIL = {
  verein: 'verein@djk-laurensberg.de',
  tischtennis: 'tischtennis@djk-laurensberg.de',
  turnen: 'ek-turnen@djk-laurensberg.de',
};

/** Hauptnavigation; „Allgemein“ steht vor dem Abteilungs-Menü, der Rest dahinter. */
export const NAV_MAIN = [
  { name: 'Allgemein', path: '/' },
  { name: 'Anfahrt', path: '/anfahrt' },
  { name: 'Kontakt', path: '/kontakt' },
  { name: 'Impressum', path: '/impressum' },
  { name: 'Haftungsausschluss', path: '/haftungsausschluss' },
];

export const NAV_ABTEILUNGEN = [
  { name: 'Tischtennis', path: '/tischtennis' },
  { name: 'Eltern-Kindturnen', path: '/turnen' },
  { name: 'Damenturnen', path: '/damenturnen' },
];

/** Saison im myTischtennis-Link jährlich anpassen (z. B. "26--27"). */
export const MYTT_SAISON = '25--26';
export const MYTT_MANNSCHAFTEN = `https://www.mytischtennis.de/click-tt/WTTV/${MYTT_SAISON}/verein/23111/DJK_Laurensberg_Aachen/mannschaften`;

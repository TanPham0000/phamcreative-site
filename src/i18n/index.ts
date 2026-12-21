import { showLangs } from '../data/shows';
export const languages = { en: 'English', nl: 'Nederlands' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export function getLang(url: URL): Lang {
  const first = url.pathname.split('/')[1]?.replace(/\.html$/, '');
  if (first && showLangs[`/${first}`]) return showLangs[`/${first}`];
  return first === 'nl' ? 'nl' : 'en';
}

/** Path for the same page in another language. English keeps today's URLs. */
export function localize(path: string, lang: Lang): string {
  // build.format 'file' gives paths like /index.html and /nl/about.html: drop those parts.
  const page = path.replace(/\.html$/, '').replace(/(^|\/)index$/, '').replace(/(.)\/$/, '$1') || '/';
  const clean = page.replace(/^\/nl(?=\/|$)/, '') || '/';
  if (lang === 'en') return clean;
  return clean === '/' ? '/nl' : `/nl${clean}`;
}

/** Pick the string for the current language. */
export function pick<T>(lang: Lang, value: { en: T; nl: T }): T {
  return value[lang];
}

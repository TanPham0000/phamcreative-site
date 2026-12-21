// Page names shown on the page wipe (src/scripts/wipe.ts), keyed by path.
// Built once at build time; every page carries the map so a link click can
// show where you are heading before the next page loads.
import { nav } from '../data/site';
import { servicePages } from '../data/services';
import { serviceNames } from '../data/service-names';
import { getProjects } from './projects';
import { localize } from '../i18n';
import { liveShows as shows } from '../data/shows';

type T = { en: string; nl: string };
let cache: Record<string, string> | undefined;

export async function wipeMap(): Promise<Record<string, string>> {
  if (cache) return cache;
  const pages: [string, T][] = [
    ['/', { en: 'Home', nl: 'Home' }],
    ...nav.map((n): [string, T] => [n.href, n.label]),
    ...servicePages.map((s): [string, T] => [s.path, serviceNames[s.slug] ?? s.title]),
    ['/privacy', { en: 'Privacy', nl: 'Privacy' }],
    ['/terms', { en: 'Terms', nl: 'Voorwaarden' }],
    ['/helsinki', { en: 'Helsinki', nl: 'Helsinki' }],
    ...shows.map((s): [string, T] => [`/${s.slug}`, { en: s.event, nl: s.event }]),
  ];
  for (const p of await getProjects()) pages.push([`/projects/${p.slug}`, { en: p.en.title, nl: p.nl.title }]);
  const map: Record<string, string> = {};
  for (const [path, label] of pages) {
    map[localize(path, 'en')] = label.en;
    map[localize(path, 'nl')] = label.nl;
  }
  return (cache = map);
}

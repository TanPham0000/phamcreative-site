// Converts the Framer CMS export into one JSON file per project in
// src/content/projects. Run: node scripts/import-framer.mjs
// One file per project keeps the door open for a git-based CMS later.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const src = new URL('../docs/content-export/projects.json', import.meta.url);
const out = new URL('../src/content/projects/', import.meta.url);
mkdirSync(out, { recursive: true });

const { items } = JSON.parse(readFileSync(src, 'utf8'));

// Framer serves originals up to 8000 px wide and 6 MB. Pull a 2048 px source;
// Astro makes the responsive AVIF/WebP sizes from that at build time.
const img = (i) => i && i.url && ({
  src: `${i.url}?scale-down-to=2048`,
  alt: (i.alt || '').replace(/\s*\|\s*PHAM\. Creative\s*$/, ''),
});
const text = (s) => (s || '').trim();

for (const it of items) {
  const f = it.fields;
  const nl = it.nl || {};
  const seen = new Set();
  const gallery = [...(f.Main || []), ...(f['Horizontal gallery'] || [])]
    .filter((i) => i?.url && !seen.has(i.url) && seen.add(i.url))
    .map(img);

  const doc = {
    slug: it.slug,
    draft: it.draft,
    order: f.Order ?? 99,
    featured: !!f['Featured on Homepage'],
    year: text(f.Year),
    client: text(f.Client),
    category: text(f['Services options']),
    credits: text(f.Credits),
    next: f['Next Project'] || null,
    externalLink: f['External Link'] || null,
    cover: img(f.Image),
    gallery,
    videos: [],
    en: {
      title: text(f['Project Name']),
      description: text(f.Description),
      challenge: text(f['The Challenge']),
      approach: text(f.Approach),
      results: text(f.Results).replace(/ dir="auto"/g, '').replace(/<p>(<br[^>]*>)?<\/p>/g, ''),
    },
    nl: {
      title: text(nl['Project Name'] || f['Project Name']),
      description: text(nl.Description),
      challenge: text(nl['The Challenge']),
      approach: text(nl.Approach),
      results: text(nl.Results).replace(/ dir="auto"/g, '').replace(/<p>(<br[^>]*>)?<\/p>/g, ''),
    },
    seo: { title: it.seo?.title || '', description: it.seo?.description || '' },
  };
  writeFileSync(new URL(`${it.slug}.json`, out), JSON.stringify(doc, null, 2) + '\n');
}
console.log(`Wrote ${items.length} projects`);

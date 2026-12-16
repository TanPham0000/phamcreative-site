// Downloads every project photo from Framer's CDN (2048 px) into
// src/assets/projects/<slug>/ and rewrites the project JSON to point at the
// local files, so builds no longer depend on Framer. Safe to re-run: files
// already downloaded are skipped.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const dir = new URL('../src/content/projects/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.json'));

async function get(url, dest, tries = 5) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(String(r.status));
      writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
      return;
    } catch (e) {
      await new Promise((res) => setTimeout(res, 800 * (i + 1)));
      if (i === tries - 1) throw new Error(`${url}: ${e.message}`);
    }
  }
}

let n = 0;
for (const f of files) {
  const path = new URL(f, dir);
  const doc = JSON.parse(readFileSync(path, 'utf8'));
  const slug = doc.slug;
  const out = new URL(`../../assets/projects/${slug}/`, dir);
  mkdirSync(out, { recursive: true });
  const localize = async (img, name) => {
    if (!img.src.startsWith('http')) return img;
    const hash = img.src.split('/images/')[1].split('?')[0].split('.')[0];
    const file = `${name}-${hash}.jpg`;
    const dest = new URL(file, out);
    if (!existsSync(dest)) await get(img.src, dest);
    n++;
    return { ...img, src: `../../assets/projects/${slug}/${file}` };
  };
  doc.cover = await localize(doc.cover, 'cover');
  const gallery = [];
  for (let i = 0; i < doc.gallery.length; i++) gallery.push(await localize(doc.gallery[i], String(i + 1).padStart(2, '0')));
  doc.gallery = gallery;
  writeFileSync(path, JSON.stringify(doc, null, 2) + '\n');
  console.log(slug, gallery.length + 1);
}
console.log('done', n);

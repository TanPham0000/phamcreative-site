import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>['data'];
type Copy = Project['en'];

// Photos for folder projects: every image in src/content/work/<slug>/.
const folderImages = import.meta.glob<{ default: ImageMetadata }>('../content/work/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

/** Splits a project.md body into the intro line and its ## sections. */
function parseBody(body: string): Omit<Copy, 'title'> {
  const parts = body.replace(/\r/g, '').split(/^##\s+/m);
  const intro = parts.shift()!.trim();
  const sections = parts.map((p) => {
    const [head, ...rest] = p.split('\n');
    return { head: head.trim().toLowerCase(), text: rest.join('\n').trim() };
  });
  const find = (words: RegExp, i: number) => (sections.find((s) => words.test(s.head)) ?? sections[i])?.text ?? '';
  const plain = (t: string) => t.split(/\n+/).map((l) => l.replace(/^[-*]\s+/, '').trim()).filter(Boolean).join('\n');
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const results = plain(find(/result|impact|it delivered|opgeleverd|opleverde|resultaat/, 2));
  return {
    description: intro.replace(/\s+/g, ' '),
    challenge: plain(find(/brief|vraag|challenge/, 0)),
    approach: plain(find(/shot|how|approach|aanpak|aangepakt/, 1)),
    delivery: plain(sections.find((x) => /we delivered|delivery|wat we leverden/.test(x.head))?.text ?? ''),
    results: results ? results.split('\n').map((l) => `<p>${esc(l)}</p>`).join('') : '',
  };
}

async function folderProjects(): Promise<Project[]> {
  const entries = await getCollection('work');
  const bySlug = new Map<string, { en?: CollectionEntry<'work'>; nl?: CollectionEntry<'work'> }>();
  for (const e of entries) {
    const [slug, file] = (e.filePath ?? e.id).split('/').slice(-2);
    if (!slug || slug.startsWith('_')) continue;
    const slot = bySlug.get(slug) ?? {};
    slot[file === 'project.nl.md' ? 'nl' : 'en'] = e;
    bySlug.set(slug, slot);
  }
  const out: Project[] = [];
  for (const [slug, { en, nl }] of bySlug) {
    if (!en || en.data.draft) continue;
    const d = en.data;
    const files = Object.entries(folderImages)
      .filter(([p]) => p.split('/').at(-2) === slug)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
    if (!files.length) continue;
    const coverFile = files.find(([p]) => /\/cover\.[a-z]+$/i.test(p)) ?? files[0];
    const pics = files.map(([, m], i) => ({ src: m.default, alt: `${d.title}, photo ${i + 1}` }));
    const enCopy = { title: d.title, ...parseBody(en.body ?? '') };
    const nlCopy = nl ? { title: nl.data.title, ...parseBody(nl.body ?? '') } : enCopy;
    out.push({
      slug,
      draft: false,
      order: d.order,
      featured: d.featured,
      year: d.year,
      client: d.client,
      category: d.service,
      credits: d.credits,
      next: d.next ?? null,
      externalLink: d.link ?? null,
      cover: { src: coverFile[1].default, alt: d.title },
      gallery: pics.filter((p) => p.src !== coverFile[1].default),
      videos: d.videos.map((url) => ({ url, title: d.title })),
      partner: d.partner && d.partnerUrl
        ? { name: d.partner, url: d.partnerUrl, role: { en: d.partnerRole ?? 'Production partner', nl: nl?.data.partnerRole ?? d.partnerRole ?? 'Productiepartner' } }
        : undefined,
      en: enCopy,
      nl: nlCopy,
      seo: { title: `${d.title} | PHAM. Creative`, description: enCopy.description },
    });
  }
  return out;
}

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => !p.data.draft);
  // Some Framer imports carry one generic site description as their SEO text.
  // Duplicate descriptions hurt search, so fall back to the project's own.
  const generic = (d?: string) => !d || d.startsWith('PHAM. Creative documents');
  const fix = (p: Project): Project => (generic(p.seo?.description) ? { ...p, seo: { ...p.seo, description: p.en.description } } : p);
  return [...all.map((p) => fix(p.data)), ...(await folderProjects())].sort((a, b) => a.order - b.order);
}

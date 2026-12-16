import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const copy = z.object({
  title: z.string(),
  description: z.string(),
  challenge: z.string(),
  approach: z.string(),
  delivery: z.string().default(''),
  results: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  // Photos live in src/assets/projects/<slug>/ (scripts/localize-images.mjs).
  schema: ({ image }) => z.object({
    slug: z.string(),
    draft: z.boolean(),
    order: z.number(),
    featured: z.boolean(),
    year: z.string(),
    client: z.string(),
    category: z.string(),
    credits: z.string(),
    next: z.string().nullable(),
    externalLink: z.string().nullable(),
    cover: z.object({ src: image(), alt: z.string() }),
    gallery: z.array(z.object({ src: image(), alt: z.string() })),
    /** YouTube links. Loaded as posters until someone presses play. */
    videos: z.array(z.object({ url: z.string(), title: z.string() })).default([]),
    /** A production partner on the job, shown with a link to their site. */
    partner: z.object({
      name: z.string(),
      url: z.string(),
      role: z.object({ en: z.string(), nl: z.string() }),
      logo: image().optional(),
    }).optional(),
    en: copy,
    nl: copy,
    seo: z.object({ title: z.string(), description: z.string() }),
  }),
});

// Ready for articles: drop .md or .mdx files in src/content/blog/{en,nl}.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      lang: z.enum(['en', 'nl']).default('en'),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

// The easy way to add a project: a folder in src/content/work/<slug>/ with
// the photos and a project.md (see src/content/work/README.md). Folders that
// start with _ are templates and never show on the site.
const work = defineCollection({
  loader: glob({ pattern: '*/project{,.nl}.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string().default(''),
    year: z.coerce.string().default(''),
    service: z.string().default('Photography'),
    credits: z.string().default('Tân Pham'),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    partner: z.string().optional(),
    partnerUrl: z.string().optional(),
    partnerRole: z.string().optional(),
    link: z.string().optional(),
    videos: z.array(z.string()).default([]),
    next: z.string().optional(),
  }),
});

export const collections = { projects, blog, work };

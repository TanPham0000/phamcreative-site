import type { ImageMetadata } from 'astro';
import type { Project } from './projects';
import type { ServicePage } from '../data/services';

// A photo in src/assets/services/<slug>.jpg wins over the project photo set
// in services.ts. Local photos are sharper and never depend on Framer.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/services/*.{jpg,jpeg,png,webp}', { eager: true });
const alts: Record<string, string> = {
  photography: 'Guests in conversation at an event, photographed by PHAM.',
  videography: 'A cinematic still from a PHAM. event production',
  stands: 'The Rabobank exhibition stand with a living green wall at a trade fair',
  newsroom: 'Visitors exploring a trade fair stand',
  multicam: 'Camera operator’s view of the TEDxAmsterdam stage at Pakhuis de Zwijger',
  retainer: 'A bright beauty salon interior photographed for monthly content',
  'image-bank': 'The Saxum team together on a yellow sofa in their new office',
  travel: 'Mont-Saint-Michel in late afternoon light under a stormy sky',
};

export type Pic = { src: string | ImageMetadata; alt: string };

export function serviceImage(s: ServicePage, projects: Project[]): Pic {
  const local = Object.entries(files).find(([p]) => p.split('/').pop()!.replace(/\.[^.]+$/, '') === s.slug);
  if (local) return { src: local[1].default, alt: alts[s.slug] ?? '' };
  const p = projects.find((x) => x.slug === s.image.project)!;
  return s.image.index < 0 ? p.cover : p.gallery[s.image.index] ?? p.cover;
}

/** Props for <Image>: remote sources need inferSize, local ones must not get it. */
export const sizeProps = (src: Pic['src']) => (typeof src === 'string' ? { inferSize: true } : {});

/** src plus inferSize as one spread, so <Image> type-checks for both local and remote photos. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const srcProps = (src: Pic['src']): any => (typeof src === 'string' ? { src, inferSize: true } : { src });

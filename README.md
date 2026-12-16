# phamcreative.nl

The code version of phamcreative.nl. Light theme, English and Dutch, built to load fast on a phone at a trade fair.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

## Stack

- **Astro 7.** It sends HTML with almost no JavaScript, and adds scripts only where a section needs them. Room for React or Svelte islands later, for WebGL and the custom cursor.
- **Tailwind 4** for styles. The design tokens are in `src/styles/global.css`.
- **Fonts** are hosted with the site through Astro's font API: Switzer for headings, Be Vietnam Pro for body text, and Space Mono only for small labels.
- **Images** go through `astro:assets`. The build makes AVIF and WebP in several widths, and the browser downloads only the size it shows. Gallery images load lazily as you scroll.
- **Motion** runs on GSAP (ScrollTrigger, SplitText) with Lenis smooth scrolling in `src/scripts/motion.ts`. Headlines with `data-split` rise out of a mask and pull focus. Other attributes: `data-reveal`, `data-stack`, `data-pin-stack`, `data-grow`, `data-parallax`, `data-count`, `data-cursor`. Page changes use the slanted wipe in `src/scripts/wipe.ts`. One easing curve everywhere. Visitors who prefer reduced motion get the page without movement.
- **No prices on the site.** Packages show what is included and end in a quote request.
- **YouTube** uses `src/components/YouTube.astro`. Visitors see a poster of about 30 KB, and the roughly 1 MB player loads only after they press play, on the no-cookie domain.

## Where things live

| What | Where |
|---|---|
| Contact, booking link, prices, process, FAQ, proof numbers, clients | `src/data/site.ts` |
| Service pages (copy, packages, add-ons, FAQ) | `src/data/services.ts` |
| Terms and privacy (bilingual documents) | `src/data/legal/*.json` |
| Behind-the-scenes photos for About (drop files in) | `src/assets/bts/` |
| Service hero photos (override project photos) | `src/assets/services/<slug>.jpg` |
| Crew and partners | `src/data/team.ts`, photos in `src/assets/team` |
| Projects (one JSON per project, EN and NL) | `src/content/projects/*.json` |
| Blog (ready, empty) | `src/content/blog/{en,nl}/*.mdx` |
| Nav measurements from the Framer site | `docs/nav-spec.md` |
| Framer export (source for the import) | `docs/content-export/` |

The site shows no prices (decision 5 Dec 2026). Quotes use `Proposal Kit/07 Playbook and prompts/rates.md`.

## Languages

English keeps today's URLs (`/about`, `/projects/tedx-amsterdam`). Dutch lives under `/nl` (`/nl/about`). Every page has hreflang links to its twin. Page components take a `lang` prop. `src/pages/nl/*` repeats each English page in Dutch.

## Adding a project

Add `src/content/projects/<slug>.json` with the same shape as the others. Set `featured: true` to put it on the home page. YouTube links go in `videos: [{ "url": "...", "title": "..." }]`.

Project photos live in `src/assets/projects/<slug>/`, so builds no longer depend on Framer. To refresh from Framer, run `node scripts/import-framer.mjs` after a new export in `docs/content-export/`, then `node scripts/localize-images.mjs` to download the photos again.

## Conversion

Every booking, email and phone link carries `data-cta="<where>"`. `src/scripts/track.ts` turns those clicks into events. Connect analytics there with `window.phamTrack`.

## Open items

- The contact form opens the visitor's mail app. Swap it for a form endpoint (Vercel function plus Resend, or Formspree) so briefs arrive without a mail client.
- Client logos are text for now. SVGs go in `src/assets/logos`.
- WebGL and the custom cursor: links that should trigger a cursor state carry `data-cursor="view"`.

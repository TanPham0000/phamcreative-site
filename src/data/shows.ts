// "We're on the floor" pages: one config per trade show, one page per config
// at /{slug} (src/pages/[show].astro, src/components/ShowPage.astro).
// The next show only needs a new entry here, written in its own language.
import type { Lang } from '../i18n';

export interface Show {
  slug: string;
  lang: Lang;
  event: string;
  dates: string;
  venue: string;
  /** Cal.com link without the domain, e.g. phamcreative/horecava-2027. */
  calLink: string;
  seo: { title: string; description: string };
  /** In /public, 1200x630. */
  ogImage: string;
  hero: { h1: string; sub: string; cta: string };
  problem: string[];
  slot: { h: string; lead: string; items: string[]; price: string };
  steps: { h: string; items: { h: string; p: string }[] };
  /** Proof from the content itself: stand photos (project slug + gallery index) and films. */
  work: {
    h: string;
    sub: string;
    photos: { project: string; index: number }[];
    videos: Video[];
  };
  booking: { h: string; scarcity: string; payment: string; fallback: string; custom: string };
  faq: { q: string; a: string }[];
}

export type Video = { title: string; caption: string } & ({ kind: 'file'; src: string; poster: string } | { kind: 'youtube'; url: string });

export const shows: Show[] = [
  {
    slug: 'horecava-2027',
    lang: 'nl',
    event: 'Horecava 2027',
    dates: '11 t/m 14 januari 2027',
    venue: 'RAI Amsterdam',
    calLink: 'phamcreative/horecava-2027',
    seo: {
      title: 'Show Slot op Horecava 2027 | PHAM. Creative',
      description: 'PHAM. staat op Horecava 2027 in de RAI. Boek een Show Slot: een highlightvideo, interviews en een galerij van je stand. Dezelfde dag geleverd.',
    },
    ogImage: '/og/horecava-2027.jpg',
    hero: {
      h1: 'We zijn op Horecava 2027. Jouw stand ook?',
      sub: 'Content van je eigen stand, dezelfde dag klaar om te posten.',
      cta: 'Boek je slot',
    },
    problem: [
      'Je investeert flink in je stand en gaat naar huis met foto’s van je telefoon.',
      'De foto’s van de organisatie laten de beurs zien, niet jouw stand.',
    ],
    slot: {
      h: 'Wat zit er in een Show Slot',
      lead: 'Alles dezelfde dag geleverd, terwijl de beurs nog loopt.',
      items: ['Een highlightvideo van je stand', 'Interviews met je team', 'Een galerij met teamfoto’s en sfeerbeelden'],
      price: 'Vanaf € 995 per slot, excl. btw.',
    },
    steps: {
      h: 'Zo werkt het',
      items: [
        { h: 'Kies een dag en tijd', p: 'Boek hieronder een slot op de beursdag die jou past.' },
        { h: 'We bellen de week ervoor', p: 'Kort doornemen wie we interviewen en wat je wilt laten zien.' },
        { h: 'We komen langs, jij post dezelfde dag', p: 'Na twee uur op je stand gaan we monteren. Dezelfde dag staat alles klaar.' },
      ],
    },
    work: {
      h: 'Zo ziet het eruit',
      sub: 'Beelden van stands waar we eerder stonden.',
      photos: [
        { project: 'provada-2026', index: 0 },
        { project: 'medialab-ibc-2026', index: 7 },
        { project: 'provada-2026', index: 10 },
        { project: 'automotive', index: 3 },
        { project: 'medialab-ibc-2026', index: 2 },
        { project: 'provada-2026', index: 7 },
      ],
      videos: [
        { kind: 'file', src: '/show/sunrock.mp4', poster: '/show/sunrock-poster.jpg', title: 'Sunrock', caption: 'Sunrock. Een vaste klant: we werken vaker samen, op de beurs en daarbuiten.' },
        { kind: 'youtube', url: 'https://youtu.be/sJ7qC2C-PiA', title: 'Horecava', caption: 'Op de vloer gemonteerd.' },
        { kind: 'youtube', url: 'https://youtu.be/d-bGMrlWDvM', title: 'Beursvideo', caption: 'Dezelfde dag geleverd.' },
      ],
    },
    booking: {
      h: 'Boek je slot',
      scarcity: '3 slots per dag. Op is op.',
      payment: 'Je betaalt niet bij het boeken. De factuur volgt achteraf.',
      fallback: 'Laadt de agenda niet? Boek via',
      custom: 'Wil je iets specifiekers? Stuur een mailtje naar',
    },
    faq: [
      {
        q: 'Wat moet ik voorbereiden?',
        a: 'Weinig. Zorg dat je stand af is en dat de mensen die we interviewen er zijn. De rest bespreken we in het belletje de week ervoor.',
      },
      {
        q: 'Kan ik meer dan één slot boeken?',
        a: 'Ja. Boek elk slot apart in de agenda, op dezelfde dag of verspreid over de beurs. Zolang er slots vrij zijn.',
      },
      {
        q: 'Hoe zit het met de rechten?',
        a: 'Alles is voor altijd van jou. Je mag het commercieel gebruiken, zonder einddatum.',
      },
      {
        q: 'Kan het in het Nederlands en het Engels?',
        a: 'Ja. We interviewen in de taal van je team. Wil je beide talen, zeg het in het belletje, dan plannen we het zo.',
      },
    ],
  },
];

/** Show pages exist in one language only; getLang reads it from here. */
export const showLangs: Record<string, Lang> = Object.fromEntries(shows.map((s) => [`/${s.slug}`, s.lang]));

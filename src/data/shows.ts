// "We're on the floor" pages: one config per trade show, one page per config
// at /{slug} (src/pages/[show].astro, src/components/ShowPage.astro).
// The home page banner (src/components/home/NextShow.astro) points to the
// next show that is not a draft and not over yet.
//
// New show: copy an entry, set slug, event, dates, start, end, calLink and
// seo, and keep draft: true until the Cal.com event is ready. Shared copy
// lives in the language templates (nl, en) below; override any part per show.
import type { Lang } from '../i18n';

export interface Show {
  slug: string;
  /** Drafts get no page and no banner. */
  draft?: boolean;
  lang: Lang;
  event: string;
  /** As shown on the page, in the show's language. */
  dates: string;
  /** ISO dates, for the home banner and to hide it once the show is over. */
  start: string;
  end: string;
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

type Basics = Pick<Show, 'slug' | 'event' | 'dates' | 'start' | 'end' | 'venue' | 'calLink'> & { draft?: boolean; ogImage?: string };

/** Shared stand photos and films: proof from the content, not from names. */
const work = (h: string, sub: string, captions: [string, string, string]): Show['work'] => ({
  h,
  sub,
  photos: [
    { project: 'provada-2026', index: 0 },
    { project: 'medialab-ibc-2026', index: 7 },
    { project: 'provada-2026', index: 10 },
    { project: 'automotive', index: 3 },
    { project: 'medialab-ibc-2026', index: 2 },
    { project: 'provada-2026', index: 7 },
  ],
  videos: [
    { kind: 'file', src: '/show/sunrock.mp4', poster: '/show/sunrock-poster.jpg', title: 'Sunrock', caption: captions[0] },
    { kind: 'youtube', url: 'https://youtu.be/sJ7qC2C-PiA', title: 'Horecava', caption: captions[1] },
    { kind: 'youtube', url: 'https://youtu.be/d-bGMrlWDvM', title: 'Beursvideo', caption: captions[2] },
  ],
});

/** Dutch template. */
const nl = (b: Basics): Show => ({
  ...b,
  lang: 'nl',
  ogImage: b.ogImage ?? '/og-share.jpg',
  seo: {
    title: `Show Slot op ${b.event} | PHAM. Creative`,
    description: `PHAM. staat op ${b.event} in de ${b.venue.replace(/ Amsterdam$/, '')}. Boek een Show Slot: een highlightvideo, interviews en een galerij van je stand. Dezelfde dag geleverd.`,
  },
  hero: {
    h1: `We zijn op ${b.event}. Jouw stand ook?`,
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
  work: work('Zo ziet het eruit', 'Beelden van stands waar we eerder stonden.', [
    'Sunrock. Een vaste klant: we werken vaker samen, op de beurs en daarbuiten.',
    'Op de vloer gemonteerd.',
    'Dezelfde dag geleverd.',
  ]),
  booking: {
    h: 'Boek je slot',
    scarcity: '3 slots per dag. Op is op.',
    payment: 'Je betaalt niet bij het boeken. De factuur volgt achteraf.',
    fallback: 'Laadt de agenda niet? Boek via',
    custom: 'Wil je iets specifiekers? Stuur een mailtje naar',
  },
  faq: [
    { q: 'Wat moet ik voorbereiden?', a: 'Weinig. Zorg dat je stand af is en dat de mensen die we interviewen er zijn. De rest bespreken we in het belletje de week ervoor.' },
    { q: 'Kan ik meer dan één slot boeken?', a: 'Ja. Boek elk slot apart in de agenda, op dezelfde dag of verspreid over de beurs. Zolang er slots vrij zijn.' },
    { q: 'Hoe zit het met de rechten?', a: 'Alles is voor altijd van jou. Je mag het commercieel gebruiken, zonder einddatum.' },
    { q: 'Kan het in het Nederlands en het Engels?', a: 'Ja. We interviewen in de taal van je team. Wil je beide talen, zeg het in het belletje, dan plannen we het zo.' },
  ],
});

/** English template, for shows with an international crowd. */
const en = (b: Basics): Show => ({
  ...b,
  lang: 'en',
  ogImage: b.ogImage ?? '/og-share.jpg',
  seo: {
    title: `Show Slot at ${b.event} | PHAM. Creative`,
    description: `PHAM. is on the floor at ${b.event}. Book a Show Slot: a highlight video, interviews and a gallery of your stand. Delivered the same day.`,
  },
  hero: {
    h1: `We’re at ${b.event}. Is your stand?`,
    sub: 'Content from your own stand, ready to post the same day.',
    cta: 'Book your slot',
  },
  problem: [
    'You invest heavily in your stand and leave with phone photos.',
    'The organiser’s photos cover the show, not your stand.',
  ],
  slot: {
    h: 'What’s in a Show Slot',
    lead: 'Everything delivered the same day, while the show is still on.',
    items: ['A highlight video of your stand', 'Interviews with your team', 'A gallery of team photos and impressions'],
    price: 'From € 995 per slot, excl. VAT.',
  },
  steps: {
    h: 'How it works',
    items: [
      { h: 'Pick a day and time', p: 'Book a slot below on the show day that suits you.' },
      { h: 'We call the week before', p: 'A short call on who we interview and what you want to show.' },
      { h: 'We show up, you post the same day', p: 'After two hours at your stand we edit. Everything is ready the same day.' },
    ],
  },
  work: work('What it looks like', 'From stands we worked on before.', [
    'Sunrock. A regular client: we work together often, at shows and beyond.',
    'Edited on the floor.',
    'Delivered the same day.',
  ]),
  booking: {
    h: 'Book your slot',
    scarcity: '3 slots per day. When they’re gone, they’re gone.',
    payment: 'No payment when you book. We invoice afterwards.',
    fallback: 'Calendar not loading? Book at',
    custom: 'Need something more specific? Email',
  },
  faq: [
    { q: 'What do I need to prepare?', a: 'Not much. Have your stand ready and the people we interview there. We cover the rest on the call the week before.' },
    { q: 'Can I book more than one slot?', a: 'Yes. Book each slot in the calendar, on the same day or spread over the show, as long as slots are free.' },
    { q: 'What about rights?', a: 'Everything is yours, forever. Commercial use, no end date.' },
    { q: 'Can we have it in English and Dutch?', a: 'Yes. We interview in your team’s language. Need both, tell us on the call and we plan for it.' },
  ],
});

export const shows: Show[] = [
  nl({
    slug: 'horecava-2027',
    event: 'Horecava 2027',
    dates: '11 t/m 14 januari 2027',
    start: '2027-01-11',
    end: '2027-01-14',
    venue: 'RAI Amsterdam',
    calLink: 'phamcreative/horecava-2027',
    ogImage: '/og/horecava-2027.jpg',
  }),
  // Ready to go: create the Cal.com event, check the dates, then remove draft.
  nl({
    slug: 'provada-2027',
    draft: true,
    event: 'PROVADA 2027',
    dates: '15 t/m 17 juni 2027',
    start: '2027-06-15',
    end: '2027-06-17',
    venue: 'RAI Amsterdam',
    calLink: 'phamcreative/provada-2027',
  }),
];

/** Shows with a page. */
export const liveShows = shows.filter((s) => !s.draft);

/** Show pages exist in one language only; getLang reads it from here. */
export const showLangs: Record<string, Lang> = Object.fromEntries(liveShows.map((s) => [`/${s.slug}`, s.lang]));

/** The next live show that has not ended, as of `now` (build time). */
export const nextShow = (now = new Date()) =>
  liveShows.filter((s) => new Date(`${s.end}T23:59:59+01:00`) >= now).sort((a, b) => a.start.localeCompare(b.start))[0];

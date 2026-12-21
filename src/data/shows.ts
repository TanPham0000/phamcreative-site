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
  /** Name without the year, for running copy: Horecava. */
  short: string;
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
  /** Quote request: opens the visitor's mail app with this email filled in. */
  quote: { cta: string; line: string; subject: string; body: string };
  problem: string[];
  slot: { h: string; lead: string; what: string; items: string[]; price: string; priceFrom: number };
  steps: { h: string; items: { h: string; p: string }[] };
  /** Proof from the content itself: stand photos (project slug + gallery index) and films. */
  work: {
    h: string;
    sub: string;
    photos: { project: string; index: number; alt: string }[];
    videos: Video[];
  };
  booking: { h: string; scarcity: string; fallback: string; custom: string };
  faq: { q: string; a: string }[];
}

export type Video = { title: string; caption: string } & ({ kind: 'file'; src: string; poster: string } | { kind: 'youtube'; url: string });

type Basics = Pick<Show, 'slug' | 'event' | 'short' | 'dates' | 'start' | 'end' | 'venue' | 'calLink'> & { draft?: boolean; ogImage?: string };

/** Shared stand photos and films: proof from the content, not from names. */
const work = (h: string, sub: string, captions: [string, string, string], alts: string[]): Show['work'] => ({
  h,
  sub,
  photos: [
    { project: 'provada-2026', index: 0 },
    { project: 'medialab-ibc-2026', index: 7 },
    { project: 'provada-2026', index: 10 },
    { project: 'automotive', index: 3 },
    { project: 'medialab-ibc-2026', index: 2 },
    { project: 'provada-2026', index: 7 },
  ].map((p, i) => ({ ...p, alt: alts[i] })),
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
    title: `${b.short} Show Slot ${b.start.slice(0, 4)} | PHAM. Creative`,
    description: `PHAM. staat op ${b.event} in de ${b.venue.replace(/ Amsterdam$/, '')}. Boek een Show Slot: een highlightvideo, interviews en een galerij van je stand. Binnen 7 dagen geleverd.`,
  },
  hero: {
    h1: `We zijn op ${b.event}. Jouw stand ook?`,
    sub: 'Content van je eigen stand, binnen 7 dagen klaar om te posten. Foto’s dezelfde dag is mogelijk.',
    cta: 'Boek je slot',
  },
  quote: {
    cta: 'Vraag een offerte aan',
    line: 'Meer dagen, meerdere stands of iets anders in gedachten? Je krijgt één vaste offerte.',
    subject: `Offerte ${b.event}`,
    body: `Hoi Tân,\n\nWij staan op ${b.event} en willen graag een offerte.\n\nBedrijf:\nStandnummer:\nDag(en):\nWat we nodig hebben:\n\nGroet,\n`,
  },
  problem: [
    'Je investeert flink in je stand en gaat naar huis met foto’s van je telefoon.',
    'De foto’s van de organisatie laten de beurs zien, niet jouw stand.',
  ],
  slot: {
    h: `Wat zit er in een ${b.short} Show Slot`,
    lead: `Alles binnen 7 dagen geleverd. Foto’s dezelfde dag is mogelijk.`,
    what: `Een Show Slot is foto en video op je eigen beursstand. We komen twee uur langs op ${b.event} (${b.dates}, ${b.venue}).`,
    items: ['Een highlightvideo van je stand', 'Interviews met je team', 'Een galerij met teamfoto’s en sfeerbeelden'],
    price: 'Vanaf € 995 per slot, excl. btw.',
    priceFrom: 995,
  },
  steps: {
    h: 'Zo werkt het',
    items: [
      { h: 'Kies een dag en tijd', p: 'Boek hieronder een slot op de beursdag die jou past.' },
      { h: 'We bellen de week ervoor', p: 'Kort doornemen wie we interviewen en wat je wilt laten zien.' },
      { h: 'We komen langs, jij kunt posten', p: 'Na twee uur op je stand gaan we monteren. Binnen 7 dagen staat alles klaar.' },
    ],
  },
  work: work('Zo ziet het eruit', 'Beelden van stands waar we eerder stonden.', [
    'Sunrock. Een vaste klant: we werken vaker samen, op de beurs en daarbuiten.',
    'Op de vloer gemonteerd.',
    'Dezelfde dag geleverd.',
  ], [
    'Handdruk boven een verlichte maquette op een beursstand',
    'Interview op een beursstand',
    'Bezoekers in gesprek op een grote beursstand met een groene plantenwand',
    'Publiek rond een oranje supercar op de beursvloer',
    'Standmedewerker in gesprek met een bezoeker op de beursvloer',
    'Bezoeker met een VR-bril op een beursstand',
  ]),
  booking: {
    h: 'Boek je slot',
    scarcity: '3 slots per dag. Op is op.',
    fallback: 'Laadt de agenda niet? Boek via',
    custom: 'Wil je iets specifiekers? Stuur een mailtje naar',
  },
  faq: [
    { q: 'Wat kost een Show Slot?', a: 'Vanaf € 995 per slot, excl. btw. Past een slot niet bij wat je zoekt, vraag dan een offerte aan.' },
    { q: 'Wanneer krijg ik de foto’s en video’s?', a: 'Binnen 7 dagen. Foto’s dezelfde dag is mogelijk. Heb je die nodig, zeg het vooraf, dan plannen we het zo.' },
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
    title: `${b.short} Show Slot ${b.start.slice(0, 4)} | PHAM. Creative`,
    description: `PHAM. is on the floor at ${b.event}. Book a Show Slot: a highlight video, interviews and a gallery of your stand. Delivered within 7 days.`,
  },
  hero: {
    h1: `We’re at ${b.event}. Is your stand?`,
    sub: 'Content from your own stand, ready to post within 7 days. Same-day photos are possible.',
    cta: 'Book your slot',
  },
  quote: {
    cta: 'Request a quote',
    line: 'More days, several stands or something else in mind? You get one fixed quote.',
    subject: `Quote ${b.event}`,
    body: `Hi Tân,\n\nWe are exhibiting at ${b.event} and would like a quote.\n\nCompany:\nStand number:\nDay(s):\nWhat we need:\n\nBest,\n`,
  },
  problem: [
    'You invest heavily in your stand and leave with phone photos.',
    'The organiser’s photos cover the show, not your stand.',
  ],
  slot: {
    h: `What’s in ${/^[AEIOU]/.test(b.short) ? 'an' : 'a'} ${b.short} Show Slot`,
    lead: `Everything delivered within 7 days. Same-day photos are possible.`,
    what: `A Show Slot is photo and video at your own trade fair stand. We come by for two hours at ${b.event} (${b.dates}, ${b.venue}).`,
    items: ['A highlight video of your stand', 'Interviews with your team', 'A gallery of team photos and impressions'],
    price: 'From € 995 per slot, excl. VAT.',
    priceFrom: 995,
  },
  steps: {
    h: 'How it works',
    items: [
      { h: 'Pick a day and time', p: 'Book a slot below on the show day that suits you.' },
      { h: 'We call the week before', p: 'A short call on who we interview and what you want to show.' },
      { h: 'We show up, you get to post', p: 'After two hours at your stand we edit. Everything is ready within 7 days.' },
    ],
  },
  work: work('What it looks like', 'From stands we worked on before.', [
    'Sunrock. A regular client: we work together often, at shows and beyond.',
    'Edited on the floor.',
    'Delivered the same day.',
  ], [
    'A handshake over an illuminated scale model at a trade fair stand',
    'An interview at a trade fair stand',
    'Visitors talking at a large trade fair stand with a living green wall',
    'A crowd around an orange supercar on the show floor',
    'A stand team member talking with a visitor on the show floor',
    'A visitor with a VR headset at a trade fair stand',
  ]),
  booking: {
    h: 'Book your slot',
    scarcity: '3 slots per day. When they’re gone, they’re gone.',
    fallback: 'Calendar not loading? Book at',
    custom: 'Need something more specific? Email',
  },
  faq: [
    { q: 'What does a Show Slot cost?', a: 'From € 995 per slot, excl. VAT. If a slot is not the right fit, request a quote.' },
    { q: 'When do I get the photos and videos?', a: 'Within 7 days. Same-day photos are possible. Need them, tell us beforehand and we plan for it.' },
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
    short: 'Horecava',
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
    short: 'PROVADA',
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

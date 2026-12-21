/**
 * Service pages. Kept short on purpose (Tân, 13 Dec 2026): one line per
 * block, at most four questions. No prices on the site (Tân, 5 Dec 2026).
 * Packages are shown as options with what is included; prices go in quotes.
 */
type T = { en: string; nl: string };
type L = { en: string[]; nl: string[] };

export type Package = { name: T; items: L; highlight?: boolean };
export type ServiceGroup = 'events' | 'brands';
export const serviceGroups: { id: ServiceGroup; label: T }[] = [
  { id: 'events', label: { en: 'Events', nl: 'Events' } },
  { id: 'brands', label: { en: 'For brands', nl: 'Voor merken' } },
];

export type ServicePage = {
  slug: string;
  /** Events (fairs, conferences) or brands (ongoing and corporate work). */
  group: ServiceGroup;
  path: string;
  seo: { title: T; description: T };
  title: T;
  intro: T;
  /** Hero photo: a project slug and gallery index (-1 for the cover). */
  image: { project: string; index: number };
  blocks: { h: T; p: T; link?: { href: string; label: T } }[];
  packages?: Package[];
  packagesNote?: T;
  videos?: { url: string; title: string; caption: T }[];
  faq: { q: T; a: T }[];
  /** Override the shared planning section, gallery title and closing call. */
  plan?: { h: T; p: T };
  galleryTitle?: T;
  close?: { head: T; sub: T };
  /** Who asks these, shown under the FAQ heading. */
  faqSub?: T;
  related: string[];
  /** One big sentence under the hero. */
  statement?: T;
  /** A case with real results, shown large with its numbers. */
  highlight?: { project: string; title: T; text: T; stats: { value: string | T; label: T }[] };
  /** What you get, as a grid of short items. */
  deliverables?: { h: T; p: T }[];
  /** How a job runs, in steps. */
  steps?: { h: T; p: T }[];
  /** Who it is for. */
  audience?: T;
  /** Two columns compared row by row (newsroom vs documentation). */
  compare?: { a: T; b: T; rows: { label: T; a: T; b: T }[] };
};

const sameDay = {
  h: { en: 'Same-day highlights', nl: 'Highlights op dezelfde dag' },
  p: {
    en: '15 edited photos while the event is still on. The full gallery follows within 24 to 72 hours.',
    nl: '15 bewerkte foto’s terwijl het event nog loopt. De volledige galerij volgt binnen 24 tot 72 uur.',
  },
};

const faqTravel = {
  q: { en: 'Do you work outside the Netherlands?', nl: 'Werken jullie ook buiten Nederland?' },
  a: {
    en: 'Yes. We are based in Amsterdam and work across Europe. Travel is in the quote.',
    nl: 'Ja. We zitten in Amsterdam en werken in heel Europa. Reiskosten zitten in de offerte.',
  },
};
const faqMix = {
  q: { en: 'Can we book only photo or only video?', nl: 'Kunnen we alleen foto of alleen video boeken?' },
  a: {
    en: 'Yes. Some events only need photos, others only a film. Often a mix works best: a photographer all day, video for the key moments. On smaller jobs one person can shoot both. For bigger events a separate photographer and videographer get you more, and faster. We advise on the call, based on what you want to do with the content.',
    nl: 'Ja. Sommige events hebben alleen foto’s nodig, andere alleen een film. Vaak werkt een mix het best: een fotograaf de hele dag, video voor de belangrijkste momenten. Bij kleinere klussen kan één persoon allebei doen. Bij grotere events krijg je met een aparte fotograaf en videograaf meer, en sneller. We adviseren in de call, op basis van wat je met de content wilt doen.',
  },
};
const faqShare = {
  q: { en: 'Can we share the content with partners?', nl: 'Mogen we de content delen met partners?' },
  a: {
    en: 'Yes. Full usage rights are in the quote, so speakers, partners and sponsors can use it too.',
    nl: 'Ja. Volledige gebruiksrechten zitten in de offerte, dus sprekers, partners en sponsors mogen het ook gebruiken.',
  },
};
const faqBooking = {
  q: { en: 'How far ahead should we book?', nl: 'Hoe ver vooruit moeten we boeken?' },
  a: {
    en: 'Four to six weeks for fairs and multi-day events. Smaller events can be shorter notice.',
    nl: 'Vier tot zes weken voor beurzen en meerdaagse events. Bij kleinere events kan het vaak sneller.',
  },
};

export const servicePages: ServicePage[] = [
  {
    slug: 'photography',
    group: 'events',
    statement: {
      en: 'Stand, stage and the people in between, ready to post before the doors close.',
      nl: 'Stand, podium en de mensen daartussen, klaar om te posten voordat de deuren sluiten.',
    },
    highlight: {
      project: 'tedx-amsterdam',
      title: { en: 'TEDx Amsterdam', nl: 'TEDx Amsterdam' },
      text: {
        en: 'Stage moments ready to post the same day. Speakers shared them while the room was still full.',
        nl: 'Podiummomenten klaar om te posten op dezelfde dag. Sprekers deelden ze terwijl de zaal nog vol zat.',
      },
      stats: [
        { value: '100,000+', label: { en: 'views on LinkedIn and Instagram', nl: 'weergaven op LinkedIn en Instagram' } },
        { value: { en: '1 day', nl: '1 dag' }, label: { en: 'from stage to feed', nl: 'van podium naar feed' } },
      ],
    },
    path: '/services/photography',
    seo: {
      title: { en: 'Event & Trade Fair Photography Amsterdam | PHAM. Creative', nl: 'Event- en beursfotografie Amsterdam | PHAM. Creative' },
      description: {
        en: 'Event photography for trade fairs, conferences and brand activations. Based in Amsterdam, working across Europe. Same-day hero shots available.',
        nl: 'Eventfotografie voor beurzen, congressen en merkactivaties. Gevestigd in Amsterdam, actief in heel Europa. Hero shots op dezelfde dag mogelijk.',
      },
    },
    title: { en: 'Every moment happens once.', nl: 'Elk moment gebeurt één keer.' },
    intro: {
      en: 'Photography for conferences, trade fairs and corporate events.',
      nl: 'Fotografie voor congressen, beurzen en bedrijfsevents.',
    },
    image: { project: 'horizon-2026', index: -1 },
    blocks: [
      {
        h: { en: 'Events and conferences', nl: 'Events en congressen' },
        p: {
          en: 'Speakers, activations and the moments worth keeping, start to finish.',
          nl: 'Sprekers, activaties en de momenten die het bewaren waard zijn, van begin tot eind.',
        },
      },
      sameDay,
      {
        h: { en: 'Team and office photos', nl: 'Team- en kantoorfoto’s' },
        p: {
          en: 'Portraits and office photos for your image bank, outside of events.',
          nl: 'Portretten en sfeerfoto’s voor je beeldbank, los van events.',
        },
        link: { href: '/services/image-bank', label: { en: 'Employer branding', nl: 'Beeldbank' } },
      },
    ],
    packages: [
      {
        name: { en: 'Photography', nl: 'Fotografie' },
        items: {
          en: ['One photographer, full day', 'Edited gallery', 'Full usage rights'],
          nl: ['Eén fotograaf, hele dag', 'Bewerkte galerij', 'Volledige gebruiksrechten'],
        },
      },
      {
        name: { en: 'Full production', nl: 'Full production' },
        highlight: true,
        items: {
          en: ['Photographer and videographer', 'Gallery and aftermovie', 'Photos and clips on the day'],
          nl: ['Fotograaf en videograaf', 'Galerij en aftermovie', 'Foto’s en clips op de dag zelf'],
        },
      },
    ],
    faqSub: { en: 'What organisers ask us most.', nl: 'Wat organisatoren ons het vaakst vragen.' },
    faq: [
      {
        q: { en: 'How fast do we get the first photos?', nl: 'Hoe snel krijgen we de eerste foto’s?' },
        a: {
          en: '15 edited hero shots before the floor closes on day one. The full gallery follows within 24 hours.',
          nl: '15 bewerkte hero shots voordat de vloer op dag één sluit. De volledige galerij volgt binnen 24 uur.',
        },
      },
      {
        q: { en: 'Can you cover the whole floor, stands included?', nl: 'Kunnen jullie de hele beursvloer doen, stands inbegrepen?' },
        a: {
          en: 'Yes. On large fairs we add photographers and split the floor plan and programme between them before the doors open.',
          nl: 'Ja. Op grote beurzen zetten we meer fotografen in en verdelen we de plattegrond en het programma vooraf onder hen.',
        },
      },
      {
        q: { en: 'What if several sessions run at the same time?', nl: 'Wat als er meerdere sessies tegelijk lopen?' },
        a: {
          en: 'Each gets a photographer, and everything is edited in one consistent style.',
          nl: 'Elke sessie krijgt een fotograaf, en alles wordt in één consistente stijl bewerkt.',
        },
      },
      {
        q: { en: 'Can you cover several days?', nl: 'Kunnen jullie meerdere dagen komen?' },
        a: {
          en: 'Yes. Same crew every day, with a selection at the end of each day.',
          nl: 'Ja. Elke dag dezelfde crew, met aan het eind van elke dag een selectie.',
        },
      },
      {
        q: { en: 'Do you cover the networking and side programme too?', nl: 'Fotograferen jullie ook het netwerken en het randprogramma?' },
        a: {
          en: 'Yes. The breaks, the conversations and the reception often tell the story better than the keynote.',
          nl: 'Ja. De pauzes, de gesprekken en de borrel vertellen het verhaal vaak beter dan de keynote.',
        },
      },
      {
        q: { en: 'Can we use the photos to promote next year’s edition?', nl: 'Kunnen we de foto’s gebruiken om de volgende editie te promoten?' },
        a: {
          en: 'Yes. Use on your own channels has no end date.',
          nl: 'Ja. Gebruik op je eigen kanalen heeft geen einddatum.',
        },
      },
      faqBooking,
      faqShare,
    ],
    related: ['provada-2026', 'tedx-amsterdam', 'horizon-2026'],
  },
  {
    slug: 'videography',
    group: 'events',
    statement: {
      en: 'A clip while the event is on. An aftermovie that sells next year.',
      nl: 'Een clip terwijl het event loopt. Een aftermovie die volgend jaar verkoopt.',
    },
    highlight: {
      project: 'medialab-ibc-2026',
      title: { en: 'Medialab at IBC 2026', nl: 'Medialab op IBC 2026' },
      text: {
        en: 'Daily recaps, 50 interviews and an aftermovie, with an editor on site.',
        nl: 'Dagelijkse recaps, 50 interviews en een aftermovie, met een editor op locatie.',
      },
      stats: [
        { value: '50', label: { en: 'interviews in three days', nl: 'interviews in drie dagen' } },
        { value: '200+', label: { en: 'qualified leads for Medialab', nl: 'gekwalificeerde leads voor Medialab' } },
        { value: '15', label: { en: 'crew on the floor', nl: 'crewleden op de vloer' } },
      ],
    },
    path: '/services/videography',
    seo: {
      title: { en: 'Event Video Production Amsterdam, Fast Turnaround | PHAM.', nl: 'Eventvideo Amsterdam, snelle levering | PHAM.' },
      description: {
        en: 'Event video for trade fairs and B2B conferences with fast turnaround: same-day social clips, aftermovies and speaker content. Based in Amsterdam.',
        nl: 'Eventvideo voor beurzen en B2B-congressen met snelle levering: social clips op dezelfde dag, aftermovies en sprekerscontent. Gevestigd in Amsterdam.',
      },
    },
    title: { en: 'The moments that move people.', nl: 'De momenten die mensen raken.' },
    intro: {
      en: 'Aftermovies, interviews and short clips for trade fairs and conferences.',
      nl: 'Aftermovies, interviews en korte clips voor beurzen en congressen.',
    },
    image: { project: 'market-madness', index: -1 },
    blocks: [
      {
        h: { en: 'Made for live events', nl: 'Gemaakt voor live-events' },
        p: {
          en: 'Trade fair floors and conference halls. No studio, no second take.',
          nl: 'Beursvloeren en congreszalen. Geen studio, geen tweede take.',
        },
      },
      {
        h: { en: 'Cut for where it runs', nl: 'Gemonteerd per kanaal' },
        p: {
          en: '60 to 90 seconds for social, two to three minutes for your website.',
          nl: '60 tot 90 seconden voor social, twee tot drie minuten voor je website.',
        },
      },
      {
        h: { en: 'Clips during the event', nl: 'Clips tijdens het event' },
        p: {
          en: 'Social clips on the day, while people still talk about it.',
          nl: 'Social clips op de dag zelf, terwijl iedereen het er nog over heeft.',
        },
      },
    ],
    packages: [
      {
        name: { en: 'Video', nl: 'Video' },
        items: {
          en: ['One videographer, full day', 'Clips on the day', 'Aftermovie within 5 working days'],
          nl: ['Eén videograaf, hele dag', 'Clips op de dag zelf', 'Aftermovie binnen 5 werkdagen'],
        },
      },
      {
        name: { en: 'Full production', nl: 'Full production' },
        highlight: true,
        items: {
          en: ['Photographer and videographer', 'Aftermovie or a set of short videos', 'Photos and clips on the day'],
          nl: ['Fotograaf en videograaf', 'Aftermovie of een set korte video’s', 'Foto’s en clips op de dag zelf'],
        },
      },
    ],
    videos: [
      { url: 'https://youtu.be/d-bGMrlWDvM', title: 'Huishoudbeurs', caption: { en: 'Huishoudbeurs, RAI Amsterdam. Delivered the same day.', nl: 'Huishoudbeurs, RAI Amsterdam. Dezelfde dag geleverd.' } },
      { url: 'https://youtu.be/sJ7qC2C-PiA', title: 'Horecava', caption: { en: 'Horecava. Edited on site.', nl: 'Horecava. Op locatie gemonteerd.' } },
      { url: 'https://youtu.be/UoZSXcDSctI', title: 'METSTRADE', caption: { en: 'METSTRADE. A technical fair, easy to follow.', nl: 'METSTRADE. Een technische beurs, makkelijk te volgen.' } },
    ],
    faqSub: { en: 'What teams ask before they book video.', nl: 'Wat teams vragen voordat ze video boeken.' },
    faq: [
      {
        q: { en: 'How does same-day video work?', nl: 'Hoe werkt video op dezelfde dag?' },
        a: {
          en: 'We agree the key moments up front and edit while the event runs.',
          nl: 'We spreken de belangrijkste momenten vooraf af en monteren terwijl het event loopt.',
        },
      },
      {
        q: { en: 'Do you write the script?', nl: 'Schrijven jullie het script?' },
        a: {
          en: 'If you want. Bring a brief, or let us lead the story.',
          nl: 'Als je wilt. Kom met een briefing, of laat het verhaal aan ons over.',
        },
      },
      faqBooking,
      faqShare,
    ],
    related: ['market-madness', 'medialab-ibc-2026', 'indian-motorcycles'],
  },
  {
    slug: 'stands',
    group: 'events',
    statement: {
      en: 'You invest thousands of euros in a trade show presence. The stand build, the staff, the demos, everything has to be right. But once the stand is packed up, that investment disappears from view.',
      nl: 'Je investeert duizenden euro’s in je beursdeelname. De standbouw, het personeel, de demo’s: alles moet kloppen. Maar zodra de stand is afgebouwd, verdwijnt die investering uit beeld.',
    },
    highlight: {
      project: 'provada-2026',
      title: { en: 'Provada 2026', nl: 'Provada 2026' },
      text: {
        en: 'Stands, deals and conversations at the biggest real estate fair in the Netherlands.',
        nl: 'Stands, deals en gesprekken op de grootste vastgoedbeurs van Nederland.',
      },
      stats: [
        { value: '15', label: { en: 'hero shots on the day', nl: 'hero shots op de dag zelf' } },
        { value: '72 h', label: { en: 'to the full gallery', nl: 'tot de volledige galerij' } },
      ],
    },
    path: '/services/stands',
    seo: {
      title: { en: 'Trade Fair Stand Photography | PHAM. Creative', nl: 'Fotografie en video voor beursstands | PHAM. Creative' },
      description: {
        en: 'Trade fair stand photography and video in Amsterdam and across Europe. Same-day hero shots, fixed quotes, full usage rights.',
        nl: 'Fotografie en video voor beursstands in Amsterdam en heel Europa. Hero shots op dezelfde dag, vaste offertes, volledige gebruiksrechten.',
      },
    },
    title: { en: 'Your stand deserves more than a phone photo.', nl: 'Je stand verdient meer dan een telefoonfoto.' },
    intro: {
      en: 'Photo and video for your stand. You talk to visitors, we make the content.',
      nl: 'Foto en video voor je stand. Jij praat met bezoekers, wij maken de content.',
    },
    image: { project: 'provada-2026', index: 1 },
    blocks: [
      {
        h: { en: 'Planned in advance', nl: 'Vooraf gepland' },
        p: {
          en: 'A shot plan before the fair, so you do not have to manage us on the day.',
          nl: 'Een shotplan voor de beurs, zodat je ons op de dag niet hoeft aan te sturen.',
        },
      },
      {
        h: { en: 'A crew for your stand', nl: 'Een crew voor je stand' },
        p: {
          en: 'Your stand, product demos and customer interviews, empty and full.',
          nl: 'Je stand, productdemo’s en klantinterviews, leeg en vol.',
        },
      },
      {
        h: { en: 'Recap reels and a media bank', nl: 'Recapreels en een mediabank' },
        p: {
          en: 'Recap reels for your sponsors and partners, and a set of photos ready to use all year.',
          nl: 'Recapreels voor je sponsors en partners, en een set foto’s die je het hele jaar kunt gebruiken.',
        },
      },
      {
        h: { en: 'Same-day hero shots', nl: 'Hero shots op dezelfde dag' },
        p: {
          en: 'Ready for your sales team to post on LinkedIn while the fair is still on.',
          nl: 'Klaar voor je salesteam om op LinkedIn te zetten terwijl de beurs nog loopt.',
        },
      },
    ],
    packages: [
      {
        name: { en: 'Photography', nl: 'Fotografie' },
        items: {
          en: ['One photographer, full day', '15 photos on the day', 'Full gallery within 72 hours'],
          nl: ['Eén fotograaf, hele dag', '15 foto’s op de dag zelf', 'Volledige galerij binnen 72 uur'],
        },
      },
      {
        name: { en: 'Video', nl: 'Video' },
        items: {
          en: ['One videographer, full day', '3 to 5 clips on the day', 'Stand film within 5 working days'],
          nl: ['Eén videograaf, hele dag', '3 tot 5 clips op de dag zelf', 'Standfilm binnen 5 werkdagen'],
        },
      },
      {
        name: { en: 'Full production', nl: 'Full production' },
        highlight: true,
        items: {
          en: ['Photographer and videographer', 'Photos and clips on the day', 'Gallery and aftermovie after'],
          nl: ['Fotograaf en videograaf', 'Foto’s en clips op de dag zelf', 'Galerij en aftermovie achteraf'],
        },
      },
    ],
    faqSub: { en: 'What exhibitors ask us most.', nl: 'Wat exposanten ons het vaakst vragen.' },
    faq: [
      {
        q: { en: 'How much of our time does it take?', nl: 'Hoeveel tijd kost het ons?' },
        a: {
          en: 'One short call. After that we work on our own.',
          nl: 'Eén korte call. Daarna werken wij zelfstandig.',
        },
      },
      {
        q: { en: 'Can you cover a multi-day fair?', nl: 'Kunnen jullie een meerdaagse beurs doen?' },
        a: {
          en: 'Yes, with the same crew and a selection every evening.',
          nl: 'Ja, met dezelfde crew en elke avond een selectie.',
        },
      },
      faqMix,
      faqTravel,
    ],
    related: ['provada-2026', 'sunrock-x-welkoop', 'automotive'],
  },
  {
    slug: 'newsroom',
    group: 'events',
    statement: {
      en: 'Your event is happening now. Your content should be too.',
      nl: 'Je event gebeurt nu. Je content ook.',
    },
    highlight: {
      project: 'medialab-ibc-2026',
      title: { en: 'Medialab at IBC 2026', nl: 'Medialab op IBC 2026' },
      text: {
        en: 'A 15-person crew and an editor in RAI Amsterdam, publishing every day for three days.',
        nl: 'Een crew van 15 mensen en een editor in de RAI Amsterdam, drie dagen lang elke dag publiceren.',
      },
      stats: [
        { value: '200+', label: { en: 'qualified warm leads', nl: 'gekwalificeerde warme leads' } },
        { value: '50', label: { en: 'interviews', nl: 'interviews' } },
        { value: '3', label: { en: 'days, a recap every day', nl: 'dagen, elke dag een recap' } },
      ],
    },
    deliverables: [
      { h: { en: 'Planned upfront', nl: 'Vooraf gepland' }, p: { en: 'Who matters, which formats, and when each goes live.', nl: 'Wie ertoe doet, welke formats en wanneer alles live gaat.' } },
      { h: { en: 'Crew across the floor', nl: 'Crew over de hele vloer' }, p: { en: 'Stages, breakouts and stands covered at once.', nl: 'Podia, breakouts en stands tegelijk vastgelegd.' } },
      { h: { en: 'An editor in the venue', nl: 'Een editor op locatie' }, p: { en: 'Footage comes in and goes out finished.', nl: 'Beeld komt binnen en gaat afgewerkt de deur uit.' } },
      { h: { en: 'About 12 pieces a day', nl: 'Zo’n 12 items per dag' }, p: { en: 'Short social videos, interview clips, photo selections, daily recaps, and speaker and partner highlights.', nl: 'Korte video’s voor social, interviewclips, fotoselecties, dagelijkse recaps en highlights van sprekers en partners.' } },
    ],
    compare: {
      a: { en: 'Event coverage', nl: 'Eventregistratie' },
      b: { en: 'Newsroom', nl: 'Newsroom' },
      rows: [
        { label: { en: 'Crew', nl: 'Crew' }, a: { en: 'Photographer and or videographer', nl: 'Fotograaf en/of videograaf' }, b: { en: 'Photo, video and a dedicated editor', nl: 'Foto, video en een vaste editor' } },
        { label: { en: 'Output', nl: 'Output' }, a: { en: 'Highlights on the day, gallery after', nl: 'Highlights op de dag, galerij achteraf' }, b: { en: 'About 12 finished pieces a day', nl: 'Zo’n 12 afgewerkte items per dag' } },
        { label: { en: 'Editing', nl: 'Montage' }, a: { en: 'After the event', nl: 'Na het event' }, b: { en: 'On site, all day', nl: 'Op locatie, de hele dag' } },
      ],
    },
    path: '/services/newsroom',
    seo: {
      title: { en: 'Event Coverage & Newsroom | PHAM. Creative', nl: 'Eventverslaggeving en newsroom | PHAM. Creative' },
      description: {
        en: 'A content team embedded in your event, with an on-site editor publishing while the floor runs. For trade shows and B2B events.',
        nl: 'Een contentteam op je event, met een editor op locatie die publiceert terwijl het event loopt. Voor beurzen en B2B-events.',
      },
    },
    title: { en: 'Your event, live before you leave the floor.', nl: 'Je event online voordat je de beursvloer af bent.' },
    intro: {
      en: 'A content team inside your event, with an editor publishing all day. Built for organisers, exhibitors and brands that need more than a gallery after the event.',
      nl: 'Een contentteam op je event, met een editor die de hele dag publiceert. Voor organisatoren, exposanten en merken die meer nodig hebben dan een galerij achteraf.',
    },
    image: { project: 'medialab-ibc-2026', index: 4 },
    blocks: [
      { h: { en: 'Planned upfront', nl: 'Vooraf gepland' }, p: { en: 'Who matters, which formats, and when each goes live.', nl: 'Wie ertoe doet, welke formats en wanneer alles live gaat.' } },
      { h: { en: 'An editor in the venue', nl: 'Een editor op locatie' }, p: { en: 'About 12 finished pieces per event day.', nl: 'Zo’n 12 afgewerkte items per eventdag.' } },
    ],
    packages: [
      {
        name: { en: 'Newsroom', nl: 'Newsroom' },
        highlight: true,
        items: {
          en: ['Crew sized to your event', 'Editor on site', 'Publishing all day'],
          nl: ['Crew op maat van je event', 'Editor op locatie', 'De hele dag publiceren'],
        },
      },
    ],
    faqSub: { en: 'What organisers ask about a newsroom.', nl: 'Wat organisatoren vragen over een newsroom.' },
    faq: [
      {
        q: { en: 'How is this different from a regular package?', nl: 'Wat is het verschil met een gewoon pakket?' },
        a: {
          en: 'A regular package delivers after. The newsroom publishes during, when attention is highest.',
          nl: 'Een gewoon pakket levert achteraf. De newsroom publiceert tijdens, als de aandacht het hoogst is.',
        },
      },
      faqBooking,
      faqTravel,
      faqShare,
    ],
    related: ['medialab-ibc-2026', 'horizon-2026', 'market-madness'],
  },
  {
    slug: 'multicam',
    group: 'events',
    statement: {
      en: 'Nine talks, three cameras, one crew with Kinesis Films. That was TEDxAmsterdam 2026.',
      nl: 'Negen talks, drie camera’s, één crew met Kinesis Films. Dat was TEDxAmsterdam 2026.',
    },
    highlight: {
      project: 'tedx-amsterdam',
      title: { en: 'TEDxAmsterdam 2026, After Growth', nl: 'TEDxAmsterdam 2026, After Growth' },
      text: {
        en: 'Nine talks on three cameras, plus an aftermovie, snippets and partner reels. Made with Kinesis Films.',
        nl: 'Negen talks met drie camera’s, plus een aftermovie, snippets en partnerreels. Gemaakt met Kinesis Films.',
      },
      stats: [
        { value: '9', label: { en: 'talks recorded and edited', nl: 'talks opgenomen en gemonteerd' } },
        { value: '3', label: { en: 'cameras on stage', nl: 'camera’s op het podium' } },
      ],
    },
    deliverables: [
      { h: { en: 'Three cameras on stage', nl: 'Drie camera’s op het podium' }, p: { en: 'Wide, medium and close, each with an operator.', nl: 'Totaal, medium en close, elk met een cameraman.' } },
      { h: { en: 'Every talk edited', nl: 'Elke talk gemonteerd' }, p: { en: 'Cut, colour corrected and mixed.', nl: 'Gemonteerd, kleurgecorrigeerd en gemixt.' } },
      { h: { en: 'Snippets and reels', nl: 'Snippets en reels' }, p: { en: 'Short clips for you and your sponsors.', nl: 'Korte clips voor jou en je sponsors.' } },
    ],
    steps: [
      { h: { en: 'Plan', nl: 'Plan' }, p: { en: 'Look, shot list and run of show.', nl: 'Look, shotlist en draaiboek.' } },
      { h: { en: 'Site visit', nl: 'Locatiebezoek' }, p: { en: 'Cameras, power and sound sorted.', nl: 'Camera’s, stroom en geluid geregeld.' } },
      { h: { en: 'Show day', nl: 'Eventdag' }, p: { en: 'Every talk, backed up twice.', nl: 'Elke talk, twee keer geback-upt.' } },
      { h: { en: 'Snippets', nl: 'Snippets' }, p: { en: 'Online within days.', nl: 'Binnen een paar dagen online.' } },
      { h: { en: 'Full talks', nl: 'Volledige talks' }, p: { en: 'Ready to publish.', nl: 'Klaar om te publiceren.' } },
    ],
    audience: {
      en: 'Conferences with a real stage programme. Organisers who want talks online and sponsors happy.',
      nl: 'Congressen met een echt podiumprogramma. Organisatoren die hun talks online willen en hun sponsors tevreden.',
    },
    packages: [
      { name: { en: 'Signature', nl: 'Signature' }, items: { en: ['Three cameras', 'Talk films and an aftermovie', 'Snippets and partner reels'], nl: ['Drie camera’s', 'Talkfilms en een aftermovie', 'Snippets en partnerreels'] } },
      { name: { en: 'All-out', nl: 'All-out' }, highlight: true, items: { en: ['Six cameras', 'Everything in Signature', 'Speaker interviews and portraits'], nl: ['Zes camera’s', 'Alles uit Signature', 'Sprekersinterviews en portretten'] } },
      { name: { en: 'Full media production', nl: 'Volledige mediaproductie' }, items: { en: ['All media run by our crew', 'Stage, photo and social', 'Same day if you want it'], nl: ['Alle media door onze crew', 'Podium, foto en social', 'Op dezelfde dag als je wilt'] } },
    ],
    path: '/services/multicam',
    seo: {
      title: { en: 'Multicam Talk Recordings | PHAM. Creative', nl: 'Multicam talkregistraties | PHAM. Creative' },
      description: {
        en: 'Conference talks recorded on three cameras, edited, graded and ready for your channel. With Kinesis Films.',
        nl: 'Talks op congressen opgenomen met drie camera’s, gemonteerd, kleurgecorrigeerd en klaar voor je kanaal. Met Kinesis Films.',
      },
    },
    title: { en: 'Multicam talk recordings.', nl: 'Multicam talkregistraties.' },
    intro: {
      en: 'Your speakers are why people come. We film every talk from three angles.',
      nl: 'Je sprekers zijn waarom mensen komen. We filmen elke talk vanuit drie hoeken.',
    },
    image: { project: 'tedx-amsterdam', index: -1 },
    blocks: [
      { h: { en: 'Three cameras on stage', nl: 'Drie camera’s op het podium' }, p: { en: 'Wide, medium and close, each with an operator.', nl: 'Totaal, medium en close, elk met een cameraman.' } },
      { h: { en: 'Every talk edited', nl: 'Elke talk gemonteerd' }, p: { en: 'Cut, colour corrected and mixed.', nl: 'Gemonteerd, kleurgecorrigeerd en gemixt.' } },
    ],
    faqSub: { en: 'What conference organisers ask us most.', nl: 'Wat congresorganisatoren ons het vaakst vragen.' },
    faq: [
      {
        q: { en: 'Which events is this for?', nl: 'Voor welke events is dit?' },
        a: {
          en: 'Events where the talks are the content: TEDx, summits, knowledge days.',
          nl: 'Events waar de talks de content zijn: TEDx, summits, kennisdagen.',
        },
      },
      {
        q: { en: 'What does it cost?', nl: 'Wat kost het?' },
        a: {
          en: 'It depends on talks and cameras. You get a fixed quote after a short call.',
          nl: 'Dat hangt af van talks en camera’s. Je krijgt een vaste offerte na een korte call.',
        },
      },
      faqBooking,
      faqShare,
    ],
    related: ['tedx-amsterdam', 'young-creators', 'horizon-2026'],
  },
  {
    slug: 'retainer',
    group: 'brands',
    statement: {
      en: 'Fresh content every month, without thinking about it.',
      nl: 'Elke maand nieuwe content, zonder dat je erover na hoeft te denken.',
    },
    path: '/services/retainer',
    seo: {
      title: { en: 'Monthly content | PHAM. Creative', nl: 'Maandelijkse content | PHAM. Creative' },
      description: {
        en: 'Monthly content for social media: 4 to 12 videos a month, a fixed price and full usage rights.',
        nl: 'Maandelijkse content voor social media: 4 tot 12 video’s per maand, vaste prijs en volledige gebruiksrechten.',
      },
    },
    title: { en: 'Professional content. Every month.', nl: 'Professionele content. Elke maand.' },
    intro: {
      en: 'Recurring shoot days, campaign visuals and a monthly content plan. Built for teams that need content between their big events.',
      nl: 'Vaste shootdagen, campagnebeeld en een maandelijkse contentplanning. Voor teams die content nodig hebben tussen hun grote events door.',
    },
    image: { project: 'all4running', index: -1 },
    blocks: [
      {
        h: { en: 'Plan', nl: 'Plannen' },
        p: { en: 'Each month we agree what to make and where it runs.', nl: 'Elke maand spreken we af wat we maken en waar het draait.' },
      },
      {
        h: { en: 'Shoot and edit', nl: 'Shoot en montage' },
        p: { en: 'Recurring shoot days for social and campaign visuals, delivered ready to post.', nl: 'Vaste shootdagen voor social en campagnebeeld, klaar om te posten.' },
      },
      {
        h: { en: 'Look back', nl: 'Terugkijken' },
        p: { en: 'We check what worked and plan the next one.', nl: 'We kijken wat werkte en plannen de volgende.' },
      },
    ],
    packages: [
      {
        name: { en: 'Starter', nl: 'Starter' },
        items: {
          en: ['4 to 6 short videos', 'One shoot day', 'Ready to publish'],
          nl: ['4 tot 6 korte video’s', 'Eén shootdag', 'Klaar om te publiceren'],
        },
      },
      {
        name: { en: 'Growth', nl: 'Growth' },
        highlight: true,
        items: {
          en: ['6 to 8 videos', 'Two a week', 'Monthly planning and reporting'],
          nl: ['6 tot 8 video’s', 'Twee per week', 'Maandelijkse planning en rapportage'],
        },
      },
      {
        name: { en: 'Scale', nl: 'Scale' },
        items: {
          en: ['10 to 12 videos', 'Three a week', 'Campaigns and one contact person'],
          nl: ['10 tot 12 video’s', 'Drie per week', 'Campagnes en één aanspreekpunt'],
        },
      },
    ],
    packagesNote: {
      en: 'Photos can be added to any package. No start-up costs, cancel any time.',
      nl: 'Foto’s kun je bij elk pakket toevoegen. Geen opstartkosten, altijd opzegbaar.',
    },
    faqSub: { en: 'What brands ask about monthly content.', nl: 'Wat merken vragen over maandelijkse content.' },
    faq: [
      {
        q: { en: 'Do we need to bring ideas?', nl: 'Moeten we zelf ideeën aanleveren?' },
        a: { en: 'No. We make a plan every month and check it with you.', nl: 'Nee. We maken elke maand een plan en checken het met je.' },
      },
      {
        q: { en: 'What if we do not like it?', nl: 'Wat als het ons niet bevalt?' },
        a: { en: 'Two rounds of changes are included. We fix it.', nl: 'Twee revisierondes zitten erin. We lossen het op.' },
      },
      {
        q: { en: 'How long is the contract?', nl: 'Hoe lang is het contract?' },
        a: { en: 'Month to month.', nl: 'Per maand.' },
      },
      faqShare,
    ],
    related: ['all4running', 'peak-design', 'young-creators'],
  },
  {
    slug: 'image-bank',
    group: 'brands',
    statement: {
      en: 'Your people and your office, for the website, LinkedIn and every CV you send.',
      nl: 'Je mensen en je kantoor, voor de website, LinkedIn en elk cv dat je verstuurt.',
    },
    path: '/services/image-bank',
    seo: {
      title: { en: 'Employer Branding Photography: Team & Office | PHAM. Creative', nl: 'Beeldbankfotografie: team en kantoor | PHAM. Creative' },
      description: {
        en: 'Team portraits and office photos for your image bank: website, LinkedIn, CVs and hiring. Based in Amsterdam.',
        nl: 'Teamportretten en sfeerfoto’s van je kantoor voor je beeldbank: website, LinkedIn, cv’s en werving. Gevestigd in Amsterdam.',
      },
    },
    title: { en: 'Your team, at its best.', nl: 'Je team op z’n best.' },
    intro: {
      en: 'Team portraits and office photos for your image bank.',
      nl: 'Teamportretten en sfeerfoto’s van je kantoor voor je beeldbank.',
    },
    image: { project: 'saxum-office', index: -1 },
    blocks: [
      {
        h: { en: 'Team portraits', nl: 'Teamportretten' },
        p: {
          en: 'One look for the whole team. For your site, LinkedIn and the CVs you send to clients.',
          nl: 'Eén look voor het hele team. Voor je site, LinkedIn en de cv’s die je naar klanten stuurt.',
        },
      },
      {
        h: { en: 'Office photos', nl: 'Sfeerfoto’s van je kantoor' },
        p: {
          en: 'Your office with people in it. An image bank for your website, socials and hiring.',
          nl: 'Je kantoor met mensen erin. Een beeldbank voor je website, socials en werving.',
        },
      },
    ],
    packages: [
      {
        name: { en: 'Team portraits', nl: 'Teamportretten' },
        items: {
          en: ['Set and lighting at your office', 'One look for everyone', 'First 15 portraits included'],
          nl: ['Set en licht op je kantoor', 'Eén look voor iedereen', 'De eerste 15 portretten inbegrepen'],
        },
      },
      {
        name: { en: 'Portraits and office', nl: 'Portretten en kantoor' },
        highlight: true,
        items: {
          en: ['Team portraits', 'Office photos with people at work', 'One half or full day'],
          nl: ['Teamportretten', 'Sfeerfoto’s met mensen aan het werk', 'Eén halve of hele dag'],
        },
      },
    ],
    plan: {
      h: { en: 'One visit, everything done', nl: 'Eén bezoek, alles klaar' },
      p: {
        en: 'We walk the office first, then shoot portraits and office photos in one go. Best on a day the whole team is in.',
        nl: 'Eerst lopen we door het kantoor, daarna maken we portretten en sfeerfoto’s in één keer. Het best op een dag dat het hele team er is.',
      },
    },
    galleryTitle: { en: 'From the office', nl: 'Van kantoor' },
    close: {
      head: { en: 'New office or new faces?', nl: 'Nieuw kantoor of nieuwe gezichten?' },
      sub: { en: 'Tell us the team size and the date, and you get one fixed quote.', nl: 'Stuur ons de teamgrootte en de datum, en je krijgt één vaste offerte.' },
    },
    faqSub: { en: 'What teams ask us most.', nl: 'Wat teams ons het vaakst vragen.' },
    faq: [
      {
        q: { en: 'How long does it take?', nl: 'Hoe lang duurt het?' },
        a: { en: 'Usually half a day for portraits and office photos together. Bigger teams take longer.', nl: 'Meestal een halve dag voor portretten en sfeerfoto’s samen. Grotere teams duren langer.' },
      },
      {
        q: { en: 'Can we use the photos everywhere?', nl: 'Mogen we de foto’s overal gebruiken?' },
        a: { en: 'Yes. Website, LinkedIn, CVs and print. Full usage rights are in the quote.', nl: 'Ja. Website, LinkedIn, cv’s en print. Volledige gebruiksrechten zitten in de offerte.' },
      },
      faqTravel,
    ],
    related: ['saxum-office', 'sunrock-x-welkoop', 'all4running'],
  },
  {
    slug: 'travel',
    group: 'brands',
    statement: {
      en: 'People book a trip after they have seen it.',
      nl: 'Mensen boeken een reis nadat ze hem gezien hebben.',
    },
    path: '/services/travel',
    seo: {
      title: { en: 'Travel photo and video for travel agencies | PHAM. Creative', nl: 'Reisfotografie en -video voor reisorganisaties | PHAM. Creative' },
      description: {
        en: 'Destination photos, trip films and reels for travel agencies and tour operators. Shot on the trip itself, yours to keep for your own image bank.',
        nl: 'Bestemmingsfoto’s, reisfilms en reels voor reisbureaus en touroperators. Gemaakt op de reis zelf, voor je eigen beeldbank.',
      },
    },
    title: { en: 'Places people want to book.', nl: 'Plekken die mensen willen boeken.' },
    intro: {
      en: 'Photo and video for travel agencies and tour operators, shot on the trip itself.',
      nl: 'Foto en video voor reisbureaus en touroperators, gemaakt op de reis zelf.',
    },
    image: { project: 'agrigento-exhibition', index: -1 },
    blocks: [
      {
        h: { en: 'Destination shoot', nl: 'Bestemmingsshoot' },
        p: { en: 'We go on our own, ahead of your guests, and photograph the place: landscapes, streets, food and people, in the right light.', nl: 'We gaan zelf, vóór je gasten, en fotograferen de plek: landschappen, straten, eten en mensen, in het juiste licht.' },
      },
      {
        h: { en: 'Joining a group trip', nl: 'Meereizen met een groep' },
        p: { en: 'We travel with your guests and film what they live through. Real moments, and we ask before anyone ends up in your marketing.', nl: 'We reizen mee met je gasten en filmen wat zij beleven. Echte momenten, en we vragen toestemming voordat iemand in je marketing komt.' },
      },
      {
        h: { en: 'Your own image bank', nl: 'Je eigen beeldbank' },
        p: { en: 'Everything we shoot on the trip is yours to keep. Use it on your site, in brochures and on socials for seasons to come.', nl: 'Alles wat we op de reis maken is van jou. Gebruik het op je site, in brochures en op socials, seizoenen lang.' },
      },
      {
        h: { en: 'One trip, every channel', nl: 'Eén reis, elk kanaal' },
        p: { en: 'For example, a week in Sicily gives you the hero photo for the destination page, a brochure spread and vertical reels for the launch.', nl: 'Een week Sicilië levert bijvoorbeeld de hoofdfoto voor de bestemmingspagina, een spread in de brochure en verticale reels voor de lancering.' },
      },
    ],
    audience: {
      en: 'Travel agencies and tour operators who sell with images. We fly out from Amsterdam.',
      nl: 'Reisbureaus en touroperators die verkopen met beeld. We vliegen vanuit Amsterdam.',
    },
    packages: [
      {
        name: { en: 'Destination photos', nl: 'Bestemmingsfoto’s' },
        items: {
          en: ['A photographer on location', 'Edited gallery for web and print', 'Full usage rights'],
          nl: ['Een fotograaf op locatie', 'Bewerkte galerij voor web en print', 'Volledige gebruiksrechten'],
        },
      },
      {
        name: { en: 'Travel film', nl: 'Reisfilm' },
        items: {
          en: ['A videographer on location', 'A short travel film', 'Vertical reels'],
          nl: ['Een videograaf op locatie', 'Een korte reisfilm', 'Verticale reels'],
        },
      },
      {
        name: { en: 'Photo and video', nl: 'Foto en video' },
        highlight: true,
        items: {
          en: ['Photographer and videographer', 'Gallery and travel film', 'Reels from the same trip'],
          nl: ['Fotograaf en videograaf', 'Galerij en reisfilm', 'Reels van dezelfde reis'],
        },
      },
    ],
    packagesNote: {
      en: 'Every package comes with full usage rights. The photos go into your own image bank.',
      nl: 'Elk pakket met volledige gebruiksrechten. De foto’s gaan in je eigen beeldbank.',
    },
    plan: {
      h: { en: 'Planned before we fly', nl: 'Gepland voordat we vliegen' },
      p: {
        en: 'A shot list per stop, the light and timing checked. On location we know what to shoot.',
        nl: 'Een shotlist per stop, licht en timing gecheckt. Op locatie weten we wat we schieten.',
      },
    },
    galleryTitle: { en: 'From the road', nl: 'Onderweg' },
    close: {
      head: { en: 'New route or season coming up?', nl: 'Nieuwe route of nieuw seizoen?' },
      sub: { en: 'Send the destination and dates for one fixed quote.', nl: 'Stuur de bestemming en data voor één vaste offerte.' },
    },
    faqSub: { en: 'What travel teams ask us most.', nl: 'Wat reisteams ons het vaakst vragen.' },
    faq: [
      {
        q: { en: 'Where do you travel?', nl: 'Waar reizen jullie naartoe?' },
        a: { en: 'Wherever your trips go. Travel and stay are in the quote.', nl: 'Overal waar je reizen naartoe gaan. Reis en verblijf zitten in de offerte.' },
      },
      {
        q: { en: 'Can we keep using the photos later?', nl: 'Kunnen we de foto’s later blijven gebruiken?' },
        a: { en: 'Yes. They go into your own image bank, for every channel and every season.', nl: 'Ja. Ze gaan in je eigen beeldbank, voor elk kanaal en elk seizoen.' },
      },
      {
        q: { en: 'Can you join a group trip?', nl: 'Kunnen jullie meereizen met een groep?' },
        a: { en: 'Yes. We stay out of the way and ask before anyone ends up in your marketing.', nl: 'Ja. We lopen niet in de weg en vragen toestemming voordat iemand in je marketing komt.' },
      },
      faqBooking,
    ],
    related: ['agrigento-exhibition', 'peak-design', 'marketgarden'],
  },
];

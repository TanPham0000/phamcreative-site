/**
 * Facts that appear on more than one page. Change them here, never in a page.
 * No prices on the site (Tân, 5 Dec 2026): prices go in quotes only.
 */

export const contact = {
  bookingUrl: 'https://cal.com/phamcreative/20min',
  // All mail goes to info@. No phone number on the site (Tân, 5 Dec 2026).
  email: 'info@phamcreative.nl',
  // Where the contact questionnaire posts its answers (Formspree, Web3Forms
  // or our own function). Empty: the form opens the visitor's mail app
  // with the brief filled in, addressed to info@.
  // Formspree form URL (https://formspree.io/f/...), set in .env as PUBLIC_FORM_ENDPOINT.
  // Empty: the form opens the visitor's mail app instead.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
  instagram: 'https://www.instagram.com/pham.creative/',
  linkedin: 'https://www.linkedin.com/company/phamcreative/',
  kvk: '84706619',
  vat: 'NL004003742B52',
  city: 'Amsterdam',
  founded: 2020,
};

type T = { en: string; nl: string };

export const nav: { href: string; label: T }[] = [
  { href: '/projects', label: { en: 'Projects', nl: 'Projecten' } },
  { href: '/services', label: { en: 'Services', nl: 'Diensten' } },
  { href: '/about', label: { en: 'About', nl: 'Over ons' } },
  { href: '/contact', label: { en: 'Contact', nl: 'Contact' } },
];

export const cta = {
  book: { en: 'Book a 20-min call', nl: 'Plan een call van 20 min' },
  bookShort: { en: 'Book a call', nl: 'Plan een call' },
  email: { en: 'Email Tân', nl: 'Mail Tân' },
};

export type Service = {
  slug: string;
  href: string;
  name: T;
  summary: T;
  includes: { en: string[]; nl: string[] };
};

export const services: Service[] = [
  {
    slug: 'photography',
    href: '/services/photography',
    name: { en: 'Event photography', nl: 'Eventfotografie' },
    summary: {
      en: 'Stand, speakers, networking and the moments in between. Edited, usage-ready photos with full rights.',
      nl: 'Stand, sprekers, netwerken en alles daartussen. Bewerkte foto’s, direct bruikbaar, met volledige gebruiksrechten.',
    },
    includes: {
      en: ['Stand and booth coverage', 'Speakers and stage', 'Networking and guests', 'Same-day selects on request'],
      nl: ['Stand en beursvloer', 'Sprekers en podium', 'Netwerken en gasten', 'Selectie op dezelfde dag, op aanvraag'],
    },
  },
  {
    slug: 'videography',
    href: '/services/videography',
    name: { en: 'Event video', nl: 'Eventvideo' },
    summary: {
      en: 'Aftermovies, interviews and short cuts for LinkedIn and Instagram, edited while the event is still trending.',
      nl: 'Aftermovies, interviews en korte clips voor LinkedIn en Instagram, gemonteerd terwijl je event nog trending is.',
    },
    includes: {
      en: ['Aftermovie', 'Interviews and testimonials', 'Social cuts', 'Speaker session recordings'],
      nl: ['Aftermovie', 'Interviews en testimonials', 'Social clips', 'Opnames van sessies'],
    },
  },
  {
    slug: 'full-production',
    href: '/services',
    name: { en: 'Full production', nl: 'Full production' },
    summary: {
      en: 'Photo and video from one crew, on one quote.',
      nl: 'Foto en video van één crew, in één offerte.',
    },
    includes: {
      en: ['Photographer and videographer', 'Aftermovie and photo set', 'Same-day hero shots', 'One fixed quote'],
      nl: ['Fotograaf en videograaf', 'Aftermovie en fotoset', 'Hero shots op dezelfde dag', 'Eén vaste offerte'],
    },
  },
  {
    slug: 'newsroom',
    href: '/services/newsroom',
    name: { en: 'Event newsroom', nl: 'Eventnewsroom' },
    summary: {
      en: 'A full crew with an on-site editor, publishing daily recaps and interviews during the event.',
      nl: 'Een complete crew met editor op locatie, die tijdens het event dagelijks recaps en interviews publiceert.',
    },
    includes: {
      en: ['Crew sized to the event', 'On-site editor', 'Daily recaps', 'Interviews and partner reels'],
      nl: ['Crew op maat van het event', 'Editor op locatie', 'Dagelijkse recaps', 'Interviews en partnerreels'],
    },
  },
];

export const moreServices: { href: string; label: T }[] = [
  { href: '/services/stands', label: { en: 'Trade fair stands', nl: 'Content voor beursstands' } },
  { href: '/services/multicam', label: { en: 'Multicam', nl: 'Multicam' } },
  { href: '/services/retainer', label: { en: 'Monthly content', nl: 'Maandelijkse content' } },
];


export const process: { title: T; time: T; text: T }[] = [
  {
    title: { en: 'Call', nl: 'Call' },
    time: { en: '20 minutes', nl: '20 minuten' },
    text: {
      en: 'Tell us about the event. You get a fixed quote.',
      nl: 'Vertel ons over het event. Je krijgt een vaste offerte.',
    },
  },
  {
    title: { en: 'Plan', nl: 'Planning' },
    time: { en: 'Before the doors open', nl: 'Voor de deuren opengaan' },
    text: {
      en: 'A moodboard, a shot list and delivery times, agreed up front.',
      nl: 'Een moodboard, een shotlist en levertijden, vooraf afgesproken.',
    },
  },
  {
    title: { en: 'Show day', nl: 'Eventdag' },
    time: { en: 'On the floor', nl: 'Op de vloer' },
    text: {
      en: 'We shoot all day, and edit on site if you need it.',
      nl: 'We schieten de hele dag, en monteren op locatie als je dat wilt.',
    },
  },
  {
    title: { en: 'Same day', nl: 'Dezelfde dag' },
    time: { en: 'While it is trending', nl: 'Terwijl het trending is' },
    text: {
      en: 'Highlights in your inbox while people are still posting.',
      nl: 'Highlights in je inbox terwijl mensen nog posten.',
    },
  },
  {
    title: { en: 'Full delivery', nl: 'Volledige levering' },
    time: { en: 'Full usage rights', nl: 'Volledige gebruiksrechten' },
    text: {
      en: 'Everything, ready for LinkedIn, press and next year’s campaign.',
      nl: 'Alles, klaar voor LinkedIn, pers en de campagne van volgend jaar.',
    },
  },
];

export const proof: { value: string; label: T }[] = [
  { value: '350+', label: { en: 'projects since 2020', nl: 'projecten sinds 2020' } },
  { value: '200+', label: { en: 'qualified leads for Medialab at IBC', nl: 'gekwalificeerde leads voor Medialab op IBC' } },
  { value: '50', label: { en: 'interviews filmed at IBC', nl: 'interviews gefilmd op IBC' } },
  { value: '15', label: { en: 'crew on the floor at IBC', nl: 'crewleden op de beursvloer van IBC' } },
];

/** Client names. Swap for SVG logos in src/assets/logos when they are in. */
export const clients = [
  'TEDx Amsterdam',
  'Intertraffic',
  'Metstrade',
  'Horecava',
  'Huishoudbeurs',
  'Medialab',
  'Provada',
  'Gemeente Amsterdam',
  'Zycus',
  'Sunrock',
];

export const testimonials: { quote: T; name: string; company: string }[] = [
  {
    quote: {
      en: 'Thank you Tân Pham, we’re so happy you help us capturing all the beautiful TEDxAmsterdam moments.',
      nl: 'Thank you Tân Pham, we’re so happy you help us capturing all the beautiful TEDxAmsterdam moments.',
    },
    name: 'Yeni Joseph',
    company: 'TEDx Amsterdam',
  },
  {
    quote: { en: 'Love the content. You did a great job.', nl: 'Love the content. You did a great job.' },
    name: 'Daan Terlingen',
    company: 'Sunrock',
  },
];

export const faq: { q: T; a: T }[] = [
  {
    q: { en: 'Can we book only photo or only video?', nl: 'Kunnen we alleen foto of alleen video boeken?' },
    a: {
      en: 'Yes. Some events only need photos, others only a film. Often a mix works best: a photographer all day, video for the key moments. On smaller jobs one person can shoot both. For bigger events a separate photographer and videographer get you more, and faster. We advise on the call, based on what you want to do with the content.',
      nl: 'Ja. Sommige events hebben alleen foto’s nodig, andere alleen een film. Vaak werkt een mix het best: een fotograaf de hele dag, video voor de belangrijkste momenten. Bij kleinere klussen kan één persoon allebei doen. Bij grotere events krijg je met een aparte fotograaf en videograaf meer, en sneller. We adviseren in de call, op basis van wat je met de content wilt doen.',
    },
  },
  {
    q: { en: 'How does pricing work?', nl: 'Hoe komt de prijs tot stand?' },
    a: {
      en: 'One fixed quote after a 20-minute call. Crew, equipment, travel and usage rights included.',
      nl: 'Eén vaste offerte na een call van 20 minuten. Crew, apparatuur, reiskosten en gebruiksrechten inbegrepen.',
    },
  },
  {
    q: { en: 'How fast do we get the content?', nl: 'Hoe snel krijgen we de content?' },
    a: {
      en: 'Highlights on the day. The full set by the date in your quote.',
      nl: 'Highlights op de dag zelf. De volledige set op de datum in je offerte.',
    },
  },
  {
    q: { en: 'Do you work outside Amsterdam?', nl: 'Werken jullie ook buiten Amsterdam?' },
    a: {
      en: 'Yes, across Europe. Travel is in the quote.',
      nl: 'Ja, in heel Europa. Reiskosten zitten in de offerte.',
    },
  },
  {
    q: { en: 'Can you scale the production team to our event?', nl: 'Kunnen jullie de crew afstemmen op ons event?' },
    a: {
      en: 'Yes. From a single photographer to a team covering several halls, stages and activations. We build the crew around your schedule and what you need delivered.',
      nl: 'Ja. Van één fotograaf tot een team over meerdere hallen, podia en activaties. We stellen de crew samen rond je programma en wat je opgeleverd wilt hebben.',
    },
  },
  {
    q: { en: 'Can you publish content during the event?', nl: 'Kunnen jullie tijdens het event al content publiceren?' },
    a: {
      en: 'Yes. With our on-site newsroom we edit and publish photo and video throughout the event, following a content plan we agree with you.',
      nl: 'Ja. Met onze newsroom op locatie monteren en publiceren we foto en video tijdens het hele event, volgens een contentplan dat we samen afspreken.',
    },
  },
  {
    q: { en: 'Can you cover a multi-day fair?', nl: 'Kunnen jullie een meerdaagse beurs vastleggen?' },
    a: {
      en: 'Yes. Same crew every day, with a selection every evening.',
      nl: 'Ja. Elke dag dezelfde crew, met elke avond een selectie.',
    },
  },
  {
    q: { en: 'What do you need from us for a quote?', nl: 'Wat hebben jullie nodig voor een offerte?' },
    a: {
      en: 'The date, the venue and what you want out of it.',
      nl: 'De datum, de locatie en wat je eraan wilt overhouden.',
    },
  },
];

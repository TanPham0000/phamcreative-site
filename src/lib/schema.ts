// Structured data (schema.org JSON-LD). Search engines and AI assistants read
// this to understand who PHAM. Creative is, what it offers and what it made.
// Base.astro always prints the organisation and the website; pages add their
// own nodes (service, FAQ, project, breadcrumbs) through the `schema` prop.
import type { Lang } from '../i18n';
import { localize } from '../i18n';
import { contact } from '../data/site';
import { serviceNames } from '../data/service-names';
import { showLangs, type Show } from '../data/shows';

export const SITE = 'https://phamcreative.nl';
const ORG = `${SITE}/#org`;
const WEB = `${SITE}/#website`;
type T = { en: string; nl: string };
type Node = Record<string, unknown>;

// Show pages have one address, whatever their language.
const abs = (path: string, lang: Lang) => new URL(showLangs[path] ? path : localize(path, lang), SITE).href.replace(/\/$/, '') || SITE;
const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function organization(lang: Lang): Node {
  return {
    '@type': ['ProfessionalService', 'Organization'],
    '@id': ORG,
    name: 'PHAM. Creative',
    alternateName: ['PHAM Creative', 'PHAM Amsterdam', 'PHAM. Creative Amsterdam', 'PHAM'],
    url: SITE,
    logo: `${SITE}/favicon-192.png`,
    image: `${SITE}/og-share.jpg`,
    email: contact.email,
    description: lang === 'nl'
      ? 'Eventfotografie en -video uit Amsterdam voor beurzen, congressen en merken. Alleen foto, alleen video of een complete productie.'
      : 'Event photo and video studio in Amsterdam for trade fairs, conferences and brands. Just photo, just video, or a full production.',
    slogan: 'Event photo and video for trade fairs and conferences.',
    founder: { '@type': 'Person', name: 'Tân Pham', jobTitle: 'Founder' },
    address: { '@type': 'PostalAddress', addressLocality: 'Amsterdam', addressCountry: 'NL' },
    areaServed: [{ '@type': 'Country', name: 'Netherlands' }, { '@type': 'Place', name: 'Europe' }],
    knowsLanguage: ['en', 'nl'],
    knowsAbout: ['Event photography', 'Event videography', 'Trade fair photography', 'Conference video', 'Aftermovies', 'Multicam recording', 'Corporate portraits', 'Office photography'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'info@phamcreative.nl', availableLanguage: ['English', 'Dutch'], url: abs('/contact', lang) },
    sameAs: ['https://www.instagram.com/pham.creative/', 'https://www.linkedin.com/company/phamcreative/'],
    vatID: contact.vat,
    identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: contact.kvk },
  };
}

export function website(lang: Lang): Node {
  return { '@type': 'WebSite', '@id': WEB, url: SITE, name: 'PHAM. Creative', alternateName: ['PHAM', 'PHAM Amsterdam'], inLanguage: lang === 'nl' ? 'nl-NL' : 'en-GB', publisher: { '@id': ORG } };
}

export function breadcrumbs(items: { name: string; path: string }[], lang: Lang): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path, lang) })),
  };
}

export function faqPage(items: { q: T; a: T }[], lang: Lang): Node | null {
  if (!items?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: strip(f.q[lang]), acceptedAnswer: { '@type': 'Answer', text: strip(f.a[lang]) } })),
  };
}

export function service(s: { slug: string; path: string; title: T; intro: T; seo: { description: T } }, lang: Lang): Node {
  return {
    '@type': 'Service',
    '@id': `${abs(s.path, lang)}#service`,
    name: serviceNames[s.slug]?.[lang] ?? strip(s.title[lang]),
    description: strip(s.seo.description[lang] || s.intro[lang]),
    url: abs(s.path, lang),
    provider: { '@id': ORG },
    areaServed: [{ '@type': 'City', name: 'Amsterdam' }, { '@type': 'Country', name: 'Netherlands' }, { '@type': 'Place', name: 'Europe' }],
    availableLanguage: ['en', 'nl'],
  };
}

export function project(p: { slug: string; en: { title: string; description: string }; nl?: { title?: string; description?: string }; client?: string; year?: string | number; image?: string }, lang: Lang): Node {
  const loc = lang === 'nl' && p.nl?.title ? p.nl : p.en;
  return {
    '@type': 'CreativeWork',
    '@id': `${abs(`/projects/${p.slug}`, lang)}#work`,
    name: loc.title,
    description: strip(loc.description ?? p.en.description),
    url: abs(`/projects/${p.slug}`, lang),
    creator: { '@id': ORG },
    ...(p.client ? { sourceOrganization: { '@type': 'Organization', name: p.client } } : {}),
    ...(p.year ? { dateCreated: String(p.year).slice(0, 4) } : {}),
    ...(p.image ? { image: new URL(p.image, SITE).href } : {}),
    inLanguage: lang === 'nl' ? 'nl-NL' : 'en-GB',
  };
}

/** A Show Slot: the offer on a trade show page, with its price, place and period. */
export function showSlot(s: Show): Node {
  const url = abs(`/${s.slug}`, s.lang);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `${s.short} Show Slot ${s.start.slice(0, 4)}`,
    serviceType: s.lang === 'nl' ? 'Foto en video op je beursstand' : 'Trade fair stand photo and video',
    description: `${s.slot.what} ${s.slot.lead}`,
    url,
    image: new URL(s.ogImage, SITE).href,
    provider: { '@id': ORG },
    areaServed: { '@type': 'Place', name: s.venue, address: { '@type': 'PostalAddress', addressLocality: 'Amsterdam', addressCountry: 'NL' } },
    audience: { '@type': 'BusinessAudience', audienceType: s.lang === 'nl' ? `Exposanten op ${s.event}` : `Exhibitors at ${s.event}` },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: s.slot.h, itemListElement: s.slot.items.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) },
    offers: {
      '@type': 'Offer',
      url: `${url}#boek`,
      priceCurrency: 'EUR',
      priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: s.slot.priceFrom, priceCurrency: 'EUR', unitText: 'slot', valueAddedTaxIncluded: false },
      availabilityEnds: s.end,
    },
  };
}

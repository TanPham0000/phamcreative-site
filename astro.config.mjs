// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://phamcreative.nl',
  trailingSlash: 'never',
  build: { format: 'file' },

  // English stays on today's URLs, Dutch lives under /nl.
  i18n: {
    locales: ['en', 'nl'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  // Old Framer addresses that still get visits.
  redirects: {
    '/helsinki/terms': '/helsinki',
    '/partners': '/about',
    '/30min': 'https://cal.com/phamcreative/20min',
    // Older Framer addresses Google still crawls (Search Console 404s, Dec 2026).
    '/photography': '/services/photography',
    '/videography': '/services/videography',
    '/styles': '/',
    '/works': '/projects',
    '/works/agrigento-exhibition': '/projects/agrigento-exhibition',
    '/works/all4running': '/projects/all4running',
    '/works/automotive': '/projects/automotive',
    '/works/horizon-2026': '/projects/horizon-2026',
    '/works/indian-motorcycles': '/projects/indian-motorcycles',
    '/works/market-madness': '/projects/market-madness',
    '/works/marketgarden': '/projects/marketgarden',
    '/works/medialab-ibc-2026': '/projects/medialab-ibc-2026',
    '/works/peak-design': '/projects/peak-design',
    '/works/provada-2026': '/projects/provada-2026',
    '/works/sunrock-x-welkoop': '/projects/sunrock-x-welkoop',
    '/works/tedx-amsterdam': '/projects/tedx-amsterdam',
    '/works/young-creators': '/projects/young-creators',
  },


  // Prefetch on hover so the next page feels instant.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },

  image: {
    // Project photos currently live on Framer's CDN. They are optimised at
    // build time, so the live site never calls Framer.
    remotePatterns: [{ protocol: 'https', hostname: 'framerusercontent.com' }],
    layout: 'constrained',
    responsiveStyles: true,
  },

  fonts: [
    {
      provider: fontProviders.fontshare(),
      name: 'Switzer',
      cssVariable: '--font-switzer',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Be Vietnam Pro',
      cssVariable: '--font-vietnam',
      weights: [400, 500, 800],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext', 'vietnamese'],
      fallbacks: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Space Mono',
      cssVariable: '--font-spacemono',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['SF Mono', 'Menlo', 'monospace'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-GB', nl: 'nl-NL' } },
      filter: (page) => !/\/(slush|lab[a-z-]*)(\/|$)/.test(page),
    }),
  ],
});

/**
 * Single source of truth for all data: company, product, sizes, prices, URLs, contacts, brand colors and
 * measurement IDs. Components, seo.ts, the build scripts and the Pages Function read from here.
 * All visible copy (SL/HR) lives in src/i18n.ts.
 *
 * Missing data is a visible placeholder in square brackets, e.g. "[CENA]". It may be shown on the site only
 * in a preview build (VITE_PREVIEW=1); scripts/check-dist.js fails a production build while one is left.
 * IDs that are not set yet are empty strings ("") and simply switch the feature off.
 */

export type Lang = 'sl' | 'hr'
export const langs: Lang[] = ['sl', 'hr']

export type SizeId = 'M' | 'L' | 'XL'

export interface Size {
  id: SizeId
  /** Length x width in cm. */
  length: number
  width: number
  /** Dog weight range in kg. max null = no upper limit. */
  minKg: number
  maxKg: number | null
  /** Price "from", in EUR, as shown: a number once known, a placeholder until then. */
  priceFrom: number | '[CENA]'
  /** Base name in public/images (<image>.webp 1600 wide and <image>-800.webp). Placeholder until it exists. */
  image: string
}

export const config = {
  // DNS stays at GoDaddy: www is the main host, the bare domain is forwarded to it (see README).
  siteUrl: 'https://www.doggyjogi.com',
  siteName: 'DoggyJogi',
  /** Cloudflare Pages project (doggyjogi.pages.dev). */
  pagesProject: 'doggyjogi',

  company: {
    legalName: 'Enigma 101 Global j.d.o.o.',
    /** Address, registry and tax numbers for the privacy policy. Placeholder until filled. */
    details: '[PODATKI PODJETJA]',
    country: 'HR',
  },

  contact: {
    /** Google Workspace mailbox on doggyjogi.com (not created yet). */
    email: '[KONTAKT E-MAIL]',
  },

  /** "Last updated" of the privacy policy (ISO). */
  privacyUpdated: '2026-12-07',

  product: {
    /** Launch season, shown on the page. */
    launch: { sl: 'pomlad 2027', hr: 'proljeće 2027.' },
    /** Size of the early-bird group and its launch discount. */
    earlyBird: { count: 100, discountPercent: 10 },
    /** Outer cover washing temperature in °C. */
    washTemp: 60,
    /** Hours until the foam is fully expanded after unpacking. */
    expandHours: '24-48',
    currency: 'EUR',
    sizes: [
      { id: 'M', length: 80, width: 60, minKg: 15, maxKg: 25, priceFrom: '[CENA]', image: 'size-m' },
      { id: 'L', length: 100, width: 70, minKg: 25, maxKg: 40, priceFrom: '[CENA]', image: 'size-l' },
      { id: 'XL', length: 120, width: 80, minKg: 40, maxKg: null, priceFrom: '[CENA]', image: 'size-xl' },
    ] as Size[],
    /** Separate U-shaped bolster on three sides (add-on). */
    bolster: { priceFrom: '[CENA]' as number | '[CENA]' },
    heroImage: 'hero',
  },

  /** Size quiz rules (src/quiz.ts). */
  quiz: {
    minKg: 5,
    maxKg: 80,
    defaultKg: 25,
    /** Below this weight there is no bed yet; sign-up is still possible. */
    smallDogKg: 15,
    /** A dog that sleeps stretched out and is within this many kg of its size's upper limit gets one size up. */
    stretchMarginKg: 3,
  },

  links: {
    home: { sl: '/', hr: '/hr' },
    privacy: { sl: '/zasebnost', hr: '/hr/privatnost' },
    thanks: { sl: '/hvala', hr: '/hr/hvala' },
    api: '/api/waitlist',
  },

  /** Brand colors, injected as CSS variables by seo.ts. */
  theme: {
    themeColor: '#22262E',
    ink: '#22262E',
    bg: '#F5F5F2',
    surface: '#FFFFFF',
    muted: '#555A63',
    line: '#DEDDD6',
    /** Amber accent: button and highlight backgrounds (ink text on it: 7:1). */
    accent: '#E8A13A',
    accentHover: '#D98F26',
    accentSoft: '#FBEBD2',
    /**
     * Accent as text on the light background. #C47A12 reaches only 3.1:1 on #F5F5F2, so it is used for large
     * text (24 px and up). Smaller accent text uses accentTextSmall (5:1).
     */
    accentText: '#C47A12',
    accentTextSmall: '#94590A',
  },

  measurement: {
    /** Meta Pixel (dataset) ID, public. Empty = no Pixel and no Conversions API call. */
    metaPixelId: '' as string,
    /** Graph API version for the Conversions API. */
    metaGraphVersion: 'v23.0',
    /** Google Search Console meta tag content (google-site-verification). Empty = no tag. */
    googleSiteVerification: '' as string,
    /** Cloudflare Web Analytics is injected by Cloudflare Pages once enabled (cookieless). */
    cloudflareWebAnalytics: true,
  },

  /** Omnisend: the contact gets this tag plus one per quiz answer; the segment is built on it in Omnisend. */
  omnisend: {
    apiUrl: 'https://api.omnisend.com/v5/contacts',
    waitlistTag: 'waitlist-doggyjogi',
    segmentName: 'Čakalna lista - DoggyJogi',
    consentSource: 'doggyjogi.com waitlist form',
  },

  /** YouTube video for the video facade. Empty = no video section. */
  video: { youtubeUrl: '' as string, poster: 'video-poster' },
}

/** True if a value is a placeholder like "[CENA]". */
export const isPlaceholder = (v: unknown): v is string => typeof v === 'string' && /^\[[^\]]+\]$/.test(v)

/** "129 €" or "[CENA] €" (placeholder stays visible in preview builds). */
export const euro = (v: number | string, lang: Lang) =>
  typeof v === 'number' ? `${v.toLocaleString(lang === 'hr' ? 'hr-HR' : 'sl-SI')} €` : `${v} €`

export const sizeById = (id: SizeId) => config.product.sizes.find((s) => s.id === id)!

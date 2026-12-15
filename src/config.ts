/**
 * Single source of truth for all data: company, product, sizes, prices, URLs, contacts, brand colors and
 * measurement IDs. Components, seo.ts, the build scripts and the Pages Function read from here.
 * All visible copy (SL/HR) lives in src/i18n.ts.
 *
 * Missing data is a visible placeholder in square brackets, e.g. "[VPIŠI E-MAIL]". It may be shown on the site only
 * in a preview build (VITE_PREVIEW=1); scripts/check-dist.js fails a production build while one is left.
 * IDs that are not set yet are empty strings ("") and simply switch the feature off.
 */

export type Lang = 'sl' | 'hr'
export const langs: Lang[] = ['sl', 'hr']

export type SizeId = 'M' | 'L' | 'XL'
/** Two models with the same mattress: flat ("Ravna") and with a bolster built into the removable cover ("Z robom"). */
export type ModelId = 'flat' | 'bolster'

export interface Size {
  id: SizeId
  /** Length x width of the lying surface in cm (the same for both models). */
  length: number
  width: number
  /** Dog weight range in kg. max null = no upper limit. */
  minKg: number
  maxKg: number | null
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
    /** Address, registry and tax numbers for the privacy policy, per language. */
    details: {
      sl: 'Gajeva ulica 42, 10000 Zagreb, Hrvaška, MB 6171923, MBS 081673164, ID za DDV HR03945849423',
      hr: 'Gajeva ulica 42, 10000 Zagreb, Hrvatska, MB 6171923, MBS 081673164, OIB 03945849423',
    },
    country: 'HR',
  },

  contact: {
    /** Google Workspace mailbox on doggyjogi.com (not created yet). */
    email: '[VPIŠI E-MAIL]',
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
      // From the technical drawing (rev. v3): length x width = sleeping area in cm. The model with bolster is
      // 20 cm longer and 10 cm wider outside (M 80 x 60, L 100 x 70, XL 120 x 80). minKg 0 = "up to maxKg".
      { id: 'M', length: 60, width: 50, minKg: 0, maxKg: 12, image: 'size-m' },
      { id: 'L', length: 80, width: 60, minKg: 12, maxKg: 25, image: 'size-l' },
      { id: 'XL', length: 100, width: 70, minKg: 25, maxKg: 40, image: 'size-xl' },
    ] as Size[],
    /** Models, in display order. Names and descriptions are in src/i18n.ts (models). No prices before launch. */
    models: ['flat', 'bolster'] as ModelId[],
    heroImage: 'hero',
  },

  /** Size quiz rules (src/quiz.ts). */
  quiz: {
    minKg: 5,
    maxKg: 80,
    defaultKg: 25,
    /** Dog length nose to base of tail, slider range and start value in cm. */
    minCm: 30,
    maxCm: 120,
    defaultCm: 70,
    /** Below this weight there is no bed yet; sign-up is still possible. 0 = M covers the smallest dogs. */
    smallDogKg: 0,
    /** A dog that sleeps stretched out and is within this many kg of its size's upper limit gets one size up. */
    stretchMarginKg: 3,
  },

  links: {
    home: { sl: '/', hr: '/hr' },
    privacy: { sl: '/zasebnost', hr: '/hr/privatnost' },
    thanks: { sl: '/hvala', hr: '/hr/hvala' },
    api: '/api/waitlist',
  },

  /**
   * Brand colors, injected as --dj-* CSS variables by seo.ts and exposed as Tailwind tokens in src/index.css
   * (bg-plum, text-charcoal, ...). Components use the tokens only, never hex values.
   * Contrast (WCAG): charcoal on ivory 14:1, plum on ivory 11.9:1, white on plum 13.2:1, plum on butter 9.4:1,
   * muted on ivory 5.1:1 and on white 5.6:1, error on white 7.4:1. Butter is never text on ivory or white (1.3:1).
   */
  theme: {
    /** <meta name="theme-color">. */
    themeColor: '#3D2942',
    /** Deep Plum: brand color (logo, headings, primary buttons, footer, dark sections). */
    plum: '#3D2942',
    plumHover: '#2E1F32',
    /** Light plum: borders, selected states, soft panels. */
    plumSoft: '#E9E1EB',
    /** Warm Butter: accent only (badges, highlights, icons, secondary buttons). Never a large area. */
    butter: '#F4D88A',
    butterHover: '#EBC96A',
    /** Soft Ivory: page and section background. */
    ivory: '#F7F3ED',
    /** Charcoal: body text. */
    charcoal: '#262329',
    /** White: cards, form fields, text on plum. */
    white: '#FFFFFF',
    /** Grey text for descriptions; also form field borders (3:1 or more against white and ivory). */
    muted: '#6E6570',
    /** Decorative lines and card borders. */
    line: '#E9E1EB',
    /** Error messages (kept red, never butter). */
    error: '#A3261B',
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

/** True if a value is a placeholder like "[VPIŠI E-MAIL]". */
export const isPlaceholder = (v: unknown): v is string => typeof v === 'string' && /^\[[^\]]+\]$/.test(v)

export const sizeById = (id: SizeId) => config.product.sizes.find((s) => s.id === id)!

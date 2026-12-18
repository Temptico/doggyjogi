# doggyjogi.com

Landing page with a waitlist for the DoggyJogi orthopedic dog bed (a brand of Enigma 101 Global j.d.o.o.).
One goal: collect as many waitlist sign-ups as possible and measure demand per size before ordering stock.
Slovenian at `/` (default), Croatian at `/hr`. Same stack and hosting as kodraapps.com.

Stack: Vite 8, TypeScript, Tailwind CSS v4, React API compiled to Preact (`@preact/preset-vite`), lucide icons,
self-hosted Nunito (headings) and Inter (text). Static prerendered HTML on Cloudflare Pages, one Pages Function
for the waitlist.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:5173 (`/api` is proxied to `npm run pages:dev`) |
| `npm run build` | ESLint (no warnings), tsc, client + SSR build, prerender, font subsetting, `scripts/check-dist.js` |
| `npm run build:preview` | Same with `VITE_PREVIEW=1`: visible placeholders such as `[VPIŠI E-MAIL]` are allowed |
| `npm run preview` | Serves `dist/` on http://localhost:4173 (no Function) |
| `npm run pages:dev` | Serves `dist/` and the Function with wrangler on http://127.0.0.1:8788 (secrets from `.dev.vars`) |
| `npm run images` | `media/<name>.(jpg,png,webp)` -> `public/images/<name>.webp` (1600) and `-800.webp`. Commit the result. |
| `npm run og` | OG images (`public/og/doggyjogi-sl.png`, `-hr.png`) and icons from config/i18n. Commit the result. |

## How it is built

- `src/config.ts`: the only source of data (company, product, sizes, prices, URLs, contacts, colors, Pixel ID,
  Search Console tag, Omnisend tag names).
- `src/i18n.ts`: every visible text, SL and HR side by side.
- `src/routes.ts`: every page, derived from config. Each route has an HTML entry file (identical copies of
  `index.html`: `hr.html`, `zasebnost.html`, `hr/privatnost.html`, `hvala.html`, `hr/hvala.html`, `404.html`,
  `hr/404.html`; Cloudflare Pages serves the nearest `404.html`, so `/hr/...` gets the Croatian one).
- `src/quiz.ts`: size and model logic (Z robom if the dog sleeps curled up, likes to lean or is a senior) and Omnisend tags, shared by the page and the Function.
- `seo.ts`: title, description, canonical, hreflang (sl, hr, x-default), OG/Twitter, JSON-LD (Organization +
  WebSite + FAQPage from `src/faq.ts`), `sitemap.xml` (lastmod from git), `robots.txt`, `llms.txt`.
- Only the home pages (`INTERACTIVE` in `src/routes.ts`) load the app JavaScript (quiz and form). The other
  pages are plain HTML. Every page loads `public/consent.js` (2 KB): consent banner, Meta Pixel, events.
- `functions/media/[name].ts` serves the hero video (`/media/dog-walks-in.mp4`, the file in `public/images`) with
  HTTP Range support. Pages answers Range requests for static files with the whole file, and iPhones do not play
  a video without partial responses. The local dev and preview servers map `/media/` to `/images/`.
- `scripts/check-dist.js` fails the build on en/em dashes, visible TODOs, an invalid `VITE_PREVIEW`, and, in a
  production build, any placeholder in square brackets.
- URLs have no trailing slash.

## Placeholders

While a value is missing it stays visible in square brackets. The production build fails until all are filled:

| Placeholder | Where |
| --- | --- |
| `[VPIŠI E-MAIL]` | `config.contact.email` |
| `[PODATKI PODJETJA]` | `config.company.details` (address, registry, OIB) |

Empty strings switch a feature off instead: `config.measurement.metaPixelId`, `googleSiteVerification`,
`config.video.youtubeUrl`.

## Images

Put the photos in `media/` as `hero`, `size-m`, `size-l`, `size-xl` (4:3) and `video-poster` (16:9), any of jpg,
png, webp, then `npm run images` and `npm run build`. Until a file exists the page shows a labeled placeholder.
No stock photos of other brands.

## Waitlist: `/api/waitlist`

`functions/api/waitlist.ts` accepts the form (JSON from the page, or a normal form post without JavaScript; a
refused form post is redirected to `#final-form-invalid|server|rate`, a message in the bottom form),
checks honeypot, e-mail, consent and a per-IP rate limit (5 per 10 minutes per isolate), then:

1. Omnisend: `POST /v5/contacts`, status `subscribed` with a consent record (source, time, IP, user agent),
   `firstName`, tags and custom properties (`dog_*`, `budget`, `recommended_size`, `recommended_model`, `utm_*`).
   Tags: `waitlist-doggyjogi`, `jezik-sl|hr`, `velikost-M|L|XL|premajhen`, `teza-30-35`,
   `starost-mladicek|odrasel|starejsi`, `spanje-stegnjen|zvit|naslonjen|razlicno`, `sklepi-da|ne|ne-vem`,
   `urin-da|obcasno|ne`, `budget-do-100|100-150|150-200|200-plus`, `model-ravna|z-robom`,
   `utm-<source>` (or `kviz-ni-izpolnjen` without the quiz).
2. If Omnisend fails or has no key: Google Sheets through `apps-script/waitlist-fallback.gs` (setup in the file).
3. Meta Conversions API: `Lead` with hashed e-mail, IP, user agent, `_fbp`/`_fbc`, `velikost`, `model`, and the same
   `event_id` as the browser Pixel event on `/hvala` (deduplication). Sent only when the visitor accepted cookies on the
   banner (the form sends `adsConsent`; owner's decision, 15.12.2026, replaces "every sign-up" of 7.12.2026); the
   privacy policy says so.

### Omnisend setup

1. Create the account, Store settings > API keys > Create API key (permissions: Contacts read/write).
2. `npx wrangler pages secret put OMNISEND_API_KEY --project-name doggyjogi`
3. Audience > Segments > New: "Čakalna lista - DoggyJogi", condition: tag `waitlist-doggyjogi`.
4. Automation: welcome e-mail triggered by "Contact subscribed" with tag `waitlist-doggyjogi` (SL/HR by tag `jezik-*`).

### Meta setup

1. Events Manager > Connect data > Web > create the dataset (Pixel). Put its ID in `config.measurement.metaPixelId`.
2. Dataset > Settings > Conversions API > Generate access token.
   `npx wrangler pages secret put META_CAPI_TOKEN --project-name doggyjogi`
3. Testing: Events Manager > Test events > copy the code,
   `npx wrangler pages secret put META_TEST_EVENT_CODE --project-name doggyjogi`, sign up once, check that `Lead`
   arrives from both Browser and Server and is deduplicated. Delete the secret afterwards.

Events: `PageView` (after consent), `ViewContent` (sizes section seen), `QuizStart`, `QuizComplete` (custom,
`velikost`, `u_rob`), `Lead` (on `/hvala`, `velikost`).

## Secrets and variables

| Name | Kind | Where |
| --- | --- | --- |
| `OMNISEND_API_KEY` | secret | Cloudflare Pages project `doggyjogi` |
| `META_CAPI_TOKEN` | secret | Cloudflare Pages |
| `META_TEST_EVENT_CODE` | secret, temporary | Cloudflare Pages (testing only) |
| `SHEETS_FALLBACK_URL` | secret | Cloudflare Pages (Apps Script /exec URL) |
| `SHEETS_FALLBACK_TOKEN` | secret | Cloudflare Pages and Apps Script property `TOKEN` |
| `CLOUDFLARE_API_TOKEN` | GitHub secret | Account > Cloudflare Pages > Edit |
| `CLOUDFLARE_ACCOUNT_ID` | GitHub secret | |
| `VITE_PREVIEW` | GitHub variable | `1` while placeholders remain, empty for production |

Locally: copy `.dev.vars.example` to `.dev.vars` for `npm run pages:dev`, and `.env.example` to `.env.local`.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys on every push to `main` with
`wrangler pages deploy` (direct upload, no Git integration). First time only:

```bash
npx wrangler pages project create doggyjogi --production-branch main
```

`public/_headers`: CSP (allows Meta Pixel), HSTS, X-Frame-Options, Referrer-Policy,
Permissions-Policy, caching, and `X-Robots-Tag: noindex` on per-deploy `*.pages.dev` URLs (doggyjogi.pages.dev itself is readable until the domain is attached; restore its noindex then). `public/_redirects`: 301s.

Cloudflare Web Analytics is not used (owner's decision 16.12.2026): it is not in the privacy policy and the CSP
does not allow its script. To use it later, add it to the policy (src/i18n.ts) and to the CSP first.

## DNS (doggyjogi.com at GoDaddy), not done yet

Same as kodraapps.com: `www.doggyjogi.com` is the main address, the bare domain is forwarded to it.

1. Cloudflare: Workers & Pages > doggyjogi > Custom domains > add `www.doggyjogi.com`.
2. GoDaddy DNS: CNAME `www` -> `doggyjogi.pages.dev`.
3. GoDaddy > Forwarding: `doggyjogi.com` -> `https://www.doggyjogi.com`, Permanent (301), no masking.
4. E-mail (once the Google Workspace mailbox exists): MX `smtp.google.com`, SPF `v=spf1 include:_spf.google.com ~all`,
   DKIM `google._domainkey` from the Admin console, DMARC `_dmarc` TXT `v=DMARC1; p=none`.
5. Search Console: Domain property, or the meta tag via `config.measurement.googleSiteVerification`.

## Video

- Site: `src/components/VideoFacade.tsx` (click-to-load youtube-nocookie.com) with `public/video-facade.js`.
  Not on the page yet: set `config.video.youtubeUrl`, place the component and add the script tag.
- Ads: Remotion project in `video/` (own package.json, excluded from lint and the site build).
  `cd video && npm install && npm run studio`, `npm run render` writes `video/out/*.mp4` (9:16 and 4:5, SL and HR).

## Content rules

Always "DoggyJogi". Plain hyphens only. No invented reviews, ratings, numbers or prices. No health promises
("zdravi", "odpravi bolečino", "zdravljenje artritisa", "priporočajo veterinarji"); allowed: "udobje",
"opora sklepom", "razbremeni pritisk", "za starejše in večje pse".

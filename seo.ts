/**
 * Build-time SEO: <title>, meta description, canonical, hreflang (sl, hr, x-default), Open Graph and Twitter
 * tags, JSON-LD (Organization + WebSite + FAQPage, no Product or rating), sitemap.xml, robots.txt and llms.txt.
 * Everything is derived from src/config.ts, src/i18n.ts and src/routes.ts.
 */
import { execFileSync } from 'node:child_process'
import type { HtmlTagDescriptor } from 'vite'
import { config, isPlaceholder, langs, type Lang } from './src/config.ts'
import { dict, fill } from './src/i18n.ts'
import { faqItems } from './src/faq.ts'
import { counterpart, routes, type Route } from './src/routes.ts'

const { siteUrl } = config
const url = (path: string) => (path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`)

interface PageMeta {
  title: string
  description: string
  noindex: boolean
}

export const ogImage = (lang: Lang) => `doggyjogi-${lang}.png`

export function pageMeta(route: Route): PageMeta {
  const m = dict[route.lang].meta
  const vars = { count: config.product.earlyBird.count, percent: config.product.earlyBird.discountPercent }
  switch (route.kind) {
    case 'home':
      return { title: m.homeTitle, description: fill(m.homeDescription, vars), noindex: false }
    case 'privacy':
      return { title: m.privacyTitle, description: m.privacyDescription, noindex: false }
    case 'thanks':
      return { title: m.thanksTitle, description: m.thanksDescription, noindex: true }
    case 'notFound':
      return { title: m.notFoundTitle, description: fill(m.homeDescription, vars), noindex: true }
  }
}

const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' })

/** Brand colors from config as CSS variables (light only: the palette is defined for a light page). */
export function themeCss(): string {
  const vars = Object.entries(config.theme)
    .filter(([k]) => k !== 'themeColor')
    .map(([k, v]) => `--dj-${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${v}`)
    .join(';')
  return `:root{${vars};color-scheme:light}`
}

function jsonLd(route: Route) {
  if (route.kind !== 'home') return null
  const orgId = `${siteUrl}/#organization`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: config.siteName,
        url: url('/'),
        logo: `${siteUrl}/icon-512.png`,
        parentOrganization: { '@type': 'Organization', name: config.company.legalName },
        ...(isPlaceholder(config.contact.email) ? {} : { email: config.contact.email }),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: url('/'),
        name: config.siteName,
        inLanguage: langs.map((l) => (l === 'sl' ? 'sl-SI' : 'hr-HR')),
        publisher: { '@id': orgId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url(route.path)}#faq`,
        inLanguage: route.lang === 'sl' ? 'sl-SI' : 'hr-HR',
        mainEntity: faqItems(route.lang).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

export function headTags(route: Route): HtmlTagDescriptor[] {
  const page = pageMeta(route)
  const href = url(route.path)
  const image = `${siteUrl}/og/${ogImage(route.lang)}`
  const tags: HtmlTagDescriptor[] = [
    { tag: 'title', children: page.title, injectTo: 'head-prepend' },
    meta({ name: 'description', content: page.description }),
    meta({ name: 'theme-color', content: config.theme.themeColor }),
    { tag: 'style', children: themeCss(), injectTo: 'head' },
    meta({ property: 'og:type', content: 'website' }),
    meta({ property: 'og:locale', content: route.lang === 'hr' ? 'hr_HR' : 'sl_SI' }),
    meta({ property: 'og:locale:alternate', content: route.lang === 'hr' ? 'sl_SI' : 'hr_HR' }),
    meta({ property: 'og:site_name', content: config.siteName }),
    meta({ property: 'og:title', content: page.title }),
    meta({ property: 'og:description', content: page.description }),
    meta({ property: 'og:url', content: href }),
    meta({ property: 'og:image', content: image }),
    meta({ property: 'og:image:width', content: '1200' }),
    meta({ property: 'og:image:height', content: '630' }),
    meta({ property: 'og:image:alt', content: dict[route.lang].meta.ogTitle }),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
    meta({ name: 'twitter:title', content: page.title }),
    meta({ name: 'twitter:description', content: page.description }),
    meta({ name: 'twitter:image', content: image }),
  ]

  if (config.measurement.googleSiteVerification) {
    tags.push(meta({ name: 'google-site-verification', content: config.measurement.googleSiteVerification }))
  }

  if (page.noindex) {
    tags.push(meta({ name: 'robots', content: 'noindex' }))
  } else {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href }, injectTo: 'head' })
    for (const l of langs) {
      tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: l, href: url(counterpart(route, l)) }, injectTo: 'head' })
    }
    tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: url(counterpart(route, 'sl')) }, injectTo: 'head' })
  }

  // The hero poster is the largest element of the first screen: fetch it early and first.
  if (route.kind === 'home') {
    tags.push({ tag: 'link', attrs: { rel: 'preload', as: 'image', href: '/images/dog-walks-in.webp', fetchpriority: 'high' }, injectTo: 'head' })
  }

  const ld = jsonLd(route)
  if (ld) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(ld).replace(/</g, '\\u003c'),
      injectTo: 'head',
    })
  }
  return tags
}

/**
 * Source files per page kind. The sitemap's lastmod is the date of the last git commit that touched one of
 * them, so it only changes when the page does. Needs the full git history (CI: fetch-depth 0).
 */
const pageSources: Partial<Record<Route['kind'], string[]>> = {
  home: ['src/pages/HomePage.tsx', 'src/components', 'src/config.ts', 'src/i18n.ts', 'src/quiz.ts'],
  privacy: ['src/pages/PrivacyPage.tsx', 'src/i18n.ts'],
}

const gitDates = new Map<string, string>()
function lastCommitDate(files: string[]): string {
  const key = files.join('|')
  if (!gitDates.has(key)) {
    let date = ''
    try {
      date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    } catch {
      // No git: fall back to the build date below.
    }
    gitDates.set(key, date || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Ljubljana' }))
  }
  return gitDates.get(key)!
}

export function sitemapXml(): string {
  const urls = routes
    .filter((r) => !pageMeta(r).noindex)
    .map((r) => {
      const alternates = [
        ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(counterpart(r, l))}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(counterpart(r, 'sl'))}"/>`,
      ].join('\n')
      return `  <url>\n    <loc>${url(r.path)}</loc>\n    <lastmod>${lastCommitDate(pageSources[r.kind] ?? ['src'])}</lastmod>\n${alternates}\n  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`
}

/** Plain-text summary for AI assistants (https://llmstxt.org). */
export function llmsTxt(): string {
  const p = config.product
  const t = dict.sl
  const sizes = p.sizes
    .map((s) => {
      const kg = s.maxKg === null ? `${s.minKg}+ kg` : `${s.minKg}-${s.maxKg} kg`
      return `- ${s.id}: ležalna površina ${s.length} x ${s.width} cm, za pse ${kg}`
    })
    .join('\n')
  return `# ${config.siteName}

> ${fill(t.meta.homeDescription, { count: p.earlyBird.count, percent: p.earlyBird.discountPercent })}

DoggyJogi je ortopedska postelja za večje in starejše pse (blagovna znamka podjetja ${config.company.legalName}).
Postelja še ni v prodaji: lansiranje je načrtovano za ${p.launch.sl}. Na strani se lahko prijaviš na čakalno listo.

## Izdelek

- Memory pena zgoraj, nosilna visokoelastična pena spodaj.
- Notranja vodoodporna prevleka v celoti obda peno.
- Snemljiva zunanja prevleka: zgoraj velur, spodaj protizdrsno dno, pranje na ${p.washTemp} °C.
- Dva modela z isto vzmetnico: ${t.models.flat.name} (brez roba) in ${t.models.bolster.name} (rob vgrajen v snemljivo prevleko).
- ${t.sizes.price}
- Dostava vakumirano in zvito iz skladišča v EU.

## Velikosti

${sizes}

## Strani

- Slovenščina: ${url(config.links.home.sl)}
- Hrvatski: ${url(config.links.home.hr)}
- Politika zasebnosti: ${url(config.links.privacy.sl)}
`
}

/** Placeholders still in config, printed at build time (the build fails on visible ones unless VITE_PREVIEW=1). */
export function configWarnings(): string[] {
  const out: string[] = []
  const walk = (v: unknown, path: string) => {
    if (isPlaceholder(v)) out.push(`${path} = ${v}`)
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k)
  }
  walk(config, 'config')
  if (!config.measurement.metaPixelId) out.push('config.measurement.metaPixelId is empty (no Pixel, no Conversions API)')
  return out
}

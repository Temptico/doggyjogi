/**
 * Every page of the site, derived from config. Used by vite.config.ts (build inputs), seo.ts (meta,
 * sitemap), the prerender step and the client entry. Each route needs its HTML entry file (`file`),
 * an identical copy of index.html; the build stops with a list if one is missing.
 */
import { config, type Lang } from './config.ts'

export type RouteKind = 'home' | 'privacy' | 'thanks' | 'notFound'

export interface Route {
  /** URL path without trailing slash ("/" for the home page). */
  path: string
  /** HTML entry file relative to the project root. */
  file: string
  kind: RouteKind
  lang: Lang
  /** false = static page: the prerender step ships it without the app JavaScript. */
  hydrate: boolean
}

/**
 * Only pages with the quiz or a form load the app JavaScript. Every other page is plain prerendered HTML.
 * The consent banner, the Meta Pixel and the Lead event on /hvala come from the small plain script
 * public/consent.js, which every page loads (it is not the app bundle).
 */
export const INTERACTIVE: RouteKind[] = ['home']

const fileFor = (path: string) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

const route = (path: string, kind: RouteKind, lang: Lang): Route => ({
  path,
  file: fileFor(path),
  kind,
  lang,
  hydrate: INTERACTIVE.includes(kind),
})

const { links } = config

export const routes: Route[] = [
  route(links.home.sl, 'home', 'sl'),
  route(links.home.hr, 'home', 'hr'),
  route(links.privacy.sl, 'privacy', 'sl'),
  route(links.privacy.hr, 'privacy', 'hr'),
  route(links.thanks.sl, 'thanks', 'sl'),
  route(links.thanks.hr, 'thanks', 'hr'),
  // Cloudflare Pages serves the nearest 404.html up the path, so /hr/... gets the Croatian one.
  route('/404', 'notFound', 'sl'),
  route('/hr/404', 'notFound', 'hr'),
]

export const routeByFile = (file: string) => routes.find((r) => r.file === file.replace(/\\/g, '/'))
export const routeByPath = (path: string) => routes.find((r) => r.path === path)

/** The same page in the other language, for the language switch and hreflang. */
export function counterpart(route: Pick<Route, 'kind' | 'lang'>, lang: Lang): string {
  if (route.kind === 'privacy') return links.privacy[lang]
  if (route.kind === 'thanks') return links.thanks[lang]
  return links.home[lang]
}

import type { ComponentType } from 'react'
import type { Route, RouteKind } from './routes'

export interface PageProps {
  route: Route
}

type Loader = () => Promise<{ default: ComponentType<PageProps> }>

/** Page module per route kind. Keep in sync with `pageModules` in entry-server.tsx. */
export const pageLoaders: Record<RouteKind, Loader> = {
  home: () => import('./pages/HomePage.tsx'),
  // Static pages (hydrate: false), listed for completeness.
  privacy: () => import('./pages/PrivacyPage.tsx'),
  thanks: () => import('./pages/ThanksPage.tsx'),
  notFound: () => import('./pages/NotFoundPage.tsx'),
}

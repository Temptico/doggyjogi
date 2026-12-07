import { StrictMode, type ComponentType } from 'react'
import { renderToString } from 'react-dom/server'
import type { PageProps } from './pageLoaders'
import { routeByPath, routes, type RouteKind } from './routes'
import HomePage from './pages/HomePage'
import PrivacyPage from './pages/PrivacyPage'
import ThanksPage from './pages/ThanksPage'
import NotFoundPage from './pages/NotFoundPage'

const pages: Record<RouteKind, ComponentType<PageProps>> = {
  home: HomePage,
  privacy: PrivacyPage,
  thanks: ThanksPage,
  notFound: NotFoundPage,
}

/** Manifest keys of the page chunks, used by scripts/prerender.js to add modulepreload links. */
export const pageModules: Record<RouteKind, string> = {
  home: 'src/pages/HomePage.tsx',
  privacy: 'src/pages/PrivacyPage.tsx',
  thanks: 'src/pages/ThanksPage.tsx',
  notFound: 'src/pages/NotFoundPage.tsx',
}

export { routes }

export function render(path: string) {
  const route = routeByPath(path)!
  const Page = pages[route.kind]
  return renderToString(
    <StrictMode>
      <Page route={route} />
    </StrictMode>,
  )
}

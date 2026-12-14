import type { ReactNode } from 'react'
import { dict } from '../i18n'
import type { Route } from '../routes'
import { ConsentBanner } from './ConsentBanner'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  return (
    <>
      <a
        href="#content"
        className="sr-only z-50 rounded-full bg-plum px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {dict[route.lang].nav.skip}
      </a>
      <Header route={route} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer route={route} />
      <ConsentBanner route={route} />
    </>
  )
}

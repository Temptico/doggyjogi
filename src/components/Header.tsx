import { config } from '../config'
import { dict } from '../i18n'
import type { Route } from '../routes'
import { LangSwitch } from './LangSwitch'
import { Logo } from './Logo'

export function Header({ route }: { route: Route }) {
  const t = dict[route.lang]
  const home = config.links.home[route.lang]
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <a href={home} aria-label={t.nav.home} className="inline-flex min-h-11 items-center">
          <Logo />
        </a>
        <div className="flex items-center gap-2">
          <LangSwitch route={route} />
          <a href={route.kind === 'home' ? '#kviz' : `${home}#kviz`} className="btn-primary hidden px-5 sm:inline-flex">
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  )
}

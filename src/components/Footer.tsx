import { config, isPlaceholder } from '../config'
import { dict, fill } from '../i18n'
import type { Route } from '../routes'
import { LangSwitch } from './LangSwitch'
import { Logo } from './Logo'

export function Footer({ route }: { route: Route }) {
  const t = dict[route.lang]
  const email = config.contact.email
  return (
    <footer id="noga" className="on-plum bg-plum text-white">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2">
        <div className="space-y-3">
          <Logo onPlum />
          {/* No full stop in the copy: the company name ends with one ("j.d.o.o."). */}
          <p className="text-sm text-plum-soft">{fill(t.footer.brandOf, { company: config.company.legalName })}</p>
        </div>
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-semibold">{t.footer.contact}: </span>
            {isPlaceholder(email) ? email : (
              <a href={`mailto:${email}`} className="underline underline-offset-2">
                {email}
              </a>
            )}
          </p>
          <ul className="flex flex-wrap items-center gap-x-4">
            <li>
              <a href={config.links.privacy[route.lang]} className="inline-flex min-h-11 items-center underline underline-offset-2">
                {t.footer.privacy}
              </a>
            </li>
            <li>
              {/* Reopens the consent banner (public/consent.js). */}
              <button type="button" data-consent-open className="inline-flex min-h-11 items-center underline underline-offset-2">
                {t.footer.cookies}
              </button>
            </li>
          </ul>
          <LangSwitch route={route} onPlum />
        </div>
      </div>
    </footer>
  )
}

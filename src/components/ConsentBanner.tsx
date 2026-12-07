import { config } from '../config'
import { dict } from '../i18n'
import type { Route } from '../routes'

/**
 * Cookie consent banner. Prerendered hidden; public/consent.js shows it (class "dj-consent-open" on <html>)
 * while no decision is stored, and handles both buttons. "Zavrni" and "Sprejmi" look the same on purpose.
 */
export function ConsentBanner({ route }: { route: Route }) {
  const t = dict[route.lang].consent
  return (
    <div
      id="consent"
      role="region"
      aria-label={t.label}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface shadow-[0_-8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="container-page flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">
          {t.text}{' '}
          <a href={config.links.privacy[route.lang]} className="underline underline-offset-2">
            {t.more}
          </a>
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-3">
          <button type="button" data-consent="reject" className="btn-secondary">
            {t.reject}
          </button>
          <button type="button" data-consent="accept" className="btn-secondary">
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  )
}

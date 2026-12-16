import { langs, type Lang } from '../config'
import { dict } from '../i18n'
import { counterpart, type Route } from '../routes'

const label: Record<Lang, { short: string; name: string }> = {
  sl: { short: 'SL', name: 'Slovenščina' },
  hr: { short: 'HR', name: 'Hrvatski' },
}

/** SL / HR links to the same page in the other language. onPlum = the footer copy, which gets its own label. */
export function LangSwitch({ route, className = '', onPlum = false }: { route: Route; className?: string; onPlum?: boolean }) {
  return (
    <nav aria-label={onPlum ? dict[route.lang].nav.languageFooter : dict[route.lang].nav.language} className={className}>
      <ul className="flex items-center gap-1">
        {langs.map((l) => {
          const current = l === route.lang
          return (
            <li key={l}>
              <a
                href={counterpart(route, l)}
                hrefLang={l}
                lang={l}
                aria-current={current ? 'page' : undefined}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-semibold ${
                  current
                    ? onPlum
                      ? 'bg-butter text-plum'
                      : 'bg-plum text-white'
                    : onPlum
                      ? 'text-white hover:bg-plum-hover'
                      : 'text-plum hover:bg-plum-soft'
                }`}
              >
                <span aria-hidden="true">{label[l].short}</span>
                <span className="sr-only">{label[l].name}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

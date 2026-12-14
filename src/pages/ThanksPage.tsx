import { CircleCheck } from 'lucide-react'
import { Layout } from '../components/Layout'
import { config } from '../config'
import { dict, fill } from '../i18n'
import type { PageProps } from '../pageLoaders'

/**
 * Shown after a sign-up. Static HTML: public/consent.js fires the Pixel Lead here (same event_id as the
 * Conversions API event sent by the Function), once the visitor has accepted the Pixel.
 */
export default function ThanksPage({ route }: PageProps) {
  const t = dict[route.lang].thanks
  const p = config.product
  return (
    <Layout route={route}>
      <section className="container-page max-w-2xl py-16 text-center">
        <CircleCheck className="mx-auto mb-4 h-14 w-14 text-plum" aria-hidden="true" />
        <h1 className="mb-4 text-4xl font-semibold">{t.title}</h1>
        <p className="mb-3 text-lg">{fill(t.text, { launch: p.launch[route.lang] })}</p>
        <p className="mb-3 text-lg font-semibold">
          {fill(t.discount, { count: p.earlyBird.count, percent: p.earlyBird.discountPercent })}
        </p>
        <p className="mb-8 text-muted">{t.spam}</p>
        <a href={config.links.home[route.lang]} className="btn-secondary">
          {t.back}
        </a>
      </section>
    </Layout>
  )
}

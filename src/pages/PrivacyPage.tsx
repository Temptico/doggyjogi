import { Layout } from '../components/Layout'
import { config } from '../config'
import { dict, fill } from '../i18n'
import type { PageProps } from '../pageLoaders'

export default function PrivacyPage({ route }: PageProps) {
  const t = dict[route.lang].privacy
  const vars = { company: config.company.legalName, details: config.company.details[route.lang], email: config.contact.email }
  const date = new Date(config.privacyUpdated).toLocaleDateString(route.lang === 'hr' ? 'hr-HR' : 'sl-SI', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return (
    <Layout route={route}>
      <article className="container-page max-w-3xl py-12">
        <h1 className="mb-2 text-4xl font-semibold">{t.title}</h1>
        <p className="mb-2 text-sm text-muted">{fill(t.updated, { date })}</p>
        <p className="mb-8 rounded-2xl bg-butter p-4 text-sm font-semibold text-plum">{t.draft}</p>
        {t.sections.map((s) => (
          <section key={s.h} className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold">{s.h}</h2>
            {s.p.map((para) => (
              <p key={para} className="mb-3 leading-relaxed">
                {fill(para, vars)}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Layout>
  )
}

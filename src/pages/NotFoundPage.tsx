import { Layout } from '../components/Layout'
import { config } from '../config'
import { dict } from '../i18n'
import type { PageProps } from '../pageLoaders'

export default function NotFoundPage({ route }: PageProps) {
  const t = dict[route.lang].notFound
  return (
    <Layout route={route}>
      <section className="container-page max-w-2xl py-20 text-center">
        <h1 className="mb-4 text-4xl font-semibold">{t.title}</h1>
        <p className="mb-8 text-lg text-muted">{t.text}</p>
        <a href={config.links.home[route.lang]} className="btn-primary">
          {t.back}
        </a>
      </section>
    </Layout>
  )
}

import { BedDouble, Layers, Package, PawPrint, Shirt, ShieldCheck, Sparkles, Timer, MoveHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Faq } from '../components/Faq'
import { Layout } from '../components/Layout'
import { Picture } from '../components/Picture'
import { Quiz } from '../components/Quiz'
import { WaitlistForm } from '../components/WaitlistForm'
import { config, euro } from '../config'
import { dict, fill } from '../i18n'
import type { PageProps } from '../pageLoaders'
import type { QuizAnswers, QuizResult } from '../quiz'
import { weightLabel } from '../sizes'

const solutionIcons = [Layers, Shirt, ShieldCheck, BedDouble]
const howIcons = [Package, MoveHorizontal, Timer]

export default function HomePage({ route }: PageProps) {
  const lang = route.lang
  const t = dict[lang]
  const p = config.product
  const early = { count: p.earlyBird.count, percent: p.earlyBird.discountPercent }
  const vars = { ...early, temp: p.washTemp, launch: p.launch[lang], hours: p.expandHours }
  // Quiz answers, shared with the second form at the bottom of the page.
  const [quiz, setQuiz] = useState<{ answers: QuizAnswers; result: QuizResult }>()

  return (
    <Layout route={route}>
      {/* 1. Hero */}
      <section className="container-page grid gap-8 pt-8 pb-14 sm:pt-14 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow mb-3">{t.hero.eyebrow}</p>
          <h1 className="mb-4 text-4xl leading-tight font-semibold sm:text-5xl">{t.hero.title}</h1>
          <p className="mb-6 text-lg leading-relaxed text-muted">{fill(t.hero.subtitle, vars)}</p>
          <a href="#kviz" className="btn-primary w-full text-lg sm:w-auto">
            {t.hero.cta}
          </a>
          <p className="mt-4 flex items-start gap-2 font-semibold">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-text-sm" aria-hidden="true" />
            {fill(t.hero.earlyBird, early)}
          </p>
        </div>
        <Picture
          name={p.heroImage}
          alt={t.hero.imageAlt}
          placeholder={t.hero.placeholder}
          sizes="(min-width: 768px) 480px, 100vw"
          priority
        />
      </section>

      {/* 2. Problem */}
      <section aria-labelledby="problem" className="bg-surface py-14">
        <div className="container-page">
          <h2 id="problem" className="mb-8 text-3xl font-semibold">
            {t.problem.title}
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {t.problem.items.map((item) => (
              <li key={item.title} className="rounded-3xl border border-line bg-bg p-6">
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Solution */}
      <section aria-labelledby="resitev" className="py-14">
        <div className="container-page">
          <h2 id="resitev" className="mb-2 text-3xl font-semibold">
            {t.solution.title}
          </h2>
          <p className="mb-8 text-lg text-muted">{t.solution.lead}</p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {t.solution.items.map((item, i) => {
              const Icon = solutionIcons[i]
              return (
                <li key={item.title} className="flex gap-4 rounded-3xl border border-line bg-surface p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent">
                    <Icon className="h-6 w-6 text-ink" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="mb-1 text-xl font-semibold">{item.title}</h3>
                    <p className="leading-relaxed text-muted">{fill(item.text, vars)}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 4. Quiz */}
      <section id="kviz" aria-labelledby="kviz-title" className="bg-ink py-14 text-bg">
        <div className="container-page max-w-2xl">
          <p className="mb-2 text-sm font-semibold tracking-wide text-accent uppercase">{t.quiz.eyebrow}</p>
          <h2 id="kviz-title" className="mb-2 text-3xl font-semibold">
            {t.quiz.title}
          </h2>
          <p className="mb-8 text-lg text-[#D9D9D2]">{t.quiz.lead}</p>
          <div className="text-ink">
            <Quiz lang={lang} onComplete={(answers, result) => setQuiz({ answers, result })} />
          </div>
          <noscript>
            <p className="mt-4">{t.quiz.noScript}</p>
          </noscript>
        </div>
      </section>

      {/* 5. Sizes and prices (ViewContent fires when this is seen, see public/consent.js) */}
      <section id="velikosti" aria-labelledby="velikosti-title" data-track-view="ViewContent" className="py-14">
        <div className="container-page">
          <h2 id="velikosti-title" className="mb-2 text-3xl font-semibold">
            {t.sizes.title}
          </h2>
          <p className="mb-8 text-lg text-muted">{t.sizes.lead}</p>
          <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
            <table className="w-full text-left">
              <caption className="sr-only">{t.sizes.caption}</caption>
              <thead className="border-b border-line text-sm text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
                    {t.sizes.colSize}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
                    {t.sizes.colDims}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
                    {t.sizes.colWeight}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
                    {t.sizes.colPrice}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {p.sizes.map((s) => (
                  <tr key={s.id}>
                    <th scope="row" className="px-4 py-4 font-display text-2xl font-semibold sm:px-6">
                      {s.id}
                    </th>
                    <td className="px-4 py-4 whitespace-nowrap sm:px-6">
                      {s.length} x {s.width} cm
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap sm:px-6">{weightLabel(s.id, lang)}</td>
                    <td className="px-4 py-4 font-semibold whitespace-nowrap sm:px-6">
                      {fill(t.sizes.from, { price: euro(s.priceFrom, lang) })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-col gap-1 rounded-3xl border border-line bg-accent-soft p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-sans font-semibold">{t.sizes.bolsterTitle}</h3>
              <p className="text-sm text-muted">{t.sizes.bolsterText}</p>
            </div>
            <p className="font-semibold">{euro(p.bolster.priceFrom, lang)}</p>
          </div>
          <p className="mt-4 text-sm text-muted">{fill(t.sizes.note, early)}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {p.sizes.map((s) => (
              <li key={s.id}>
                <Picture
                  name={s.image}
                  alt={fill(t.quiz.result.imageAlt, { size: s.id })}
                  placeholder={fill(t.quiz.result.placeholder, { size: s.id })}
                  sizes="(min-width: 640px) 300px, 100vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. How it works */}
      <section aria-labelledby="kako" className="bg-surface py-14">
        <div className="container-page">
          <h2 id="kako" className="mb-8 text-3xl font-semibold">
            {t.how.title}
          </h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {t.how.steps.map((step, i) => {
              const Icon = howIcons[i]
              return (
                <li key={step.title} className="rounded-3xl border border-line bg-bg p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display font-semibold text-bg">
                      {i + 1}
                    </span>
                    <Icon className="h-6 w-6 text-muted" aria-hidden="true" />
                  </div>
                  <h3 className="mb-1 text-xl font-semibold">{fill(step.title, vars)}</h3>
                  <p className="leading-relaxed text-muted">{step.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* 7. FAQ */}
      <section aria-labelledby="vprasanja" className="py-14">
        <div className="container-page max-w-3xl">
          <h2 id="vprasanja" className="mb-8 text-3xl font-semibold">
            {t.faq.title}
          </h2>
          <Faq items={t.faq.items.map((f) => ({ q: f.q, a: fill(f.a, vars) }))} />
        </div>
      </section>

      {/* 8. Final call to action */}
      <section id="prijava" aria-labelledby="prijava-title" className="bg-accent-soft py-14">
        <div className="container-page max-w-xl">
          <PawPrint className="mb-3 h-8 w-8" aria-hidden="true" />
          <h2 id="prijava-title" className="mb-2 text-3xl font-semibold">
            {t.final.title}
          </h2>
          <p className="mb-6 text-lg">{fill(t.final.text, early)}</p>
          <div className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
            <WaitlistForm lang={lang} id="final-form" answers={quiz?.answers} result={quiz?.result} />
          </div>
        </div>
      </section>
    </Layout>
  )
}

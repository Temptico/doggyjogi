import {
  BedDouble,
  Layers,
  Package,
  PawPrint,
  Shirt,
  ShieldCheck,
  Sparkles,
  Timer,
  MoveHorizontal,
} from "lucide-react";
import { useState } from "react";
import { BedLayers } from "../components/BedLayers";
import { BigWord } from "../components/BigWord";
import { Faq } from "../components/Faq";
import { HeroAnimation } from "../components/HeroAnimation";
import { Layout } from "../components/Layout";
import { Picture } from "../components/Picture";
import { hasImage } from "../images";
import { Quiz } from "../components/Quiz";
import { SizeVisual } from "../components/SizeVisual";
import {
  BadgesStrip,
  GallerySection,
  HeroProof,
  InsideSpecs,
  ReviewsSection,
  StickyCta,
  StorySection,
  TrustBar,
  WarrantySection,
  WashSection,
} from "../components/Upgrade";
import { WaitlistForm } from "../components/WaitlistForm";
import { promises } from "../promises";
import { config } from "../config";
import { dict, fill } from "../i18n";
import type { PageProps } from "../pageLoaders";
import type { QuizAnswers, QuizResult } from "../quiz";
import { weightLabel } from "../sizes";

const solutionIcons = [Layers, Shirt, ShieldCheck, BedDouble];
const howIcons = [Package, MoveHorizontal, Timer];

export default function HomePage({ route }: PageProps) {
  const lang = route.lang;
  const t = dict[lang];
  const p = config.product;
  const early = {
    count: p.earlyBird.count,
    percent: p.earlyBird.discountPercent,
  };
  const vars = {
    ...early,
    temp: p.washTemp,
    launch: p.launch[lang],
    hours: p.expandHours,
  };
  // Quiz answers, shared with the second form at the bottom of the page.
  const [quiz, setQuiz] = useState<{
    answers: QuizAnswers;
    result: QuizResult;
  }>();

  // FAQ: the base list plus answers that depend on switched-on promises (src/promises.ts).
  const u = t.upgrade.faq;
  const faqItems = t.faq.items.map((f, i) => ({
    q: f.q,
    // Item 5 is delivery: with free shipping switched on, its answer says so.
    a: i === 5 && promises.freeShipping ? u.shippingA : fill(f.a, vars),
  }));
  faqItems.push({
    q: u.returnQ,
    a:
      promises.trialNights !== false
        ? fill(u.returnTrialA, { n: promises.trialNights })
        : u.returnA,
  });
  if (promises.foamWarrantyYears !== false)
    faqItems.push({
      q: u.warrantyQ,
      a: fill(u.warrantyA, { n: promises.foamWarrantyYears }),
    });

  return (
    <Layout route={route}>
      <TrustBar lang={lang} />

      {/* 1. Hero */}
      <section
        id="hero"
        className="container-page grid gap-8 pt-8 pb-14 sm:pt-14 md:grid-cols-2 md:items-center"
      >
        <div>
          <p className="eyebrow mb-3">{t.hero.eyebrow}</p>
          <h1 className="mb-4 text-4xl leading-tight font-semibold sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mb-4 text-lg leading-relaxed text-muted">
            {fill(t.hero.subtitle, vars)}
          </p>
          <HeroProof lang={lang} />
          <a href="#kviz" className="btn-primary w-full text-lg sm:w-auto">
            {t.hero.cta}
          </a>
          <p className="mt-4 flex items-start gap-2 font-semibold">
            <Sparkles
              className="mt-0.5 h-5 w-5 shrink-0 text-plum"
              aria-hidden="true"
            />
            {fill(t.hero.earlyBird, early)}
          </p>
        </div>
        <HeroAnimation
          label={t.hero.animationAlt}
          play={t.hero.play}
          pause={t.hero.pause}
          replay={t.hero.replay}
        />
      </section>

      {/* 2. Problem */}
      <section aria-labelledby="problem" className="bg-white py-14">
        <div className="container-page">
          <h2 id="problem" className="mb-8 text-3xl font-semibold">
            {t.problem.title}
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {t.problem.items.map((item) => (
              <li
                key={item.title}
                className="rounded-3xl border border-line bg-ivory p-6"
              >
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Solution */}
      <section
        aria-labelledby="resitev"
        className="relative overflow-x-clip py-14"
      >
        <BigWord word={t.bigWords.solution} />
        <div className="container-page relative">
          <h2 id="resitev" className="mb-2 text-3xl font-semibold">
            {t.solution.title}
          </h2>
          <p className="mb-8 text-lg text-muted">{t.solution.lead}</p>
          <BedLayers alt={t.solution.imageAlt} steps={t.solution.items.length}>
            {(active) => (
              <ul className="grid gap-[16vh] pt-[4vh] pb-[12vh] md:gap-[30vh] md:py-[8vh]">
                {t.solution.items.map((item, i) => {
                  const Icon = solutionIcons[i];
                  return (
                    <li
                      key={item.title}
                      className={`flex gap-4 rounded-3xl border-2 bg-white p-6 transition-colors duration-300 ${active === i ? "border-plum" : "border-line"}`}
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-butter">
                        <Icon
                          className="h-6 w-6 text-plum"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <h3 className="mb-1 text-xl font-semibold">
                          {item.title}
                        </h3>
                        <p className="leading-relaxed text-muted">
                          {fill(item.text, vars)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </BedLayers>
          <InsideSpecs lang={lang} />
        </div>
      </section>

      <WarrantySection lang={lang} />
      <WashSection lang={lang} />

      {/* 4. Quiz */}
      <section
        id="kviz"
        aria-labelledby="kviz-title"
        className="on-plum bg-plum py-14 text-white"
      >
        <div className="container-page max-w-2xl">
          <p className="mb-2 text-sm font-semibold tracking-wide text-butter uppercase">
            {t.quiz.eyebrow}
          </p>
          <h2
            id="kviz-title"
            className="mb-2 text-3xl font-semibold text-white"
          >
            {t.quiz.title}
          </h2>
          <p className="mb-8 text-lg text-plum-soft">{t.quiz.lead}</p>
          <div className="text-charcoal">
            <Quiz
              lang={lang}
              onComplete={(answers, result) => setQuiz({ answers, result })}
            />
          </div>
          <noscript>
            <p className="mt-4">{t.quiz.noScript}</p>
          </noscript>
        </div>
      </section>

      {/* 5. Sizes and prices (ViewContent fires when this is seen, see public/consent.js) */}
      <section
        id="velikosti"
        aria-labelledby="velikosti-title"
        data-track-view="ViewContent"
        className="relative overflow-x-clip py-14"
      >
        <BigWord word={t.bigWords.sizes} />
        <div className="container-page relative">
          <h2 id="velikosti-title" className="mb-2 text-3xl font-semibold">
            {t.sizes.title}
          </h2>
          <p className="mb-8 text-lg text-muted">{t.sizes.lead}</p>
          <SizeVisual lang={lang} />
          <div className="overflow-x-auto rounded-3xl border border-line bg-white">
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
                  <th
                    scope="col"
                    className="hidden px-4 py-3 font-semibold sm:table-cell sm:px-6"
                  >
                    {t.upgrade.breeds.col}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {p.sizes.map((s) => (
                  <tr key={s.id}>
                    <th
                      scope="row"
                      className="px-4 py-4 font-display text-2xl font-semibold sm:px-6"
                    >
                      {s.id}
                    </th>
                    <td className="px-4 py-4 whitespace-nowrap sm:px-6">
                      {s.length} x {s.width} cm
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap sm:px-6">
                      {weightLabel(s.id, lang)}
                      <span className="block text-sm whitespace-normal text-muted sm:hidden">
                        {t.upgrade.breeds[s.id]}
                      </span>
                    </td>
                    <td className="hidden px-4 py-4 text-muted sm:table-cell sm:px-6">
                      {t.upgrade.breeds[s.id]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted">{t.sizes.dimsNote}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {p.models.map((id) => (
              <li
                key={id}
                className="rounded-3xl border border-line bg-white p-5"
              >
                <h3 className="mb-1 text-xl font-semibold">
                  {t.models[id].name}
                </h3>
                <p className="leading-relaxed text-muted">
                  {t.models[id].text}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-3xl bg-plum-soft p-5">
            <p className="font-semibold">{t.sizes.price}</p>
            <p className="mt-1 text-sm">{fill(t.sizes.note, early)}</p>
          </div>
          {(import.meta.env.VITE_PREVIEW === "1" ||
            p.sizes.some((s) => hasImage(`images/${s.image}.webp`))) && (
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {p.sizes.map((s) => (
                <li key={s.id}>
                  <Picture
                    name={s.image}
                    alt={fill(t.quiz.result.imageAlt, { size: s.id })}
                    placeholder={fill(t.quiz.result.placeholder, {
                      size: s.id,
                    })}
                    sizes="(min-width: 640px) 300px, 100vw"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <GallerySection lang={lang} />

      {/* 6. How it works */}
      <section aria-labelledby="kako" className="bg-white py-14">
        <div className="container-page">
          <h2 id="kako" className="mb-8 text-3xl font-semibold">
            {t.how.title}
          </h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {t.how.steps.map((step, i) => {
              const Icon = howIcons[i];
              return (
                <li
                  key={step.title}
                  className="rounded-3xl border border-line bg-ivory p-6"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-plum font-display font-semibold text-white">
                      {i + 1}
                    </span>
                    <Icon className="h-6 w-6 text-muted" aria-hidden="true" />
                  </div>
                  <h3 className="mb-1 text-xl font-semibold">
                    {fill(step.title, vars)}
                  </h3>
                  <p className="leading-relaxed text-muted">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <StorySection lang={lang} />
      <BadgesStrip lang={lang} />
      <ReviewsSection lang={lang} />

      {/* 7. FAQ */}
      <section aria-labelledby="vprasanja" className="py-14">
        <div className="container-page max-w-3xl">
          <h2 id="vprasanja" className="mb-8 text-3xl font-semibold">
            {t.faq.title}
          </h2>
          <Faq items={faqItems} />
        </div>
      </section>

      {/* 8. Final call to action */}
      <section
        id="prijava"
        aria-labelledby="prijava-title"
        className="relative overflow-x-clip bg-plum-soft py-14"
      >
        <BigWord word={t.bigWords.final} tone="light" />
        <div className="container-page relative max-w-xl">
          <PawPrint className="mb-3 h-8 w-8 text-plum" aria-hidden="true" />
          <h2 id="prijava-title" className="mb-2 text-3xl font-semibold">
            {t.final.title}
          </h2>
          <p className="mb-6 text-lg">{fill(t.final.text, early)}</p>
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-8">
            <WaitlistForm
              lang={lang}
              id="final-form"
              answers={quiz?.answers}
              result={quiz?.result}
            />
          </div>
        </div>
      </section>
      <StickyCta lang={lang} hideOn={["hero", "kviz", "prijava"]} />
    </Layout>
  );
}

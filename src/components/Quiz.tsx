import { useEffect, useRef, useState, type RefObject } from 'react'
import { config, sizeById, type Lang } from '../config'
import { weightLabel } from '../sizes'
import { dict, fill } from '../i18n'
import {
  ages,
  budgets,
  jointsOptions,
  recommend,
  overLargest,
  sleeps,
  urineOptions,
  type Age,
  type Budget,
  type Joints,
  type QuizAnswers,
  type QuizResult,
  type Sleep,
  type Urine,
} from '../quiz'
import { promises } from '../promises'
import { track } from '../tracking'
import { BED_BOLSTER, BreedBed } from './BreedBed'
import { WaitlistForm } from './WaitlistForm'

const STEPS = ['name', 'breed', 'weight', 'length', 'age', 'sleep', 'joints', 'urine', 'budget'] as const
type Step = (typeof STEPS)[number]

interface Draft {
  dogName: string
  breed: string
  weightKg: number
  /** 0 = unknown. */
  lengthCm: number
  age?: Age
  sleep?: Sleep
  joints?: Joints
  urine?: Urine
  budget?: Budget
}

type ChoiceKey = 'age' | 'sleep' | 'joints' | 'urine' | 'budget'
const CHOICES: readonly Step[] = ['age', 'sleep', 'joints', 'urine', 'budget']

/**
 * Size quiz: one question per screen with a progress bar, then the result with the waitlist form.
 * onComplete hands the answers to the page, so the second form at the bottom sends them too.
 */
export function Quiz({ lang, onComplete }: { lang: Lang; onComplete: (a: QuizAnswers, r: QuizResult) => void }) {
  const t = dict[lang].quiz
  const [index, setIndex] = useState(0)
  const [draft, setDraft] = useState<Draft>({ dogName: '', breed: '', weightKg: config.quiz.defaultKg, lengthCm: config.quiz.defaultCm })
  const [done, setDone] = useState<{ answers: QuizAnswers; result: QuizResult } | null>(null)
  const [pickError, setPickError] = useState(false)
  const [started, setStarted] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  const step: Step = STEPS[index]

  // Move focus to the new question (not on first render), so keyboard and screen reader users follow along.
  // Focus does not scroll; the card scrolls into place only when its top is hidden (under the header or above
  // the screen), so the page does not jump between questions of different height.
  useEffect(() => {
    if (!moved.current) return
    const h = headingRef.current
    if (!h) return
    h.focus({ preventScroll: true })
    const card = h.closest<HTMLElement>('[data-quiz-card]')
    if (!card) return
    const top = card.getBoundingClientRect().top
    if (top < 72 || top > innerHeight * 0.6) card.scrollIntoView({ block: 'start' })
  }, [index, done])

  const set = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }))
    setPickError(false)
  }

  function next() {
    if (CHOICES.includes(step) && !draft[step as ChoiceKey]) {
      setPickError(true)
      return
    }
    moved.current = true
    if (!started) {
      setStarted(true)
      track('QuizStart')
      // The next question shows the bed: fetch its image now, so it is there when the question opens.
      new Image().src = BED_BOLSTER
    }
    if (index < STEPS.length - 1) {
      setIndex(index + 1)
      return
    }
    const answers: QuizAnswers = {
      dogName: draft.dogName.trim().slice(0, 40),
      breed: draft.breed.trim().slice(0, 60),
      weightKg: draft.weightKg,
      lengthCm: draft.lengthCm,
      age: draft.age!,
      sleep: draft.sleep!,
      joints: draft.joints!,
      urine: draft.urine!,
      budget: draft.budget!,
    }
    const result = recommend(answers)
    setDone({ answers, result })
    onComplete(answers, result)
    track('QuizComplete', { velikost: result.size ?? 'none', model: result.model })
  }

  function back() {
    moved.current = true
    setPickError(false)
    setIndex(Math.max(0, index - 1))
  }

  function restart() {
    moved.current = true
    setDone(null)
    setIndex(0)
  }

  if (done) return <QuizResultView lang={lang} {...done} onRestart={restart} headingRef={headingRef} />

  const progress = Math.round(((index + 1) / STEPS.length) * 100)
  const progressText = fill(t.progress, { step: index + 1, total: STEPS.length })
  const isLast = index === STEPS.length - 1

  const choice = <K extends ChoiceKey>(key: K, values: readonly NonNullable<Draft[K]>[]) => {
    const labels = t[key].options as Record<string, string>
    return (
      <fieldset aria-describedby={pickError ? 'quiz-pick-error' : undefined}>
        <legend className="sr-only">{t[key].label}</legend>
        <div className="grid gap-3">
          {values.map((v) => (
            <label
              key={v}
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 border-line bg-white px-4 py-3 font-semibold has-checked:border-plum has-checked:bg-plum-soft"
            >
              <input
                type="radio"
                name={`quiz-${key}`}
                value={v}
                checked={draft[key] === v}
                onChange={() => set({ [key]: v } as Partial<Draft>)}
                className="h-5 w-5 accent-plum"
              />
              {labels[v]}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }

  const questionId = `quiz-q-${step}`
  const title = t[step].label

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        next()
      }}
      data-quiz-card
      className="on-light scroll-mt-20 rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold text-muted">{progressText}</p>
        <div
          role="progressbar"
          aria-label={progressText}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-2.5 overflow-hidden rounded-full bg-plum-soft"
        >
          <div className="h-full rounded-full bg-plum transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Keyed by step: each question fades in (see .dj-step-in in index.css). */}
      <div key={step} className="dj-step-in">
      <h3 ref={headingRef} tabIndex={-1} id={questionId} className="mb-5 text-2xl font-semibold outline-none sm:text-3xl">
        {step === 'name' || step === 'breed' || step === 'weight' || step === 'length' ? (
          <label htmlFor={`quiz-${step}`}>{title}</label>
        ) : (
          title
        )}
      </h3>

      {step === 'name' && (
        <div>
          <input
            id="quiz-name"
            type="text"
            autoComplete="off"
            maxLength={40}
            placeholder={t.name.placeholder}
            value={draft.dogName}
            onInput={(e) => set({ dogName: e.currentTarget.value })}
            aria-describedby="quiz-name-hint"
            className="field"
          />
          <p id="quiz-name-hint" className="mt-2 text-sm text-muted">
            {t.name.hint}
          </p>
        </div>
      )}

      {step === 'breed' && (
        <div>
          <input
            id="quiz-breed"
            type="text"
            list="quiz-breeds"
            autoComplete="off"
            maxLength={60}
            placeholder={t.breed.placeholder}
            value={draft.breed}
            onInput={(e) => set({ breed: e.currentTarget.value })}
            aria-describedby="quiz-breed-hint"
            className="field"
          />
          <datalist id="quiz-breeds">
            {t.breed.list.map((b) => (
              <option key={b} value={b} />
            ))}
          </datalist>
          <p id="quiz-breed-hint" className="mt-2 text-sm text-muted">
            {t.breed.hint}
          </p>
          <BreedBed lang={lang} breed={draft.breed} model="bolster" className="mx-auto mt-4 max-w-md" />
        </div>
      )}

      {step === 'weight' && (
        <div>
          <p className="mb-2 font-display text-5xl font-semibold" aria-hidden="true">
            {draft.weightKg} <span className="text-2xl">{t.weight.unit}</span>
          </p>
          <input
            id="quiz-weight"
            type="range"
            min={config.quiz.minKg}
            max={config.quiz.maxKg}
            step={1}
            value={draft.weightKg}
            onInput={(e) => set({ weightKg: Number(e.currentTarget.value) })}
            aria-valuetext={`${draft.weightKg} ${t.weight.unit}`}
            aria-describedby="quiz-weight-hint"
            className="slider"
          />
          <div className="flex justify-between text-sm text-muted" aria-hidden="true">
            <span>
              {config.quiz.minKg} {t.weight.unit}
            </span>
            <span>
              {config.quiz.maxKg} {t.weight.unit}
            </span>
          </div>
          <p id="quiz-weight-hint" className="mt-2 text-sm text-muted">
            {t.weight.hint}
          </p>
        </div>
      )}

      {step === 'length' && (
        <div>
          <p className="mb-2 font-display text-5xl font-semibold" aria-hidden="true">
            {draft.lengthCm > 0 ? draft.lengthCm : '?'} <span className="text-2xl">{t.length.unit}</span>
          </p>
          <input
            id="quiz-length"
            type="range"
            min={config.quiz.minCm}
            max={config.quiz.maxCm}
            step={1}
            value={draft.lengthCm > 0 ? draft.lengthCm : config.quiz.defaultCm}
            disabled={draft.lengthCm === 0}
            onInput={(e) => set({ lengthCm: Number(e.currentTarget.value) })}
            aria-valuetext={`${draft.lengthCm} ${t.length.unit}`}
            aria-describedby="quiz-length-hint"
            className="slider disabled:opacity-40"
          />
          <div className="flex justify-between text-sm text-muted" aria-hidden="true">
            <span>
              {config.quiz.minCm} {t.length.unit}
            </span>
            <span>
              {config.quiz.maxCm} {t.length.unit}
            </span>
          </div>
          <p id="quiz-length-hint" className="mt-2 text-sm text-muted">
            {t.length.hint}
          </p>
          <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={draft.lengthCm === 0}
              onChange={(e) => set({ lengthCm: e.currentTarget.checked ? 0 : config.quiz.defaultCm })}
              className="h-6 w-6 accent-plum"
            />
            {t.length.unknown}
          </label>
        </div>
      )}

      {step === 'age' && choice('age', ages)}
      {step === 'sleep' && choice('sleep', sleeps)}
      {step === 'joints' && choice('joints', jointsOptions)}
      {step === 'urine' && choice('urine', urineOptions)}
      {step === 'budget' && choice('budget', budgets)}

      {pickError && (
        <p id="quiz-pick-error" role="alert" className="mt-3 text-sm font-semibold text-error">
          {t.pick}
        </p>
      )}
      </div>

      <div className="mt-6 flex gap-3">
        {index > 0 && (
          <button type="button" onClick={back} className="btn-secondary">
            {t.back}
          </button>
        )}
        <button type="submit" className="btn-primary flex-1">
          {isLast ? t.showResult : t.next}
        </button>
      </div>
    </form>
  )
}

function QuizResultView({
  lang,
  answers,
  result,
  onRestart,
  headingRef,
}: {
  lang: Lang
  answers: QuizAnswers
  result: QuizResult
  onRestart: () => void
  headingRef: RefObject<HTMLHeadingElement | null>
}) {
  const t = dict[lang].quiz.result
  const model = dict[lang].models[result.model]
  const size = result.size ? sizeById(result.size) : null
  const name = answers.dogName

  return (
    <div data-quiz-card className="on-light dj-step-in scroll-mt-20 rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-8">
      <p className="eyebrow mb-2">{t.eyebrow}</p>
      <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="mb-3 text-3xl font-semibold outline-none">
            {size ? fill(name ? t.titleNamed : t.title, { name, size: size.id, model: model.name }) : t.smallTitle}
          </h3>
          {size ? (
            <div className="space-y-3 leading-relaxed">
              <p className="font-semibold">
                {fill(t.facts, { length: size.length, width: size.width, weight: weightLabel(size.id, lang) })}
              </p>
              <p>
                {result.needCm
                  ? fill(t.reasonLength, { cm: answers.lengthCm, need: result.needCm, size: size.id })
                  : fill(result.upsized ? t.reasonUpsized : overLargest(answers.weightKg) ? t.reasonOver : t.reasonWeight, {
                      kg: answers.weightKg,
                    })}
              </p>
              {promises.trialNights !== false && <p>{fill(t.exchange, { n: promises.trialNights })}</p>}
              <p className="rounded-2xl bg-plum-soft p-4">{result.model === 'bolster' ? t.reasonBolster : t.reasonFlat}</p>
            </div>
          ) : (
            <div className="space-y-3 leading-relaxed">
              <p>{fill(t.smallText, { kg: answers.weightKg })}</p>
            </div>
          )}
        </div>
        {size && (
          <BreedBed lang={lang} breed={answers.breed} model={result.model} />
        )}
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <h4 className="mb-4 font-display text-xl font-semibold">{t.formTitle}</h4>
        <WaitlistForm lang={lang} id="quiz-form" answers={answers} result={result} />
      </div>

      <button type="button" onClick={onRestart} className="mt-4 inline-flex min-h-11 items-center text-sm text-plum underline underline-offset-2">
        {t.restart}
      </button>
    </div>
  )
}

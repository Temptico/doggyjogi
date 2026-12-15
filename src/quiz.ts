/**
 * Size quiz logic, shared by the page (src/components/Quiz.tsx) and the Pages Function (functions/api/waitlist.ts),
 * so the recommended size and the Omnisend tags are computed the same way on both sides.
 */
import { config, type Lang, type ModelId, type SizeId } from './config.ts'

export type Age = 'puppy' | 'adult' | 'senior'
export type Sleep = 'stretched' | 'curled' | 'leans' | 'both'
export type Joints = 'yes' | 'no' | 'unsure'
export type Urine = 'yes' | 'sometimes' | 'no'
export type Budget = 'to100' | '100-150' | '150-200' | '200plus'

export interface QuizAnswers {
  dogName: string
  breed: string
  weightKg: number
  /** Nose to base of tail in cm, 0 = unknown. */
  lengthCm: number
  age: Age
  sleep: Sleep
  joints: Joints
  urine: Urine
  budget: Budget
}

export interface QuizResult {
  /** Recommended size, or null for dogs under config.quiz.smallDogKg. */
  size: SizeId | null
  /** True when the size was raised by one because the dog sleeps stretched out near the upper limit. */
  upsized: boolean
  /** Lying length the dog needs (cm) when its length raised the size, otherwise undefined. */
  needCm?: number
  /** Recommended model: "bolster" (Z robom) for a dog that sleeps curled up, likes to lean or is a senior. */
  model: ModelId
}

export const ages: Age[] = ['puppy', 'adult', 'senior']
export const sleeps: Sleep[] = ['stretched', 'curled', 'leans', 'both']
export const jointsOptions: Joints[] = ['yes', 'no', 'unsure']
export const urineOptions: Urine[] = ['yes', 'sometimes', 'no']
export const budgets: Budget[] = ['to100', '100-150', '150-200', '200plus']

const order: SizeId[] = ['M', 'L', 'XL']

/** Size by weight alone: up to 12 kg M, over 12 up to 25 kg L, over 25 kg XL (limits from config).
 *  Heavier than the largest size's limit still gets the largest size. */
export function sizeForWeight(kg: number): SizeId {
  const sizes = config.product.sizes
  const fit = sizes.find((s) => s.maxKg === null || kg <= s.maxKg) ?? sizes[sizes.length - 1]
  return fit.id
}

/** True when the dog is heavier than the largest size's guide limit (XL, 40 kg). */
export function overLargest(kg: number): boolean {
  const max = config.product.sizes[config.product.sizes.length - 1].maxKg
  return max !== null && kg > max
}

/** "Z robom" if the dog sleeps curled up, likes to lean against something or is a senior, otherwise "Ravna". */
export function modelFor(a: Pick<QuizAnswers, 'age' | 'sleep'>): ModelId {
  return a.sleep === 'curled' || a.sleep === 'leans' || a.age === 'senior' ? 'bolster' : 'flat'
}

/** Lying length a dog needs: its length stretched out, less when it sleeps curled up. */
export function lyingNeed(lengthCm: number, sleep: Sleep): number {
  const f = sleep === 'stretched' ? 1 : sleep === 'curled' ? 0.75 : 0.9
  return Math.round(lengthCm * f)
}

export function recommend(a: Pick<QuizAnswers, 'weightKg' | 'age' | 'sleep'> & { lengthCm?: number }): QuizResult {
  const model = modelFor(a)
  if (a.weightKg < config.quiz.smallDogKg) return { size: null, upsized: false, model }

  let size = sizeForWeight(a.weightKg)
  let upsized = false
  const max = config.product.sizes.find((s) => s.id === size)!.maxKg
  if (a.sleep === 'stretched' && max !== null && a.weightKg > max - config.quiz.stretchMarginKg) {
    const next = order[order.indexOf(size) + 1]
    if (next) {
      size = next
      upsized = true
    }
  }
  // Length: the smallest size whose lying area is long enough, if that is bigger than the weight-based size.
  if (a.lengthCm && a.lengthCm > 0) {
    const need = lyingNeed(a.lengthCm, a.sleep)
    const fit = config.product.sizes.find((s) => s.length >= need) ?? config.product.sizes[config.product.sizes.length - 1]
    if (order.indexOf(fit.id) > order.indexOf(size)) return { size: fit.id, upsized: false, needCm: need, model }
  }
  return { size, upsized, model }
}

/** ASCII-only slug for tags: "Mešanec" -> "mesanec". */
const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)

/** Weight band of 5 kg for the tag: 32 kg -> "30-35". */
const band = (kg: number) => {
  const lo = Math.floor(kg / 5) * 5
  return `${lo}-${lo + 5}`
}

/** Length band of 10 cm for the tag: 73 cm -> "70-80". */
const band10 = (cm: number) => {
  const lo = Math.floor(cm / 10) * 10
  return `${lo}-${lo + 10}`
}

/** Omnisend tags for a sign-up. Quiz tags are added only when the quiz was completed. */
export function waitlistTags(input: {
  lang: Lang
  answers?: QuizAnswers
  result?: QuizResult
  utmSource?: string
  /** Interest in a spare cover, from the waitlist form checkbox. */
  spareCover?: boolean
}): string[] {
  const tags = [config.omnisend.waitlistTag, `jezik-${input.lang}`]
  const { answers: a, result: r } = input
  if (a && r) {
    tags.push(
      `velikost-${r.size ?? 'premajhen'}`,
      `teza-${band(a.weightKg)}`,
      `dolzina-${a.lengthCm > 0 ? band10(a.lengthCm) : 'ne-vem'}`,
      `starost-${{ puppy: 'mladicek', adult: 'odrasel', senior: 'starejsi' }[a.age]}`,
      `spanje-${{ stretched: 'stegnjen', curled: 'zvit', leans: 'naslonjen', both: 'razlicno' }[a.sleep]}`,
      `sklepi-${{ yes: 'da', no: 'ne', unsure: 'ne-vem' }[a.joints]}`,
      `urin-${{ yes: 'da', sometimes: 'obcasno', no: 'ne' }[a.urine]}`,
      `budget-${{ to100: 'do-100', '100-150': '100-150', '150-200': '150-200', '200plus': '200-plus' }[a.budget]}`,
      `model-${r.model === 'bolster' ? 'z-robom' : 'ravna'}`,
    )
  } else {
    tags.push('kviz-ni-izpolnjen')
  }
  if (input.spareCover) tags.push('rezervna-prevleka')
  tags.push(`utm-${slug(input.utmSource ?? '') || 'direct'}`)
  return tags
}

/** Validates quiz answers received from the browser. Returns undefined when they are missing or malformed. */
export function parseAnswers(raw: Record<string, unknown>): QuizAnswers | undefined {
  const weightKg = Number(raw.weightKg)
  const age = raw.age as Age
  const sleep = raw.sleep as Sleep
  const joints = raw.joints as Joints
  const urine = raw.urine as Urine
  const budget = raw.budget as Budget
  if (!Number.isFinite(weightKg) || weightKg < config.quiz.minKg || weightKg > config.quiz.maxKg) return undefined
  if (!ages.includes(age) || !sleeps.includes(sleep) || !jointsOptions.includes(joints)) return undefined
  if (!urineOptions.includes(urine) || !budgets.includes(budget)) return undefined
  const lengthRaw = Number(raw.lengthCm ?? 0)
  const lengthCm = Number.isFinite(lengthRaw) && lengthRaw >= config.quiz.minCm && lengthRaw <= config.quiz.maxCm ? Math.round(lengthRaw) : 0
  const text = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 80) : '')
  return { dogName: text(raw.dogName), breed: text(raw.breed), weightKg: Math.round(weightKg), lengthCm, age, sleep, joints, urine, budget }
}

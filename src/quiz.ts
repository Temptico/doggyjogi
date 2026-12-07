/**
 * Size quiz logic, shared by the page (src/components/Quiz.tsx) and the Pages Function (functions/api/waitlist.ts),
 * so the recommended size and the Omnisend tags are computed the same way on both sides.
 */
import { config, type Lang, type SizeId } from './config.ts'

export type Age = 'puppy' | 'adult' | 'senior'
export type Sleep = 'stretched' | 'curled' | 'both'
export type Joints = 'yes' | 'no' | 'unsure'

export interface QuizAnswers {
  dogName: string
  breed: string
  weightKg: number
  age: Age
  sleep: Sleep
  joints: Joints
}

export interface QuizResult {
  /** Recommended size, or null for dogs under config.quiz.smallDogKg. */
  size: SizeId | null
  /** True when the size was raised by one because the dog sleeps stretched out near the upper limit. */
  upsized: boolean
  /** Recommend the U-shaped bolster as well (senior dog or joint issues). */
  bolster: boolean
}

export const ages: Age[] = ['puppy', 'adult', 'senior']
export const sleeps: Sleep[] = ['stretched', 'curled', 'both']
export const jointsOptions: Joints[] = ['yes', 'no', 'unsure']

const order: SizeId[] = ['M', 'L', 'XL']

/** Size by weight alone: up to 25 kg M, over 25 up to 40 kg L, over 40 kg XL (limits from config). */
export function sizeForWeight(kg: number): SizeId {
  const fit = config.product.sizes.find((s) => s.maxKg === null || kg <= s.maxKg)
  return fit!.id
}

export function recommend(a: Pick<QuizAnswers, 'weightKg' | 'age' | 'sleep' | 'joints'>): QuizResult {
  const bolster = a.age === 'senior' || a.joints === 'yes'
  if (a.weightKg < config.quiz.smallDogKg) return { size: null, upsized: false, bolster }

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
  return { size, upsized, bolster }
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

/** Omnisend tags for a sign-up. Quiz tags are added only when the quiz was completed. */
export function waitlistTags(input: {
  lang: Lang
  answers?: QuizAnswers
  result?: QuizResult
  utmSource?: string
}): string[] {
  const tags = [config.omnisend.waitlistTag, `jezik-${input.lang}`]
  const { answers: a, result: r } = input
  if (a && r) {
    tags.push(
      `velikost-${r.size ?? 'premajhen'}`,
      `teza-${band(a.weightKg)}`,
      `starost-${{ puppy: 'mladicek', adult: 'odrasel', senior: 'starejsi' }[a.age]}`,
      `spanje-${{ stretched: 'stegnjen', curled: 'zvit', both: 'oboje' }[a.sleep]}`,
      `sklepi-${{ yes: 'da', no: 'ne', unsure: 'ne-vem' }[a.joints]}`,
    )
    if (r.bolster) tags.push('u-rob-priporocen')
  } else {
    tags.push('kviz-ni-izpolnjen')
  }
  tags.push(`utm-${slug(input.utmSource ?? '') || 'direct'}`)
  return tags
}

/** Validates quiz answers received from the browser. Returns undefined when they are missing or malformed. */
export function parseAnswers(raw: Record<string, unknown>): QuizAnswers | undefined {
  const weightKg = Number(raw.weightKg)
  const age = raw.age as Age
  const sleep = raw.sleep as Sleep
  const joints = raw.joints as Joints
  if (!Number.isFinite(weightKg) || weightKg < config.quiz.minKg || weightKg > config.quiz.maxKg) return undefined
  if (!ages.includes(age) || !sleeps.includes(sleep) || !jointsOptions.includes(joints)) return undefined
  const text = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 80) : '')
  return { dogName: text(raw.dogName), breed: text(raw.breed), weightKg: Math.round(weightKg), age, sleep, joints }
}

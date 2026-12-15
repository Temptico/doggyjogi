import { sizeById, type Lang, type SizeId } from './config'
import { dict, fill } from './i18n'

/** "12-25 kg", "do 12 kg" (minKg 0) or "40+ kg" (no maxKg) for a size. */
export function weightLabel(id: SizeId, lang: Lang) {
  const s = sizeById(id)
  const t = dict[lang].sizes
  if (s.maxKg === null) return fill(t.weightOpen, { min: s.minKg })
  return s.minKg === 0 ? fill(t.weightUpTo, { max: s.maxKg }) : fill(t.weightRange, { min: s.minKg, max: s.maxKg })
}

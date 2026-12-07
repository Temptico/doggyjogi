import { sizeById, type Lang, type SizeId } from './config'
import { dict, fill } from './i18n'

/** "15-25 kg" or "40+ kg" for a size. */
export function weightLabel(id: SizeId, lang: Lang) {
  const s = sizeById(id)
  const t = dict[lang].sizes
  return s.maxKg === null ? fill(t.weightOpen, { min: s.minKg }) : fill(t.weightRange, { min: s.minKg, max: s.maxKg })
}

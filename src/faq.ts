/**
 * The FAQ list of the home page: the base questions from src/i18n.ts plus the answers that depend on switched-on
 * promises (src/promises.ts). Shared by the page and by the FAQPage structured data in seo.ts, so both always match.
 */
import { config, type Lang } from './config.ts'
import { dict, fill } from './i18n.ts'
import { promises } from './promises.ts'

export function faqItems(lang: Lang): { q: string; a: string }[] {
  const t = dict[lang]
  const p = config.product
  const vars = {
    count: p.earlyBird.count,
    percent: p.earlyBird.discountPercent,
    temp: p.washTemp,
    launch: p.launch[lang],
    hours: p.expandHours,
  }
  const u = t.upgrade.faq
  const items = t.faq.items.map((f, i) => ({
    q: f.q,
    // Item 5 is delivery: with free shipping switched on, its answer says so.
    a: i === 5 && promises.freeShipping ? u.shippingA : fill(f.a, vars),
  }))
  items.push({
    q: u.returnQ,
    a: promises.trialNights !== false ? fill(u.returnTrialA, { n: promises.trialNights }) : u.returnA,
  })
  if (promises.foamWarrantyYears !== false) items.push({ q: u.warrantyQ, a: fill(u.warrantyA, { n: promises.foamWarrantyYears }) })
  return items
}

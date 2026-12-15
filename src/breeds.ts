/**
 * Breed photos for the quiz (public/images/breeds/<slug>.webp, dog cut out, lying, facing left).
 * Each entry lists the SL and HR names from i18n quiz.breed.list. A breed with photo: false shows the empty bed
 * until its photo is added; brief in docs/fotografije-pasem.md.
 */
const BREEDS: { slug: string; names: string[]; photo: boolean }[] = [
  { slug: 'ameriski-stafordsirski-terier', names: ['Ameriški stafordširski terier', 'Američki stafordski terijer'], photo: true },
  { slug: 'angleski-buldog', names: ['Angleški buldog', 'Engleski buldog'], photo: true },
  { slug: 'angleski-koker-spanjel', names: ['Angleški koker španjel', 'Engleski koker španijel'], photo: true },
  { slug: 'avstralski-ovcar', names: ['Avstralski ovčar', 'Australski ovčar'], photo: true },
  { slug: 'belgijski-ovcar', names: ['Belgijski ovčar'], photo: true },
  { slug: 'bigl', names: ['Bigl', 'Beagle'], photo: true },
  { slug: 'boksar', names: ['Boksar', 'Bokser'], photo: true },
  { slug: 'border-koli', names: ['Border koli'], photo: true },
  { slug: 'dalmatinec', names: ['Dalmatinec', 'Dalmatinac'], photo: true },
  { slug: 'doberman', names: ['Doberman'], photo: true },
  { slug: 'francoski-buldog', names: ['Francoski buldog', 'Francuski buldog'], photo: false },
  { slug: 'irski-seter', names: ['Irski seter'], photo: false },
  { slug: 'jack-russell-terier', names: ['Jack Russell terier', 'Jack Russell terijer'], photo: false },
  { slug: 'jazbecar', names: ['Jazbečar', 'Jazavčar'], photo: false },
  { slug: 'kraski-ovcar', names: ['Kraški ovčar'], photo: false },
  { slug: 'labradorec', names: ['Labradorec', 'Labrador retriver'], photo: false },
  { slug: 'madzarska-vizla', names: ['Madžarska vižla', 'Mađarska vižla'], photo: false },
  { slug: 'maltezan', names: ['Maltežan', 'Maltezer'], photo: false },
  { slug: 'miniaturni-snavcer', names: ['Miniaturni šnavcer', 'Minijaturni šnaucer'], photo: false },
  { slug: 'mops', names: ['Mops'], photo: false },
  { slug: 'nemski-kratkodlaki-pticar', names: ['Nemški kratkodlaki ptičar', 'Njemački kratkodlaki ptičar'], photo: false },
  { slug: 'nemski-ovcar', names: ['Nemški ovčar', 'Njemački ovčar'], photo: false },
  { slug: 'pudelj', names: ['Pudelj', 'Pudla'], photo: false },
  { slug: 'samojed', names: ['Samojed'], photo: false },
  { slug: 'sibirski-haski', names: ['Sibirski haski'], photo: false },
  { slug: 'siba-inu', names: ['Šiba inu', 'Shiba inu'], photo: false },
  { slug: 'sitcu', names: ['Šitcu', 'Shih tzu'], photo: false },
  { slug: 'svicarski-beli-ovcar', names: ['Švicarski beli ovčar', 'Švicarski bijeli ovčar'], photo: false },
  { slug: 'vajmarski-pticar', names: ['Vajmarski ptičar', 'Weimarski ptičar'], photo: false },
  { slug: 'welsh-corgi', names: ['Welsh corgi', 'Velški corgi'], photo: false },
  { slug: 'zlati-prinasalec', names: ['Zlati prinašalec', 'Zlatni retriver'], photo: false },
  { slug: 'mesanec', names: ['Mešanec', 'Mješanac'], photo: false },
]

const norm = (s: string) => s.trim().toLocaleLowerCase('sl')
const bySlugName = new Map(BREEDS.flatMap((b) => b.names.map((n) => [norm(n), b] as const)))

/** Photo slug for a typed breed name, or null when the breed is unknown or has no photo yet. */
export function breedPhoto(name: string): string | null {
  const b = bySlugName.get(norm(name))
  return b?.photo ? b.slug : null
}

/** For tests: every list name must map to an entry. */
export const breedNames = () => [...bySlugName.keys()]

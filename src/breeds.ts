/**
 * Breed photos for the quiz (public/images/breeds/<slug>.webp, dog cut out, lying, facing left).
 * Each entry lists the SL and HR names from i18n quiz.breed.list. A breed with photo: false shows the empty bed
 * until its photo is added; brief in docs/fotografije-pasem.md. Breeds not on the list show the mixed-breed dog.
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
  { slug: 'francoski-buldog', names: ['Francoski buldog', 'Francuski buldog'], photo: true },
  { slug: 'irski-seter', names: ['Irski seter'], photo: true },
  { slug: 'jack-russell-terier', names: ['Jack Russell terier', 'Jack Russell terijer'], photo: true },
  { slug: 'jazbecar', names: ['Jazbečar', 'Jazavčar'], photo: true },
  { slug: 'kraski-ovcar', names: ['Kraški ovčar'], photo: true },
  { slug: 'labradorec', names: ['Labradorec', 'Labrador retriver'], photo: true },
  { slug: 'madzarska-vizla', names: ['Madžarska vižla', 'Mađarska vižla'], photo: true },
  { slug: 'maltezan', names: ['Maltežan', 'Maltezer'], photo: true },
  { slug: 'miniaturni-snavcer', names: ['Miniaturni šnavcer', 'Minijaturni šnaucer'], photo: true },
  { slug: 'mops', names: ['Mops'], photo: true },
  { slug: 'nemski-kratkodlaki-pticar', names: ['Nemški kratkodlaki ptičar', 'Njemački kratkodlaki ptičar'], photo: true },
  { slug: 'nemski-ovcar', names: ['Nemški ovčar', 'Njemački ovčar'], photo: true },
  { slug: 'pudelj', names: ['Pudelj', 'Pudla'], photo: true },
  { slug: 'samojed', names: ['Samojed'], photo: true },
  { slug: 'sibirski-haski', names: ['Sibirski haski'], photo: true },
  { slug: 'siba-inu', names: ['Šiba inu', 'Shiba inu'], photo: true },
  { slug: 'sitcu', names: ['Šitcu', 'Shih tzu'], photo: true },
  { slug: 'svicarski-beli-ovcar', names: ['Švicarski beli ovčar', 'Švicarski bijeli ovčar'], photo: true },
  { slug: 'vajmarski-pticar', names: ['Vajmarski ptičar', 'Weimarski ptičar'], photo: true },
  { slug: 'welsh-corgi', names: ['Welsh corgi', 'Velški corgi'], photo: true },
  { slug: 'zlati-prinasalec', names: ['Zlati prinašalec', 'Zlatni retriver'], photo: true },
  { slug: 'mesanec', names: ['Mešanec', 'Mješanac'], photo: true },
]

const norm = (s: string) => s.trim().toLocaleLowerCase('sl')
const bySlugName = new Map(BREEDS.flatMap((b) => b.names.map((n) => [norm(n), b] as const)))

/**
 * Photo slug for a typed breed name. A breed that is not on the list shows the mixed-breed dog; an empty field,
 * or a listed breed whose photo is missing, shows the empty bed (null).
 */
export function breedPhoto(name: string): string | null {
  if (!name.trim()) return null
  const b = bySlugName.get(norm(name))
  if (!b) return 'mesanec'
  return b.photo ? b.slug : null
}

/** True when the name is one of the list breeds (SL or HR). */
export const isListedBreed = (name: string) => bySlugName.has(norm(name))

/** For tests: every list name must map to an entry. */
export const breedNames = () => [...bySlugName.keys()]

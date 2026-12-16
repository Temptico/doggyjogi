import { useEffect, useState } from 'react'
import type { Lang } from '../config'
import { dict, fill } from '../i18n'
import { breedPhoto, isListedBreed } from '../breeds'

type Model = 'flat' | 'bolster'

/**
 * The chosen breed lying on the bed (3D render of the bed, cut-out breed photo on top).
 * Canvas is 900x540; the dog image (480x347, paws at the bottom) is placed on the mattress per bed model.
 * Breeds not on the list show the mixed-breed dog; an empty field shows the empty bed.
 */
const DOG_POS: Record<Model, { left: string; top: string }> = {
  bolster: { left: '22.2%', top: '4.6%' },
  flat: { left: '24.4%', top: '5.7%' },
}

/** The bed render of the breed question, exported so the quiz can fetch it one step ahead. */
export const BED_BOLSTER = '/images/breeds/bed-bolster.webp?v=2'

export function BreedBed({ lang, breed, model, className = '' }: { lang: Lang; breed: string; model: Model; className?: string }) {
  const t = dict[lang].quiz.breed
  // A listed breed shows at once; free text (shown as the mixed-breed dog) only after typing pauses, so the
  // mixed-breed dog does not flash in while someone is still typing a listed name.
  const [typed, setTyped] = useState(breed)
  useEffect(() => {
    const id = setTimeout(() => setTyped(breed), 700)
    return () => clearTimeout(id)
  }, [breed])
  const settled = !breed.trim() || isListedBreed(breed) ? breed : typed
  const slug = breedPhoto(settled)
  const modelName = dict[lang].models[model].name
  const alt = slug ? fill(t.previewAlt, { breed: settled.trim(), model: modelName }) : fill(t.previewAltEmpty, { model: modelName })

  return (
    <figure className={className}>
      <div role="img" aria-label={alt} className="relative aspect-[900/540] w-full">
        <img
          src={`/images/breeds/bed-${model}.webp?v=2`}
          alt=""
          width={900}
          height={540}
          decoding="async"
          className="absolute inset-0 h-full w-full"
        />
        {slug && (
          <img
            key={slug}
            src={`/images/breeds/${slug}.webp?v=2`}
            alt=""
            width={480}
            height={347}
            decoding="async"
            className="dj-dog-in absolute h-auto w-[53.3%]"
            style={DOG_POS[model]}
          />
        )}
      </div>
      <figcaption className="mt-1 text-center text-xs text-muted">{t.previewNote}</figcaption>
    </figure>
  )
}

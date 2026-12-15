import type { Lang } from '../config'
import { dict, fill } from '../i18n'
import { breedPhoto } from '../breeds'

type Model = 'flat' | 'bolster'

/**
 * The chosen breed lying on the bed (3D render of the bed, cut-out breed photo on top).
 * Canvas is 900x540; the dog image (480x347, paws at the bottom) is placed on the mattress per bed model.
 * Unknown breeds or breeds without a photo show the empty bed.
 */
const DOG_POS: Record<Model, { left: string; top: string }> = {
  bolster: { left: '22.2%', top: '4.6%' },
  flat: { left: '24.4%', top: '5.7%' },
}

export function BreedBed({ lang, breed, model, className = '' }: { lang: Lang; breed: string; model: Model; className?: string }) {
  const t = dict[lang].quiz.breed
  const slug = breedPhoto(breed)
  const modelName = dict[lang].models[model].name
  const alt = slug ? fill(t.previewAlt, { breed: breed.trim(), model: modelName }) : fill(t.previewAltEmpty, { model: modelName })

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

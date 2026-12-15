import { useState } from 'react'
import { config, type Lang, type SizeId } from '../config'
import { dict, fill } from '../i18n'
import { weightLabel } from '../sizes'

/**
 * Size switcher: a front view of the bed (model with bolster) with a lying dog, drawn to scale at XL
 * and scaled down for L and M. Drawing units: the XL lying area is 120 units = 100 cm (K = 1.2 units per cm).
 * The fixed 0-100 cm ruler measures the lying area, as in the size table. Pure SVG + CSS transform, no images.
 */
const XL_CM = 100
const K = 1.2

export function SizeVisual({ lang }: { lang: Lang }) {
  const t = dict[lang].sizes
  const sizes = config.product.sizes
  const [id, setId] = useState<SizeId>('L')
  const s = sizes.find((x) => x.id === id)!
  const scale = s.length / XL_CM
  const caption = fill(t.visualCaption, { size: s.id, dims: `${s.length} x ${s.width} cm`, weight: weightLabel(s.id, lang) })

  return (
    <div className="mb-6 rounded-3xl border border-line bg-white p-5 sm:p-6">
      <fieldset>
        <legend className="mb-3 font-semibold">{t.pick}</legend>
        <div className="flex gap-2">
          {sizes.map((x) => (
            <label
              key={x.id}
              className="flex min-h-11 min-w-16 cursor-pointer items-center justify-center rounded-full border-2 border-plum px-5 font-display text-lg font-semibold text-plum transition-colors hover:bg-plum-soft has-checked:bg-plum has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-plum"
            >
              <input
                type="radio"
                name={`size-visual-${lang}`}
                value={x.id}
                checked={x.id === id}
                onChange={() => setId(x.id)}
                className="sr-only"
              />
              {x.id}
            </label>
          ))}
        </div>
      </fieldset>

      <svg viewBox="-14 -2 158 64" className="mx-auto mt-4 w-full max-w-xl" role="img" aria-label={caption}>
        {/* Ruler, fixed: 0-100 cm */}
        <line x1="-12" y1="52" x2={XL_CM * K + 22} y2="52" stroke="var(--dj-line)" strokeWidth="0.6" />
        {[0, 25, 50, 75, 100].map((cm) => (
          <g key={cm}>
            <line x1={cm * K + 10} y1="52" x2={cm * K + 10} y2="54.5" stroke="var(--dj-muted)" strokeWidth="0.4" />
            <text x={cm * K + 10} y="60" textAnchor="middle" fontSize="4.6" fill="var(--dj-muted)">
              {cm === XL_CM ? `${cm} cm` : cm}
            </text>
          </g>
        ))}
        <g className="size-visual" style={{ transform: `translate(10px, 52px) scale(${scale})` }}>
          {/* Bed, front view at XL. Origin = left edge of the lying area; bolster ends 12 units (10 cm) outside it. */}
          <rect x="-12" y="-26" width="144" height="16" rx="5" fill="var(--dj-plum-soft)" />
          <rect x="0" y="-16" width="120" height="16" rx="1.5" fill="var(--dj-ivory)" stroke="var(--dj-muted)" strokeWidth="0.5" />
          <line x1="0.5" y1="-11" x2="119.5" y2="-11" stroke="var(--dj-line)" strokeWidth="0.5" strokeDasharray="1.5 1.2" />
          <path d="M-12 0V-14a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4V0Z" fill="var(--dj-plum-soft)" stroke="var(--dj-muted)" strokeWidth="0.5" />
          <path d="M120 0V-14a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4V0Z" fill="var(--dj-plum-soft)" stroke="var(--dj-muted)" strokeWidth="0.5" />
          {/* Lying dog (sphinx pose), facing left, about 70 cm long at XL */}
          <g transform="translate(12 -16) scale(1)">
            <path
              d="M0 -18.5C0 -21 3 -22.5 7 -23C9 -27 12 -29.5 17 -29.5C21 -29.5 24 -27 25 -24C27 -21 30 -20 35 -20.5C48 -22 66 -21 76 -18C83 -16 86 -11 85 -6C84.5 -2 82 0 77 0L6 0C2 0 1 -1 1 -2.5C1 -4 3 -4.5 6 -4.5L22 -5C21 -9 18 -12 13 -13.5C9 -14.5 5 -15 2 -15.5C0.5 -16 0 -17 0 -18.5Z"
              fill="var(--dj-plum)"
            />
            <path d="M84 -10C90 -10 93 -7 95 -3" stroke="var(--dj-plum)" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M15 -27.5C19 -27 21 -24 20 -18C17 -19 14.5 -23 15 -27.5Z" fill="var(--dj-white)" opacity="0.2" />
            <path d="M70 -1C66 -6 67 -12 74 -13" stroke="var(--dj-white)" strokeOpacity="0.2" strokeWidth="0.8" fill="none" />
            <circle cx="8.5" cy="-21.5" r="0.9" fill="var(--dj-white)" />
          </g>
        </g>
      </svg>

      <p className="mt-2 font-semibold" aria-live="polite">
        {caption}
      </p>
      <p className="mt-1 text-sm text-muted">{t.visualNote}</p>
    </div>
  )
}

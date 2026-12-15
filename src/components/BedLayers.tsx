import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Scroll-driven assembly of the bed (U-bolster model, rendered from the 3D model into
 * public/images/bed-layers/f00..f23.webp; f00 = assembled, f23 = pulled apart).
 *
 * - The first paint is one static frame (the exploded view), loaded lazily, so the hero and LCP are untouched.
 * - The other frames load only when the section comes near the viewport.
 * - With prefers-reduced-motion the exploded frame simply stays.
 * - `children(active)` renders the text column; `active` is the step that matches the current frame.
 */
const FRAMES = 24
const src = (i: number) => `/images/bed-layers/f${String(i).padStart(2, '0')}.webp`

export function BedLayers({ alt, steps, children }: { alt: string; steps: number; children: (active: number) => ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const el = root.current
    const pic = img.current
    if (!el || !pic || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const loaded = new Array<boolean>(FRAMES).fill(false)
    loaded[FRAMES - 1] = true
    let started = false
    let shown = FRAMES - 1
    let raf = 0

    const preload = () => {
      if (started) return
      started = true
      for (let i = FRAMES - 2; i >= 0; i--) {
        const im = new Image()
        im.decoding = 'async'
        im.onload = () => {
          loaded[i] = true
          update()
        }
        im.src = src(i)
      }
    }

    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = innerHeight
      // 0 when the section top reaches the middle of the viewport, 1 when its bottom reaches the bottom.
      const start = vh * 0.5
      const end = vh
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height - end + start)))
      const eased = p * p * (3 - 2 * p)
      let want = Math.round((1 - eased) * (FRAMES - 1))
      // Use the nearest frame that is already in the cache.
      for (let d = 0; d < FRAMES && !loaded[want]; d++) {
        if (loaded[want + d]) want += d
        else if (loaded[want - d]) want -= d
      }
      if (want !== shown && loaded[want]) {
        shown = want
        pic.src = src(want)
      }
      setActive(p <= 0 ? -1 : Math.min(steps - 1, Math.floor(p * steps)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preload()
          addEventListener('scroll', onScroll, { passive: true })
          addEventListener('resize', onScroll)
          onScroll()
        } else {
          removeEventListener('scroll', onScroll)
          removeEventListener('resize', onScroll)
        }
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [steps])

  return (
    <div ref={root} className="md:grid md:grid-cols-2 md:gap-10">
      <div className="sticky top-16 z-10 -mx-4 mb-4 border-b border-line bg-ivory px-4 py-2 md:static md:mx-0 md:mb-0 md:border-0 md:bg-transparent md:p-0">
        <div className="md:sticky md:top-24">
          <img
            ref={img}
            src={src(FRAMES - 1)}
            alt={alt}
            width={640}
            height={686}
            loading="lazy"
            decoding="async"
            className="mx-auto h-[30vh] w-auto max-w-full object-contain md:h-auto md:max-h-[calc(100vh-8rem)]"
          />
        </div>
      </div>
      <div>{children(active)}</div>
    </div>
  )
}

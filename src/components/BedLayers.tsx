import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Scroll-driven assembly of the bed (U-bolster model, rendered from the 3D model into
 * public/images/bed-layers/f00..f35.webp, 560x600; f00 = assembled, f35 = pulled apart).
 *
 * Smoothness: the frames are decoded once up front and drawn on a <canvas>; the shown position eases toward the
 * scroll position (no jumps when the wheel moves in steps), and two neighbouring frames are blended by the
 * fraction in between, so 36 frames look continuous.
 * - The first paint is one static <img> (the exploded view, lazy), so the hero and LCP are untouched; it also
 *   carries the alt text. The canvas lies over it once every frame is ready.
 * - The other frames load only when the section comes near the viewport.
 * - With prefers-reduced-motion the exploded frame simply stays.
 * - `children(active)` renders the text column; `active` is the step that matches the current position.
 */
const FRAMES = 36
const W = 560
const H = 600
const src = (i: number) => `/images/bed-layers/f${String(i).padStart(2, '0')}.webp`

export function BedLayers({ alt, steps, children }: { alt: string; steps: number; children: (active: number) => ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(-1)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!el || !cv || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const frames: HTMLImageElement[] = []
    let loaded = false
    let started = false
    let visible = false
    let raf = 0
    let target = 0
    let current = -1

    const progress = () => {
      const r = el.getBoundingClientRect()
      const vh = innerHeight
      // 0 when the section top reaches the middle of the viewport, 1 when its bottom reaches the bottom.
      const start = vh * 0.5
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height - vh + start)))
      return p
    }

    const draw = (p: number) => {
      const eased = p * p * (3 - 2 * p)
      const f = (1 - eased) * (FRAMES - 1)
      const a = Math.floor(f)
      const b = Math.min(FRAMES - 1, a + 1)
      const t = f - a
      ctx.clearRect(0, 0, W, H)
      ctx.globalAlpha = 1
      ctx.drawImage(frames[a], 0, 0, W, H)
      if (t > 0.01 && b !== a) {
        ctx.globalAlpha = t
        ctx.drawImage(frames[b], 0, 0, W, H)
      }
    }

    const tick = () => {
      raf = 0
      target = progress()
      current = current < 0 ? target : current + (target - current) * 0.2
      if (Math.abs(target - current) < 0.0008) current = target
      if (loaded) draw(current)
      setActive(current <= 0 ? -1 : Math.min(steps - 1, Math.floor(current * steps)))
      if (visible && current !== target) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const preload = () => {
      if (started) return
      started = true
      for (let i = 0; i < FRAMES; i++) {
        const im = new Image(W, H)
        im.src = src(i)
        frames.push(im)
      }
      Promise.all(frames.map((im) => im.decode()))
        .then(() => {
          loaded = true
          setReady(true)
          kick()
        })
        .catch(() => {})
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting)
        if (visible) {
          preload()
          addEventListener('scroll', kick, { passive: true })
          addEventListener('resize', kick)
          kick()
        } else {
          removeEventListener('scroll', kick)
          removeEventListener('resize', kick)
        }
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      removeEventListener('scroll', kick)
      removeEventListener('resize', kick)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [steps])

  return (
    <div ref={root} className="md:grid md:grid-cols-2 md:gap-10">
      <div className="sticky top-16 z-10 -mx-4 mb-4 border-b border-line bg-ivory px-4 py-2 md:static md:mx-0 md:mb-0 md:border-0 md:bg-transparent md:p-0">
        <div className="md:sticky md:top-24">
          <div className="relative mx-auto w-fit">
            <img
              src={src(FRAMES - 1)}
              alt={alt}
              width={W}
              height={H}
              loading="lazy"
              decoding="async"
              className="h-[30vh] w-auto max-w-full object-contain md:h-auto md:max-h-[calc(100vh-8rem)]"
            />
            <canvas
              ref={canvas}
              width={W}
              height={H}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full bg-ivory ${ready ? '' : 'invisible'}`}
            />
          </div>
        </div>
      </div>
      <div>{children(active)}</div>
    </div>
  )
}

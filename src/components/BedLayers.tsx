import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-driven assembly of the bed (U-bolster model).
 *
 * Each layer is its own transparent image (public/images/bed-parts/*.webp, 840x900, rendered from the 3D model
 * with one fixed camera, every layer in its assembled position). Scrolling only moves them with CSS transforms,
 * so the browser composites on the GPU: no frame swaps,
 * no decoding while scrolling, no in-between ghosting.
 * - LAYERS[].dy is how far the layer moves up when fully pulled apart, in percent of the image height
 *   (projected from the 3D model). `occ` is the part of the right bolster arm that lies in front of the mattress
 *   when assembled; it fades out as soon as the layers lift.
 * - p = 0 shows the bed pulled apart, p = 1 assembled. Before the script runs (and with reduced motion) the
 *   pulled-apart view stays.
 * - `children(active)` renders the text column; `active` is the step that matches the current position.
 */
const W = 840;
const H = 900;
const LAYERS = [
  { k: "shadow", dy: 0 },
  { k: "base", dy: 0 },
  { k: "bolster", dy: -5.36 },
  { k: "hr", dy: -12.55 },
  { k: "mem", dy: -18.82 },
  { k: "liner", dy: -25.89 },
  { k: "mcov", dy: -33.18 },
  { k: "occ", dy: -5.36 },
] as const;
/** Layers move SPREAD times their real 3D distance apart, for wider gaps; the stack shrinks a little when pulled
 * apart (around its bottom edge) so the top cover stays inside the box. */
const SPREAD = 1.6;
const SHRINK = 0.08;
const layerStyle = (dy: number, t: number) =>
  `translate3d(0,${(dy * SPREAD * t).toFixed(3)}%,0)`;
const stackStyle = (t: number) => `scale(${(1 - SHRINK * t).toFixed(4)})`;

export function BedLayers({
  alt,
  steps,
  children,
}: {
  alt: string;
  steps: number;
  children: (active: number) => ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = root.current;
    const st = stack.current;
    if (!el || !st || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const imgs = [...st.querySelectorAll<HTMLImageElement>("img")];

    let visible = false;
    let raf = 0;
    let target = 0;
    let current = -1;
    let lastActive = -2;

    const progress = () => {
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // 0 when the section top reaches the middle of the viewport, 1 when its bottom reaches the bottom.
      const start = vh * 0.5;
      return Math.min(
        1,
        Math.max(0, (start - r.top) / (r.height - vh + start)),
      );
    };

    const apply = (p: number) => {
      const eased = p * p * (3 - 2 * p);
      const t = 1 - eased; // 1 = pulled apart
      st.style.transform = stackStyle(t);
      imgs.forEach((im, i) => {
        const l = LAYERS[i];
        im.style.transform = layerStyle(l.dy, t);
        if (l.k === "occ") im.style.opacity = String(Math.max(0, 1 - t * 6));
      });
    };

    const tick = () => {
      raf = 0;
      target = progress();
      current = current < 0 ? target : current + (target - current) * 0.18;
      if (Math.abs(target - current) < 0.0005) current = target;
      apply(current);
      const a =
        current <= 0 ? -1 : Math.min(steps - 1, Math.floor(current * steps));
      if (a !== lastActive) {
        lastActive = a;
        setActive(a);
      }
      if (visible && current !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          addEventListener("scroll", kick, { passive: true });
          addEventListener("resize", kick);
          kick();
        } else {
          removeEventListener("scroll", kick);
          removeEventListener("resize", kick);
        }
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      removeEventListener("scroll", kick);
      removeEventListener("resize", kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [steps]);

  return (
    <div ref={root} className="md:grid md:grid-cols-2 md:gap-10">
      <div className="sticky top-16 z-10 -mx-4 mb-4 border-b border-line bg-ivory px-4 py-2 md:static md:mx-0 md:mb-0 md:border-0 md:bg-transparent md:p-0">
        <div className="md:sticky md:top-24">
          <div
            role="img"
            aria-label={alt}
            className="relative mx-auto aspect-[840/900] h-[30vh] max-w-full md:h-auto md:max-h-[calc(100vh-8rem)] md:w-full md:max-w-[560px]"
          >
            <div
              ref={stack}
              className="absolute inset-0 will-change-transform"
              style={{ transform: stackStyle(1), transformOrigin: "50% 100%" }}
            >
              {LAYERS.map((l) => (
                <img
                  key={l.k}
                  src={`/images/bed-parts/${l.k}.webp`}
                  alt=""
                  width={W}
                  height={H}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain will-change-transform"
                  style={{
                    transform: layerStyle(l.dy, 1),
                    opacity: l.k === "occ" ? 0 : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div>{children(active)}</div>
    </div>
  );
}

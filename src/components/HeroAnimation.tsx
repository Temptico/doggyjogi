import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * Hero animation: a dog walks to the bed, steps in and lies down (3D, rendered to an 84 KB MP4 from
 * the bed's 3D model; poster = the last frame, 6 KB). The poster is what loads first; the video loads
 * only when it is played. It plays once when the hero is visible, unless prefers-reduced-motion is set.
 * A button pauses, plays and replays it (WCAG 2.2.2).
 */
type State = 'idle' | 'playing' | 'paused' | 'ended'

export function HeroAnimation({ label, play, pause, replay }: { label: string; play: string; pause: string; replay: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<State>('idle')

  useEffect(() => {
    const v = video.current
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          v.play().catch(() => setState('idle'))
        }
      },
      { threshold: 0.5 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (state === 'playing') v.pause()
    else {
      if (state === 'ended') v.currentTime = 0
      v.play().catch(() => setState('idle'))
    }
  }
  const Icon = state === 'playing' ? Pause : state === 'ended' ? RotateCcw : Play
  const action = state === 'playing' ? pause : state === 'ended' ? replay : play

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-white">
      <video
        ref={video}
        className="h-full w-full object-cover"
        src="/images/dog-lies-down.mp4"
        poster="/images/dog-lies-down.webp"
        width={800}
        height={600}
        muted
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setState('playing')}
        onPause={() => setState((s) => (s === 'ended' ? s : 'paused'))}
        onEnded={() => setState('ended')}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={action}
        title={action}
        className="absolute right-3 bottom-3 flex h-11 w-11 items-center justify-center rounded-full bg-plum text-white shadow-sm hover:bg-plum-hover"
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}

import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * Hero animation: a dog walks in, steps onto the bed and lies down (10 s video made with Gemini, no sound,
 * 960x540 H.264, about 470 KB; poster = the last frame, about 18 KB). The poster is what loads first; the video loads
 * only when it is played. It plays once when the hero is visible, unless prefers-reduced-motion is set.
 * A button pauses, plays and replays it (WCAG 2.2.2). The file is served by functions/media/[name].ts, which adds
 * the byte-range support iPhones need to play a video.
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
    <div className="relative aspect-video overflow-hidden rounded-3xl border border-line bg-[#e9e5dc]">
      <video
        ref={video}
        className="h-full w-full object-cover"
        src="/media/dog-walks-in.mp4"
        poster="/images/dog-walks-in.webp"
        width={960}
        height={540}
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

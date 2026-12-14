import type { ReactNode } from 'react'
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import { config } from '../../src/config'

export interface WaitlistAdProps {
  hook: string
  title: string
  points: string[]
  cta: string
  url: string
}

// Brand colors from the site's single source (src/config.ts).
const { plum: PLUM, white: WHITE, butter: BUTTER } = config.theme

const Fade = ({ children }: { children: ReactNode }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const s = spring({ frame, fps, config: { damping: 200 } })
  return <div style={{ opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)` }}>{children}</div>
}

/**
 * Text-only placeholder ad until product footage exists: hook, promise, three points, offer.
 * Replace the backgrounds with <Video>/<Img> from public/ once there are shots of the bed.
 */
export const WaitlistAd = ({ hook, title, points, cta, url }: WaitlistAdProps) => (
  <AbsoluteFill style={{ backgroundColor: PLUM, color: WHITE, fontFamily: 'Fredoka, Arial, sans-serif', padding: 90, justifyContent: 'center' }}>
    <Sequence durationInFrames={75}>
      <AbsoluteFill style={{ justifyContent: 'center', padding: 90 }}>
        <Fade>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.1 }}>{hook}</div>
        </Fade>
      </AbsoluteFill>
    </Sequence>
    <Sequence from={75} durationInFrames={105}>
      <AbsoluteFill style={{ justifyContent: 'center', padding: 90 }}>
        <Fade>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
        </Fade>
      </AbsoluteFill>
    </Sequence>
    <Sequence from={180} durationInFrames={90}>
      <AbsoluteFill style={{ justifyContent: 'center', padding: 90, gap: 36 }}>
        {points.map((p, i) => (
          <Sequence key={p} from={i * 15} layout="none">
            <Fade>
              <div style={{ fontSize: 68, fontWeight: 600 }}>
                <span style={{ color: BUTTER }}>+ </span>
                {p}
              </div>
            </Fade>
          </Sequence>
        ))}
      </AbsoluteFill>
    </Sequence>
    <Sequence from={270}>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 90, gap: 48, textAlign: 'center' }}>
        <Fade>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: 2 }}>
            Doggy<span style={{ color: BUTTER }}>Jogi</span>
          </div>
        </Fade>
        <Fade>
          <div style={{ background: BUTTER, color: PLUM, borderRadius: 999, padding: '32px 56px', fontSize: 60, fontWeight: 700 }}>{cta}</div>
        </Fade>
        <Fade>
          <div style={{ fontSize: 48 }}>{url}</div>
        </Fade>
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
)

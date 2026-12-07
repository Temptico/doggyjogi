import { Composition } from 'remotion'
import { WaitlistAd, type WaitlistAdProps } from './WaitlistAd'

// Ad formats for Meta: 9:16 (Reels, Stories) and 4:5 (Feed). 30 fps, 12 seconds.
const sl: WaitlistAdProps = {
  hook: 'Tvoj pes spi na trdih tleh?',
  title: 'Postelja, na kateri se tvoj pes res naspi.',
  points: ['Memory pena', 'Vodoodporna notranja prevleka', 'Pranje na 60 °C'],
  cta: 'Prvih 100 dobi 10 % popusta',
  url: 'doggyjogi.com',
}
const hr: WaitlistAdProps = {
  hook: 'Tvoj pas spava na tvrdom podu?',
  title: 'Krevet na kojem se tvoj pas stvarno naspava.',
  points: ['Memory pjena', 'Vodootporna unutarnja navlaka', 'Pranje na 60 °C'],
  cta: 'Prvih 100 dobiva 10 % popusta',
  url: 'doggyjogi.com/hr',
}

export const Root = () => (
  <>
    <Composition id="waitlist-sl-9x16" component={WaitlistAd} durationInFrames={360} fps={30} width={1080} height={1920} defaultProps={sl} />
    <Composition id="waitlist-sl-4x5" component={WaitlistAd} durationInFrames={360} fps={30} width={1080} height={1350} defaultProps={sl} />
    <Composition id="waitlist-hr-9x16" component={WaitlistAd} durationInFrames={360} fps={30} width={1080} height={1920} defaultProps={hr} />
    <Composition id="waitlist-hr-4x5" component={WaitlistAd} durationInFrames={360} fps={30} width={1080} height={1350} defaultProps={hr} />
  </>
)

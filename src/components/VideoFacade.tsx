import { Play } from 'lucide-react'
import type { Lang } from '../config'
import { dict, fill } from '../i18n'
import { Picture } from './Picture'

/** "https://youtu.be/ID" or "https://www.youtube.com/watch?v=ID" -> "ID". */
const youtubeId = (url: string) => {
  const u = new URL(url)
  return u.hostname === 'youtu.be' ? u.pathname.slice(1) : (u.searchParams.get('v') ?? '')
}

/**
 * Click-to-load YouTube video. Until the visitor presses play, the page shows only a local poster and a link,
 * so no YouTube script, cookie or request is loaded. public/video-facade.js swaps in the privacy-enhanced
 * player (youtube-nocookie.com) on click; without JavaScript the link opens the video on YouTube.
 * Not used yet: set config.video.youtubeUrl and add <VideoFacade> where it belongs.
 */
export function VideoFacade({ url, poster, title, lang }: { url: string; poster: string; title: string; lang: Lang }) {
  const id = youtubeId(url)
  const t = dict[lang].video
  return (
    <figure>
      <a
        href={`https://www.youtube.com/watch?v=${id}`}
        data-video-id={id}
        data-video-title={title}
        target="_blank"
        rel="noopener"
        className="group relative block overflow-hidden rounded-3xl"
      >
        <Picture name={poster} alt="" placeholder={title} aspect="aspect-video" sizes="(min-width: 1024px) 960px, 100vw" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-butter text-plum shadow-xl transition-transform group-hover:scale-105">
            <Play className="ml-1 h-9 w-9" aria-hidden="true" />
          </span>
        </span>
        <span className="sr-only">{fill(t.play, { title })}</span>
      </a>
      <figcaption className="mt-3 text-sm text-muted">{t.note}</figcaption>
    </figure>
  )
}

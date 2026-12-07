// Click-to-load YouTube: replaces the poster link with the privacy-enhanced player only after a click.
// Plain script (no framework). Include it with <script src="/video-facade.js" defer> on a page with a video.
document.addEventListener('click', function (event) {
  var link = event.target.closest && event.target.closest('a[data-video-id]')
  if (!link) return
  event.preventDefault()
  var frame = document.createElement('iframe')
  frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(link.dataset.videoId) + '?autoplay=1&rel=0'
  frame.title = link.dataset.videoTitle || 'Video'
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
  frame.allowFullscreen = true
  frame.className = 'aspect-video w-full rounded-3xl border-0'
  link.replaceWith(frame)
  frame.focus()
})

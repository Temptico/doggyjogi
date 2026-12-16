/**
 * GET /media/<name>.mp4: serves the video public/images/<name>.mp4 with HTTP Range support.
 *
 * Cloudflare Pages answers a Range request for a static file with 200 and the whole file. Safari on iPhone and
 * iPad asks for byte ranges and does not play a <video> without 206 partial responses, so the hero video goes
 * through this Function, which cuts the requested range out of the file itself.
 */
interface Env {
  ASSETS: Fetcher
}

const NAME = /^[\w-]+\.mp4$/

/** "bytes=0-1", "bytes=500-" or "bytes=-500" -> [start, end]; null = no usable range, 'invalid' = 416. */
function parseRange(header: string, size: number): [number, number] | null | 'invalid' {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim())
  if (!m || (!m[1] && !m[2])) return null
  if (!m[1]) {
    const tail = Number(m[2])
    return tail > 0 ? [Math.max(0, size - tail), size - 1] : 'invalid'
  }
  const start = Number(m[1])
  const end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1
  return start <= end && start < size ? [start, end] : 'invalid'
}

export const onRequest: PagesFunction<Env> = async ({ request, env, params }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } })
  const name = typeof params.name === 'string' ? params.name : ''
  if (!NAME.test(name)) return new Response('Not found', { status: 404 })

  const asset = await env.ASSETS.fetch(new URL(`/images/${name}`, request.url))
  if (!asset.ok || !(asset.headers.get('content-type') ?? '').startsWith('video/')) return new Response('Not found', { status: 404 })

  const etag = asset.headers.get('etag') ?? ''
  const headers = new Headers({
    'content-type': 'video/mp4',
    'accept-ranges': 'bytes',
    'cache-control': 'public, max-age=2592000',
    'x-content-type-options': 'nosniff',
  })
  if (etag) headers.set('etag', etag)

  if (etag && request.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers })

  const body = await asset.arrayBuffer()
  const size = body.byteLength
  const head = request.method === 'HEAD'
  const ifRange = request.headers.get('if-range')
  const rangeHeader = request.headers.get('range')
  const range = rangeHeader && (!ifRange || ifRange === etag) ? parseRange(rangeHeader, size) : null

  if (range === 'invalid') {
    headers.set('content-range', `bytes */${size}`)
    return new Response(null, { status: 416, headers })
  }
  if (!range) {
    headers.set('content-length', String(size))
    return new Response(head ? null : body, { status: 200, headers })
  }
  const [start, end] = range
  headers.set('content-range', `bytes ${start}-${end}/${size}`)
  headers.set('content-length', String(end - start + 1))
  return new Response(head ? null : body.slice(start, end + 1), { status: 206, headers })
}

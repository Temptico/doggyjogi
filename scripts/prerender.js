// Injects server-rendered HTML into the built pages so content is visible without JS, inlines the
// (small) stylesheet so the first paint does not wait for a CSS request, and preloads each page's
// own code-split chunk so hydration does not wait for an extra round trip.
import { createHash } from 'node:crypto'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')
const { render, routes, pageModules } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'))

// Preload the Latin files of both fonts (above the fold). Latin Extended is tiny after scripts/fonts.js.
const fontPreloads = ['inter-latin-wght-normal.woff2', 'nunito-latin-wght-normal.woff2']
  .map((f) => `<link rel="preload" href="/fonts/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('')

// consent.js keeps its file name, so pages link it with a content hash and it can be cached for a long time.
const consentHash = createHash('sha256').update(readFileSync(resolve(dist, 'consent.js'))).digest('hex').slice(0, 10)

/** The chunk of a page module plus everything it imports statically. */
function chunkFiles(key, seen = new Set()) {
  const chunk = manifest[key]
  if (!chunk || seen.has(chunk.file)) return seen
  seen.add(chunk.file)
  for (const imp of chunk.imports ?? []) chunkFiles(imp, seen)
  return seen
}

for (const route of routes) {
  const path = resolve(dist, route.file)
  const html = readFileSync(path, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error(`Root marker missing in ${route.file}`)

  const already = new Set([...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map((m) => m[1]))
  const preloads =
    !route.hydrate
      ? ''
      : [...chunkFiles(pageModules[route.kind])]
          .filter((f) => !already.has(f))
          .map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
          .join('')

  // Static pages (hydrate false) need no JavaScript at all: drop the client entry and its preloads.
  const page = !route.hydrate ? html.replace(/<script type="module"[^>]*><\/script>|<link rel="modulepreload"[^>]*>/g, '') : html

  const out = page
    .replace('src="/consent.js"', `src="/consent.js?v=${consentHash}"`)
    .replace('</title>', `</title>${fontPreloads}`)
    .replace('</head>', `${preloads}</head>`)
    .replace(marker, `<div id="root">${render(route.path)}</div>`)
    .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g, (_, href) => {
      const css = readFileSync(resolve(dist, href), 'utf8')
      return `<style>${css}</style>`
    })

  writeFileSync(path, out)
  console.log(`prerendered dist/${route.file}`)
}

rmSync(ssrDir, { recursive: true, force: true })
rmSync(resolve(dist, '.vite'), { recursive: true, force: true })

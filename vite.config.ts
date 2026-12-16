import { existsSync, readdirSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import { configWarnings, headTags, llmsTxt, robotsTxt, sitemapXml } from './seo.ts'
import { config } from './src/config.ts'
import { routeByFile, routes } from './src/routes.ts'

const root = import.meta.dirname

function listImages(): string[] {
  const dir = resolve(root, 'public/images')
  if (!existsSync(dir)) return []
  return readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .map((f) => `images/${f.replace(/\\/g, '/')}`)
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
}

// Serves /zasebnost -> zasebnost.html locally (Cloudflare Pages does this in production).
const cleanUrls =
  (base: string): Connect.NextHandleFunction =>
  (req, _res, next) => {
    const url = req.url?.split('?')[0] ?? '/'
    if (url !== '/' && !url.includes('.') && existsSync(resolve(base, `.${url}.html`))) {
      req.url = `${url}.html${req.url?.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''}`
    }
    next()
  }

// /media/<name>.mp4 is a Pages Function in production (functions/media/[name].ts, adds byte ranges). The local
// servers serve the same file straight from /images.
const mediaFiles: Connect.NextHandleFunction = (req, _res, next) => {
  if (req.url?.startsWith('/media/')) req.url = req.url.replace('/media/', '/images/')
  next()
}

function seoPlugin(): Plugin {
  let preview = false
  return {
    name: 'doggyjogi-seo',
    configResolved(c) {
      preview = loadEnv(c.mode, root).VITE_PREVIEW === '1'
    },
    transformIndexHtml(html, ctx) {
      const file = relative(root, ctx.filename).replace(/\\/g, '/')
      const route = routeByFile(file)
      if (!route) throw new Error(`${file} is not a route in src/routes.ts`)
      const attrs = [
        `lang="${route.lang}"`,
        `data-route="${route.path}"`,
        `data-kind="${route.kind}"`,
        // Read by public/consent.js. Empty = no Pixel.
        `data-pixel="${config.measurement.metaPixelId}"`,
      ].join(' ')
      return { html: html.replace(/<html[^>]*>/, `<html ${attrs}>`), tags: headTags(route) }
    },
    configureServer(server) {
      server.middlewares.use(mediaFiles)
      server.middlewares.use(cleanUrls(root))
    },
    configurePreviewServer(server) {
      server.middlewares.use(mediaFiles)
      server.middlewares.use(cleanUrls(resolve(root, 'dist')))
    },
    buildStart() {
      if (this.environment.name !== 'client') return
      const missing = routes.filter((r) => !existsSync(resolve(root, r.file)))
      if (missing.length) this.error(`Missing HTML entry files (copy index.html): ${missing.map((r) => r.file).join(', ')}`)
      this.info(preview ? 'VITE_PREVIEW=1: preview build, placeholders allowed' : 'production build: placeholders not allowed')
      for (const w of configWarnings()) this.info(`[todo] ${w}`)
    },
    generateBundle() {
      if (this.environment.name !== 'client') return
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
    },
  }
}

export default defineConfig({
  // The code is written against the React API; preact/compat runs it with a ~10 KB runtime instead of ~60 KB.
  plugins: [preact(), tailwindcss(), seoPlugin()],
  ssr: { noExternal: true },
  appType: 'mpa',
  define: {
    // Images present in public/images: pages show a labeled placeholder until a file is there.
    __IMAGES__: JSON.stringify(listImages()),
  },
  server: {
    // /api/waitlist runs in `npm run pages:dev` (wrangler, port 8788); the Vite dev server forwards to it.
    proxy: { '/api': 'http://localhost:8788' },
  },
  build: {
    manifest: true,
    rollupOptions: {
      input: Object.fromEntries(routes.map((r) => [r.file.replace(/\.html$/, '').replace(/\//g, '-'), resolve(root, r.file)])),
    },
  },
})

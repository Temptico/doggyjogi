// Final build gate. Fails the build if dist/ contains:
// - an en dash or em dash anywhere (house style: plain hyphens only),
// - a visible TODO,
// - a visible placeholder in square brackets ([VPIŠI E-MAIL], [ROK HRAMBE], ...) in a production build.
//   A preview build (VITE_PREVIEW=1) may contain them; they are listed instead.
// It also checks the build env: VITE_PREVIEW must be empty or "1", and a production build must not carry
// preview content.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')

/** VITE_PREVIEW from the environment or from the .env files Vite reads, like Vite does. */
function previewFlag() {
  if (process.env.VITE_PREVIEW !== undefined) return process.env.VITE_PREVIEW
  for (const f of ['.env.production.local', '.env.local', '.env.production', '.env']) {
    try {
      const m = readFileSync(resolve(root, f), 'utf8').match(/^VITE_PREVIEW=(.*)$/m)
      if (m) return m[1].trim()
    } catch {
      // File not there.
    }
  }
  return ''
}

const errors = []
const preview = previewFlag()
if (preview !== '' && preview !== '1') errors.push(`VITE_PREVIEW must be empty or "1", got "${preview}"`)
const isPreview = preview === '1'

const textExt = new Set(['.html', '.js', '.css', '.txt', '.xml', '.json', '.svg', '.webmanifest'])
const readableExt = new Set(['.html', '.txt', '.xml'])
const DASHES = /[\u2013\u2014]/g
// Placeholders: capitals (with Slovenian letters), spaces, hyphens and underscores in square brackets.
const PLACEHOLDER = /\[[A-ZČŠŽĆĐ][A-ZČŠŽĆĐ0-9 _-]{1,60}\]/g

const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else files.push(p)
  }
}
walk(dist)

/** Visible text: strip <script> and <style> blocks and tags, keep attribute values people see (alt, placeholder). */
const visible = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*?\s(?:alt|placeholder|aria-label|title|content)="([^"]*)"[^>]*>/gi, ' $1 ')
    .replace(/<[^>]+>/g, ' ')

const placeholders = new Map()
for (const file of files) {
  const ext = extname(file)
  const rel = relative(dist, file).replace(/\\/g, '/')
  if (!textExt.has(ext) && !rel.startsWith('_')) continue
  const text = readFileSync(file, 'utf8')

  for (const m of text.matchAll(DASHES)) {
    errors.push(`${rel}: ${m[0] === '\u2013' ? 'en' : 'em'} dash near "${text.slice(Math.max(0, m.index - 30), m.index + 30)}"`)
  }
  if (readableExt.has(ext)) {
    const shown = ext === '.html' ? visible(text) : text
    if (/\bTODO\b/.test(shown)) errors.push(`${rel}: visible TODO`)
    // Photo placeholder boxes (components/Picture) belong only in a preview build.
    if (!isPreview && /Tu pride|Ovdje dolazi/.test(shown)) errors.push(`${rel}: photo placeholder text in a production build`)
    for (const m of shown.matchAll(PLACEHOLDER)) {
      if (!placeholders.has(m[0])) placeholders.set(m[0], new Set())
      placeholders.get(m[0]).add(rel)
    }
  }
}

if (placeholders.size) {
  const list = [...placeholders].map(([p, where]) => `  ${p}  (${[...where].join(', ')})`).join('\n')
  if (isPreview) console.log(`check-dist: preview build, ${placeholders.size} placeholder(s) left:\n${list}`)
  else errors.push(`placeholders left in a production build (fill them in src/config.ts or src/i18n.ts, or build with VITE_PREVIEW=1):\n${list}`)
}

if (errors.length) {
  console.error(`check-dist: ${errors.length} problem(s)\n${errors.map((e) => `  - ${e}`).join('\n')}`)
  process.exit(1)
}
console.log(`check-dist: ${files.length} files OK (${isPreview ? 'preview' : 'production'} build, no en/em dashes, no visible TODOs)`)

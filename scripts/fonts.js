// Shrinks the self-hosted font files (Inter, Fredoka) in dist/fonts to the characters the site actually uses.
// Runs after the prerender step: it scans every built HTML page, and for each @font-face in
// src/index.css keeps only the characters inside that face's unicode-range (plus printable ASCII
// and č š ž ć đ for every face, so anything typed into a form still renders in the web font). The weight axis stays
// variable. Sources in public/fonts are untouched; only the copies in dist/ are replaced.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import subsetFont from 'subset-font'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')

const html = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (name.endsWith('.html')) html.push(readFileSync(p, 'utf8'))
  }
}
walk(dist)
const used = new Set([...html.join('')].map((c) => c.codePointAt(0)))

/** "U+0100-02BA,U+0304" -> [[0x100, 0x2ba], [0x304, 0x304]] */
const parseRange = (range) =>
  range.split(',').map((part) => {
    const [a, b] = part.trim().replace(/^U\+/i, '').split('-')
    return [parseInt(a, 16), parseInt(b ?? a, 16)]
  })

const css = readFileSync(resolve(root, 'src/index.css'), 'utf8')
const faces = [...css.matchAll(/@font-face\s*{[^}]*?url\('\/fonts\/([^']+\.woff2)'\)[^}]*?unicode-range:\s*([^;]+);/g)]
if (!faces.length) throw new Error('fonts.js: no @font-face with unicode-range found in src/index.css')

for (const [, file, range] of faces) {
  const ranges = parseRange(range)
  const inRange = (cp) => ranges.some(([a, b]) => cp >= a && cp <= b)
  const keep = new Set([...used].filter(inRange))
  // Keep printable ASCII and the Slovenian/Croatian letters, for text typed into the forms (the dog's name).
  for (let cp = 0x20; cp <= 0x7e; cp++) if (inRange(cp)) keep.add(cp)
  for (const c of 'čšžćđČŠŽĆĐ') if (inRange(c.codePointAt(0))) keep.add(c.codePointAt(0))
  if (!keep.size) keep.add(0x20)

  const source = readFileSync(resolve(root, 'public/fonts', file))
  const text = String.fromCodePoint(...keep)
  const out = await subsetFont(source, text, { targetFormat: 'woff2' })
  writeFileSync(resolve(dist, 'fonts', file), out)
  console.log(`fonts: ${file} ${Math.round(source.length / 1024)} KB -> ${Math.round(out.length / 1024)} KB (${keep.size} characters)`)
}

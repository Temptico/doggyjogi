// Generates the social preview images (public/og/doggyjogi-<lang>.png, 1200x630) and the PNG icons from config
// and i18n. Run `npm run og` after changing colors or the hero copy, then commit the PNGs.
// Text uses system fonts (Segoe UI on Windows, Arial as fallback): resvg cannot read woff2.
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { config, langs } from '../src/config.ts'
import { dict, fill } from '../src/i18n.ts'

const pub = resolve(import.meta.dirname, '..', 'public')
const { theme } = config
const font = "'Segoe UI', Arial, sans-serif"
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Paw mark, same as src/components/Logo.tsx, drawn in a 32x32 box: plum disc with a butter paw.
 * On a plum background (OG image) the colors swap, so the disc stays visible.
 */
const paw = (x, y, size, disc = theme.plum, mark = theme.butter) => `
  <g transform="translate(${x} ${y}) scale(${size / 32})">
    <circle cx="16" cy="16" r="16" fill="${disc}"/>
    <ellipse cx="16" cy="20" rx="6" ry="5" fill="${mark}"/>
    <circle cx="9.5" cy="13" r="2.6" fill="${mark}"/>
    <circle cx="13.5" cy="9" r="2.6" fill="${mark}"/>
    <circle cx="18.5" cy="9" r="2.6" fill="${mark}"/>
    <circle cx="22.5" cy="13" r="2.6" fill="${mark}"/>
  </g>`

function wrap(text, max) {
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) {
      lines.push(line)
      line = word
    } else line = (line + ' ' + word).trim()
  }
  if (line) lines.push(line)
  return lines
}

function og(lang) {
  const t = dict[lang]
  const title = wrap(t.meta.ogTitle, 24).slice(0, 3)
  const early = fill(t.hero.earlyBird, { count: config.product.earlyBird.count, percent: config.product.earlyBird.discountPercent })
  const sub = wrap(early, 48).slice(0, 2)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${theme.plum}"/>
  <circle cx="1080" cy="560" r="280" fill="${theme.butter}" opacity="0.14"/>
  ${paw(80, 64, 64, theme.butter, theme.plum)}
  <text x="160" y="110" font-family="${font}" font-weight="700" font-size="44" fill="${theme.white}">Doggy<tspan fill="${theme.butter}">Jogi</tspan></text>
  <text x="80" y="200" font-family="${font}" font-weight="700" font-size="26" fill="${theme.butter}" letter-spacing="2">${esc(t.meta.ogEyebrow.toUpperCase())}</text>
  ${title.map((l, i) => `<text x="80" y="${270 + i * 74}" font-family="${font}" font-weight="800" font-size="64" fill="${theme.white}">${esc(l)}</text>`).join('\n  ')}
  ${sub.map((l, i) => `<text x="80" y="${290 + title.length * 74 + i * 40}" font-family="${font}" font-size="30" fill="${theme.plumSoft}">${esc(l)}</text>`).join('\n  ')}
</svg>`
}

const render = (svg, width) =>
  new Resvg(svg, {
    fitTo: width ? { mode: 'width', value: width } : { mode: 'original' },
    font: { loadSystemFonts: true, defaultFontFamily: 'Arial' },
  })
    .render()
    .asPng()

mkdirSync(resolve(pub, 'og'), { recursive: true })
for (const lang of langs) {
  writeFileSync(resolve(pub, 'og', `doggyjogi-${lang}.png`), render(og(lang)))
  console.log(`public/og/doggyjogi-${lang}.png`)
}

const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">${paw(0, 0, 32)}</svg>`
writeFileSync(resolve(pub, 'favicon.svg'), icon(32) + '\n')
for (const [file, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-512.png', 512],
]) {
  writeFileSync(resolve(pub, file), render(icon(size), size))
  console.log(`public/${file}`)
}

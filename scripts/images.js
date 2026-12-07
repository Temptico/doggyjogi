// Builds web images from the sources in media/ into public/images/:
//   media/<name>.(jpg|jpeg|png|webp) -> public/images/<name>.webp (1600 wide) and <name>-800.webp
// Expected names (see src/config.ts): hero, size-m, size-l, size-xl, video-poster. 4:3 crops work best
// (the video poster is 16:9). Run `npm run images` after adding or replacing a file, then commit public/images.
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'

const root = resolve(import.meta.dirname, '..')
const media = resolve(root, 'media')
const out = resolve(root, 'public/images')
mkdirSync(out, { recursive: true })

if (!existsSync(media)) {
  console.log('No media/ folder, nothing to do.')
} else {
  for (const file of readdirSync(media)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue
    const name = file.replace(/\.[^.]+$/, '')
    const input = resolve(media, file)
    await sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(resolve(out, `${name}.webp`))
    await sharp(input).rotate().resize({ width: 800 }).webp({ quality: 78 }).toFile(resolve(out, `${name}-800.webp`))
    console.log(`public/images/${name}.webp, ${name}-800.webp`)
  }
}

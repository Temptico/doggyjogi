// Renders every composition to out/<id>.mp4. Run `npm install` in video/ once, then `npm run render`.
import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition, getCompositions } from '@remotion/renderer'
import { resolve } from 'node:path'

const serveUrl = await bundle({ entryPoint: resolve(import.meta.dirname, 'src/index.ts') })
for (const { id } of await getCompositions(serveUrl)) {
  const composition = await selectComposition({ serveUrl, id })
  await renderMedia({ composition, serveUrl, codec: 'h264', outputLocation: resolve(import.meta.dirname, 'out', `${id}.mp4`) })
  console.log(`out/${id}.mp4`)
}

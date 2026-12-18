/**
 * Downloads the free-licence photos listed in photo-sources.json (Unsplash License) and gives them all the same
 * treatment: a warm late-afternoon grade, softer saturation and lifted blacks, so photos from different authors
 * read as one set next to the palette. Writes public/photos/<file>-{sm,lg}.webp.
 * Landscape photos are cropped to 3:2 (so before/after pairs line up); the portrait to 4:5.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const sources = JSON.parse(await fs.readFile(path.join(root, 'scripts/photo-sources.json'), 'utf8'))
const outDir = path.join(root, 'public/photos')
const cacheDir = path.join(root, 'node_modules/.cache/photos')
await fs.mkdir(outDir, { recursive: true })
await fs.mkdir(cacheDir, { recursive: true })

const SIZES = { landscape: { lg: [1600, 1067], sm: [800, 533] }, portrait: { lg: [1200, 1500], sm: [600, 750] } }

const grade = (image) =>
  image
    .modulate({ saturation: 0.78 })
    // Warm shift: a touch more red, a little less blue.
    .recomb([
      [1.05, 0.03, 0],
      [0.01, 1.0, 0.01],
      [0, 0.04, 0.88],
    ])
    // Lift the blacks and soften the whites, like a print on matte paper.
    .linear(0.9, 14)

for (const source of sources) {
  const cached = path.join(cacheDir, `${source.file}.jpg`)
  try {
    await fs.access(cached)
  } catch {
    const response = await fetch(`https://images.unsplash.com/${source.base}?w=2400&q=85&fm=jpg`)
    if (!response.ok) throw new Error(`${source.file}: HTTP ${response.status}`)
    await fs.writeFile(cached, Buffer.from(await response.arrayBuffer()))
  }
  const sizes = SIZES[source.kind ?? 'landscape']
  for (const [name, [width, height]] of Object.entries(sizes)) {
    await grade(sharp(cached).resize(width, height, { fit: 'cover', position: sharp.strategy.attention }))
      .webp({ quality: name === 'lg' ? 78 : 72 })
      .toFile(path.join(outDir, `${source.file}-${name}.webp`))
  }
  console.log('✓', source.file)
}

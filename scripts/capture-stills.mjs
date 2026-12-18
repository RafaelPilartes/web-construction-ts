// Renders still images from the scene itself:
// - public/stills/{desktop,mobile}/phase-N.jpg: each build stop (reduced motion, no WebGL)
// - public/stills/{desktop,mobile}/poster.jpg: stop 1 framed like the live page (loading poster)
// - public/stills/{desktop,mobile}/showcase-<facade>-<day|night>-<assembled|exploded>.jpg: "A tua casa" without WebGL
// - public/works/work-N.jpg: the three concept images
// Usage (with the dev server running): node scripts/capture-stills.mjs [baseUrl] [--only=stops|posters|showcase|works]
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const baseUrl = process.argv.find((arg) => arg.startsWith('http')) ?? 'http://localhost:5179/'
const only = process.argv.find((arg) => arg.startsWith('--only='))?.slice(7)
const run = (group) => !only || only === group

const STOPS = 6
const FACADES = ['cal', 'laterite', 'betao']
const layouts = [
  { name: 'desktop', width: 1600, height: 1000, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 520, deviceScaleFactor: 2 },
]
const posters = [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 2 },
]
/** Concept images: other finishes, light and angles of the same model. Angles are offsets from the home orbit pose. */
const works = [
  { facade: 'laterite', night: 0, exploded: 0, azimuth: -0.22, polar: 0.1, zoom: 0.92 },
  { facade: 'cal', night: 1, exploded: 0, azimuth: 2.5, polar: -0.1, zoom: 0.88 },
  { facade: 'betao', night: 0, exploded: 0, azimuth: -1.05, polar: -0.45, zoom: 1.05 },
]

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })

const shoot = async (context, query, path, quality = 82) => {
  const page = await context.newPage()
  await page.goto(`${baseUrl}?${query}`, { waitUntil: 'networkidle' })
  await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 40000 })
  await page.waitForTimeout(300)
  await page.screenshot({ path, type: 'jpeg', quality })
  await page.close()
}

const contextFor = (size) =>
  browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: size.deviceScaleFactor })

for (const layout of layouts) {
  await mkdir(`public/stills/${layout.name}`, { recursive: true })
  const context = await contextFor(layout)
  if (run('stops')) {
    for (let stop = 1; stop <= STOPS; stop += 1) {
      await shoot(context, `capture=${stop}&layout=${layout.name}`, `public/stills/${layout.name}/phase-${stop}.jpg`)
    }
  }
  if (run('showcase')) {
    for (const facade of FACADES) {
      for (const night of [0, 1]) {
        for (const exploded of [0, 1]) {
          const name = `showcase-${facade}-${night ? 'night' : 'day'}-${exploded ? 'exploded' : 'assembled'}`
          await shoot(context, `capture=showcase&layout=${layout.name}&facade=${facade}&night=${night}&exploded=${exploded}`, `public/stills/${layout.name}/${name}.jpg`, 78)
        }
      }
    }
  }
  await context.close()
}

if (run('posters')) {
  for (const poster of posters) {
    const context = await contextFor(poster)
    await shoot(context, `capture=1&layout=${poster.name}&framing=page`, `public/stills/${poster.name}/poster.jpg`, 78)
    await context.close()
  }
}

if (run('works')) {
  await mkdir('public/works', { recursive: true })
  const context = await contextFor({ width: 1200, height: 900, deviceScaleFactor: 1 })
  for (const [index, work] of works.entries()) {
    const query = `capture=showcase&layout=desktop&facade=${work.facade}&night=${work.night}&exploded=${work.exploded}&azimuth=${work.azimuth}&polar=${work.polar}&zoom=${work.zoom}`
    await shoot(context, query, `public/works/work-${index + 1}.jpg`, 84)
  }
  await context.close()
}

await browser.close()
console.log('stills saved')

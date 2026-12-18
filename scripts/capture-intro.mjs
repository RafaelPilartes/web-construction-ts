// The opening screen: a short video, timed frames, and how long it stays up, at desktop and 390 px.
// Also a "slow 3D" run (the scene module delayed by 2.5 s) to show the progress line following real loading.
// Usage (with the dev server running): node scripts/capture-intro.mjs [baseUrl] [outDir]
import { mkdir, rename } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/intro'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const SCENE_MODULE = /scene\/ConstructionScene|ConstructionScene-.*\.js/

const runs = [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false, slow: false },
  { name: 'mobile-390', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true, slow: false },
  { name: 'desktop-slow-3d', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false, slow: true },
]

for (const run of runs) {
  const { name, slow, ...device } = run
  const context = await browser.newContext({
    ...device,
    viewport: { width: device.width, height: device.height },
    recordVideo: { dir: outDir, size: { width: device.width, height: device.height } },
  })
  const page = await context.newPage()
  // Times (from navigation start) when the opening appears and leaves, and when the 3D reports each milestone.
  await page.addInitScript(() => {
    window.__openingTimes = {}
    const observer = new MutationObserver(() => {
      const present = Boolean(document.querySelector('[aria-busy="true"]'))
      if (present && !window.__openingTimes.shown) window.__openingTimes.shown = performance.now()
      if (!present && window.__openingTimes.shown && !window.__openingTimes.gone) window.__openingTimes.gone = performance.now()
      const canvas = document.querySelector('canvas')
      if (canvas && !window.__openingTimes.canvas) window.__openingTimes.canvas = performance.now()
    })
    document.addEventListener('DOMContentLoaded', () => observer.observe(document.body, { childList: true, subtree: true }))
  })
  if (slow) {
    await page.route(SCENE_MODULE, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2500))
      await route.continue().catch(() => {})
    })
  }
  const started = Date.now()
  await page.goto(baseUrl, { waitUntil: 'commit' })
  const frames = []
  for (const at of [300, 700, 1100, 1500, 1900, 2300, 3000]) {
    const wait = at - (Date.now() - started)
    if (wait > 0) await page.waitForTimeout(wait)
    const path = join(outDir, `${name}-${String(at).padStart(4, '0')}.png`)
    await page.screenshot({ path })
    frames.push(path)
  }
  await page.waitForFunction(() => !document.querySelector('[aria-busy="true"]'), null, { timeout: 15000 })
  const times = await page.evaluate(() => window.__openingTimes)
  const shownFor = Math.round(times.gone - times.shown)
  await page.waitForTimeout(800)
  // A reload in the same session must not show the opening again.
  await page.unroute(SCENE_MODULE).catch(() => {})
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 15000 })
  await page.waitForTimeout(400)
  const shownAgain = await page.evaluate(() => Boolean(document.querySelector('[aria-busy="true"]')))
  const video = page.video()
  await context.close()
  await rename(await video.path(), join(outDir, `opening-${name}.webm`))
  console.log(`${name}: opening on screen ${shownFor} ms (appeared at ${Math.round(times.shown)} ms, canvas at ${Math.round(times.canvas ?? 0)} ms); shown again on reload: ${shownAgain}`)
}
await browser.close()

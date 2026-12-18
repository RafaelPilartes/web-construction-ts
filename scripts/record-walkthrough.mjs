// Records a short desktop video scrolling through all six stops, and screenshots
// the page with the 3D module blocked (what a visitor sees before the scene loads).
// Usage (with the dev server running): node scripts/record-walkthrough.mjs [baseUrl] [outDir]
import { mkdir, rename } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/review'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })

for (const viewport of [{ name: 'desktop', width: 1440, height: 900, scale: 1 }, { name: 'mobile-390', width: 390, height: 844, scale: 2 }]) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: viewport.scale })
  const page = await context.newPage()
  // Slow 3D download: what shows while the scene module is still on its way.
  await page.route(/scene\/ConstructionScene|ConstructionScene-.*\.js/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 4000))
    await route.continue().catch(() => {})
  })
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1500)
  await page.screenshot({ path: join(outDir, `before-3d-${viewport.name}.png`) })
  // Failed 3D download: the page must survive with the still image.
  await page.unroute(/scene\/ConstructionScene|ConstructionScene-.*\.js/)
  await page.route(/scene\/ConstructionScene|ConstructionScene-.*\.js/, (route) => route.abort())
  await page.goto(`${baseUrl}?nocache=${Date.now()}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: join(outDir, `3d-failed-${viewport.name}.png`) })
  await context.close()
}

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: outDir, size: { width: 1440, height: 900 } },
})
const page = await context.newPage()
await page.goto(baseUrl, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
for (let step = 0; step < 60; step += 1) {
  await page.mouse.wheel(0, 75)
  await page.waitForTimeout(130)
}
await page.waitForTimeout(400)
const sections = await page.locator('[data-phase-section]').count()
for (let step = 0; step < sections * 12; step += 1) {
  await page.mouse.wheel(0, 75)
  await page.waitForTimeout(110)
}
await page.waitForTimeout(2000)
const video = page.video()
await context.close()
await rename(await video.path(), join(outDir, 'walkthrough-desktop.webm'))
await browser.close()
console.log('done')

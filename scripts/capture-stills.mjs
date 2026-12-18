// Renders the scene frozen at each stop and saves the still images used for
// prefers-reduced-motion, browsers without WebGL and the loading poster.
// Usage (with `npm run dev` running): node scripts/capture-stills.mjs [baseUrl]
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const STOPS = 6
const layouts = [
  { name: 'desktop', width: 1600, height: 1000, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 520, deviceScaleFactor: 2 },
]

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
for (const layout of layouts) {
  await mkdir(`public/stills/${layout.name}`, { recursive: true })
  const context = await browser.newContext({
    viewport: { width: layout.width, height: layout.height },
    deviceScaleFactor: layout.deviceScaleFactor,
  })
  const page = await context.newPage()
  for (let stop = 1; stop <= STOPS; stop += 1) {
    await page.goto(`${baseUrl}?capture=${stop}&layout=${layout.name}`, { waitUntil: 'networkidle' })
    await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 30000 })
    await page.waitForTimeout(500)
    await page.screenshot({ path: `public/stills/${layout.name}/phase-${stop}.jpg`, type: 'jpeg', quality: 82 })
  }
  await context.close()
}

// Loading posters: stop 1 framed like the live page (same viewport ratio, text space kept).
for (const poster of [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 2 },
]) {
  const context = await browser.newContext({ viewport: { width: poster.width, height: poster.height }, deviceScaleFactor: poster.deviceScaleFactor })
  const page = await context.newPage()
  await page.goto(`${baseUrl}?capture=1&layout=${poster.name}&framing=page`, { waitUntil: 'networkidle' })
  await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 30000 })
  await page.waitForTimeout(500)
  await page.screenshot({ path: `public/stills/${poster.name}/poster.jpg`, type: 'jpeg', quality: 78 })
  await context.close()
}
await browser.close()
console.log('stills saved to public/stills/')

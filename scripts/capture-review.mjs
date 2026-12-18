// Screenshots of every stop of the live page, at desktop and phone widths.
// Usage: node scripts/capture-review.mjs [baseUrl] [outDir]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/review'
const STOPS = 6

const viewports = [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { name: 'mobile-390', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
]

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const consoleErrors = []

for (const viewport of viewports) {
  const context = await browser.newContext({ ...viewport, viewport: { width: viewport.width, height: viewport.height } })
  const page = await context.newPage()
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') consoleErrors.push(`[${viewport.name}] ${message.text()}`)
  })
  page.on('pageerror', (error) => consoleErrors.push(`[${viewport.name}] pageerror ${error.message}`))
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  const dir = join(outDir, viewport.name)
  await mkdir(dir, { recursive: true })

  for (let stop = 0; stop < STOPS; stop += 1) {
    await page.evaluate((index) => {
      const section = document.querySelectorAll('[data-phase-section]')[index]
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
    }, stop)
    await page.waitForTimeout(2600)
    await page.screenshot({ path: join(dir, `stop-${stop + 1}.png`) })
  }
  await context.close()
}

await browser.close()
if (consoleErrors.length) console.log(consoleErrors.join('\n'))
console.log('done')

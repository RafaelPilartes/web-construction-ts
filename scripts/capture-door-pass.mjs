// Screenshots between stops 5 and 6 (approach, door opening, crossing the threshold).
// Usage (with the dev server running): node scripts/capture-door-pass.mjs [baseUrl] [outDir]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/review/door-pass'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(baseUrl, { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)
for (const fraction of [0.3, 0.5, 0.68, 0.8, 0.9]) {
  await page.evaluate((value) => {
    const section = document.querySelectorAll('[data-phase-section]')[4]
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + value * window.innerHeight, behavior: 'instant' })
  }, fraction)
  await page.waitForTimeout(2600)
  await page.screenshot({ path: join(outDir, `door-${Math.round(fraction * 100)}.png`) })
}
await browser.close()

// Quick screenshots of "A tua casa" only, at desktop and phone widths.
// Usage (with the dev server running): node scripts/capture-showcase.mjs [baseUrl] [outDir]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/showcase'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
for (const viewport of [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { name: 'mobile-390', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
]) {
  const context = await browser.newContext({ ...viewport, viewport: { width: viewport.width, height: viewport.height } })
  const page = await context.newPage()
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  await page.evaluate(() => {
    const section = document.querySelector('#your-home')
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
  })
  await page.waitForTimeout(3200)
  await page.screenshot({ path: join(outDir, `${viewport.name}-day.png`) })
  await page.locator('#your-home label', { hasText: /^(Noite|Night)$/ }).click()
  await page.locator('#your-home label', { hasText: /^(Por pisos|By floor)$/ }).click()
  await page.waitForTimeout(2800)
  await page.screenshot({ path: join(outDir, `${viewport.name}-night-exploded.png`) })
  await context.close()
}
await browser.close()
console.log('done')

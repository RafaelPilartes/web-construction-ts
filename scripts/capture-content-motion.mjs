// Screenshots of the content motion: the cover flying from process into works (Flip),
// the pinned works strip at several points, and a hovered card. Desktop and phone.
// Usage (with the dev server running): node scripts/capture-content-motion.mjs [baseUrl] [outDir]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/content-motion'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { name: 'mobile-390', width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
]) {
  const context = await browser.newContext({ ...viewport, viewport: { width: viewport.width, height: viewport.height } })
  const page = await context.newPage()
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)
  const sectionTop = (selector) =>
    page.evaluate((target) => document.querySelector(target).getBoundingClientRect().top + window.scrollY, selector)
  const scrollTo = (top) => page.evaluate((value) => window.scrollTo({ top: value, behavior: 'instant' }), top)

  const worksTop = await sectionTop('section[data-flip-target]')
  // Approach: process in view, then the moment works crosses the flip line.
  await scrollTo(worksTop - viewport.height * 0.9)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: join(outDir, `${viewport.name}-1-process.png`) })
  await scrollTo(worksTop - viewport.height * 0.45)
  await page.waitForTimeout(450)
  await page.screenshot({ path: join(outDir, `${viewport.name}-2-flip-mid.png`) })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: join(outDir, `${viewport.name}-3-flip-end.png`) })
  // Through the pinned strip.
  for (const [index, extra] of [0, 0.35, 0.7, 1].entries()) {
    const span = await page.evaluate(() => {
      const track = document.querySelector('[data-strip-track]')
      return track.scrollWidth - window.innerWidth
    })
    await scrollTo(worksTop + span * extra)
    await page.waitForTimeout(1300)
    await page.screenshot({ path: join(outDir, `${viewport.name}-4-strip-${index + 1}.png`) })
  }
  if (!viewport.hasTouch) {
    const card = page.locator('[data-tilt]').nth(1)
    const box = await card.boundingBox()
    if (box) {
      await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.25, { steps: 6 })
      await page.waitForTimeout(400)
      await page.screenshot({ path: join(outDir, `${viewport.name}-5-card-hover.png`) })
    }
  }
  await context.close()
}
await browser.close()
console.log('done')

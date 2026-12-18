// Review screenshots of the live page at desktop and phone widths:
// each build stop, "A tua casa" in several states, and the whole page as viewport-sized slices.
// Usage (with the dev server running): node scripts/capture-review.mjs [baseUrl] [outDir]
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

const scrollToElement = (page, selector, extra = 0) =>
  page.evaluate(
    ({ target, offset }) => {
      const element = typeof target === 'number' ? document.querySelectorAll('[data-phase-section]')[target] : document.querySelector(target)
      window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + offset, behavior: 'instant' })
    },
    { target: selector, offset: extra },
  )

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
    await scrollToElement(page, stop)
    await page.waitForTimeout(2600)
    await page.screenshot({ path: join(dir, `stop-${stop + 1}.png`) })
  }

  // "A tua casa": default, rotated, night, exploded, laterite facade.
  await scrollToElement(page, '#your-home')
  await page.waitForTimeout(3000)
  await page.screenshot({ path: join(dir, 'showcase-1-day.png') })
  const surface = page.locator('.orbit-surface')
  const box = await surface.boundingBox()
  if (box) {
    const y = box.y + box.height * 0.45
    await page.mouse.move(box.x + box.width * 0.6, y)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.35, y, { steps: 12 })
    await page.mouse.up()
    await page.waitForTimeout(1500)
    await page.screenshot({ path: join(dir, 'showcase-2-rotated.png') })
  }
  const showcase = page.locator('#your-home')
  await showcase.locator('label', { hasText: /^(Noite|Night)$/ }).click()
  await page.waitForTimeout(2600)
  await page.screenshot({ path: join(dir, 'showcase-3-night.png') })
  await showcase.locator('label', { hasText: /^(Por pisos|By floor)$/ }).click()
  await page.waitForTimeout(2600)
  await page.screenshot({ path: join(dir, 'showcase-4-night-exploded.png') })
  await showcase.locator('label', { hasText: /^(Fim de tarde|Late afternoon)$/ }).click()
  await page.waitForTimeout(2600)
  await page.screenshot({ path: join(dir, 'showcase-5-day-exploded.png') })
  await showcase.locator('label', { hasText: /^(Montada|Assembled)$/ }).click()
  await showcase.locator('label', { hasText: /^Laterite$/ }).click()
  await page.getByRole('button', { name: /Repor a vista|Reset view/ }).click()
  await page.waitForTimeout(2600)
  await page.screenshot({ path: join(dir, 'showcase-6-laterite.png') })

  // Whole page as viewport slices, top to bottom.
  const pageDir = join(dir, 'page')
  await mkdir(pageDir, { recursive: true })
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  let slice = 0
  for (let top = 0; top < total; top += viewport.height) {
    await page.evaluate((value) => window.scrollTo({ top: value, behavior: 'instant' }), top)
    await page.waitForTimeout(1100)
    slice += 1
    await page.screenshot({ path: join(pageDir, `slice-${String(slice).padStart(2, '0')}.png`) })
  }
  await context.close()
}

await browser.close()
if (consoleErrors.length) console.log([...new Set(consoleErrors)].join('\n'))
console.log('done')

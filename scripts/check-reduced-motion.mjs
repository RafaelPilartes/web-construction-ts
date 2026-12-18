import { chromium } from 'playwright-core'
// Full-page screenshots with prefers-reduced-motion: reduce. Usage: node scripts/check-reduced-motion.mjs <outDir>
const out = process.argv[2] ?? 'captures/review/reduced-motion'
const browser = await chromium.launch({ channel: 'chrome' })
for (const v of [{ n: 'desktop', w: 1440, h: 900, d: 1 }, { n: 'mobile-390', w: 390, h: 844, d: 2 }]) {
  const ctx = await browser.newContext({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: v.d, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('http://localhost:5179/', { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 80))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(800)
  const unloaded = await page.evaluate(() => [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).length)
  console.log(v.n, 'unloaded images:', unloaded)
  const canvases = await page.locator('canvas').count()
  const lenis = await page.evaluate(() => document.documentElement.classList.contains('lenis'))
  await page.screenshot({ path: `${out}/reduced-${v.n}.png`, fullPage: true })
  console.log(v.n, 'canvases:', canvases, 'lenis:', lenis, 'errors:', errors.length)
  await ctx.close()
}
await browser.close()

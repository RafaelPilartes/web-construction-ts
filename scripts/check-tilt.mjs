// Checks that a work card leans towards the pointer and shows its glare on hover (desktop).
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(process.argv[2] ?? 'http://localhost:5179/', { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
await page.evaluate(() => {
  const works = document.querySelector('section[data-flip-target]')
  const track = document.querySelector('[data-strip-track]')
  window.scrollTo({ top: works.getBoundingClientRect().top + window.scrollY + (track.scrollWidth - innerWidth) * 0.45, behavior: 'instant' })
})
await page.waitForTimeout(1500)
const cards = page.locator('[data-tilt]')
for (let index = 0; index < 3; index += 1) {
  const box = await cards.nth(index).boundingBox()
  if (!box || box.x < 0 || box.x + box.width > 1440) continue
  await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2, { steps: 5 })
  await page.waitForTimeout(300)
  const result = await cards.nth(index).evaluate((card) => ({
    tilting: card.hasAttribute('data-tilting'),
    transform: getComputedStyle(card.querySelector('.tilt-card-surface')).transform,
    glare: getComputedStyle(card.querySelector('.tilt-card-glare')).opacity,
  }))
  console.log('card', index + 1, JSON.stringify(result))
  await page.screenshot({ path: 'captures/phase2b/content-motion/desktop-5-card-hover.png', clip: { x: Math.max(0, box.x - 40), y: Math.max(0, box.y - 40), width: Math.min(box.width + 80, 1440), height: box.height + 80 } })
  break
}
await browser.close()

// Screenshots for the README (docs/screenshots/), taken once the opening has lifted and the entrances have played.
// Usage (dev server or preview running): node scripts/capture-docs.mjs [baseUrl]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const baseUrl = (process.argv[2] ?? 'http://localhost:5179').replace(/\/$/, '')
const outDir = 'docs/screenshots'

const viewports = [
  { name: 'desktop', width: 1440, height: 900, scale: 1, isMobile: false },
  { name: 'mobile', width: 390, height: 844, scale: 2, isMobile: true },
]

/** Each shot: a path, and where to stop on the page (a selector to bring to the top, or a build stop index). */
const SHOTS = [
  { name: '01-home-opening-stop', path: '/', stop: 0 },
  { name: '02-home-interior-stop', path: '/', stop: 5 },
  { name: '03-home-your-home', path: '/', selector: '#your-home', offset: 0 },
  { name: '04-home-services', path: '/', selector: '#services-title', offset: -150 },
  { name: '05-home-before-after', path: '/', selector: '#before-after-title', offset: -120 },
  { name: '06-services', path: '/servicos' },
  { name: '07-works-showroom', path: '/obras', selector: '.showroom', offset: -70 },
  { name: '08-work-page', path: '/obras/reabilitacao-estrada-lubango' },
  { name: '09-about-founder', path: '/sobre', selector: 'section:has(#founder-title)', offset: 10 },
  { name: '10-contact-form', path: '/contactos', selector: '#pedido', offset: -90 },
  { name: '11-not-found', path: '/pagina-que-nao-existe' },
]

const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.scale,
    isMobile: viewport.isMobile,
    hasTouch: viewport.isMobile,
  })
  const page = await context.newPage()
  const dir = join(outDir, viewport.name)
  await mkdir(dir, { recursive: true })

  // Scroll step by step so every scroll-driven animation above the target plays as it would for a reader.
  const walkTo = async (target) => {
    const from = await page.evaluate(() => window.scrollY)
    const step = target > from ? 140 : -140
    for (let y = from; step > 0 ? y < target : y > target; y += step) {
      await page.evaluate((top) => window.scrollTo(0, top), y)
      await page.waitForTimeout(30)
    }
    await page.evaluate((top) => window.scrollTo(0, top), target)
  }

  let currentPath = ''
  for (const shot of SHOTS) {
    if (shot.path !== currentPath || shot.stop === 0) {
      await page.goto(`${baseUrl}${shot.path}`, { waitUntil: 'networkidle' })
      // The opening screen and the first title reveal.
      await page.waitForTimeout(shot.path === '/' ? 6000 : 3200)
      currentPath = shot.path
    }
    if (shot.stop !== undefined && shot.stop > 0) {
      const top = await page.evaluate((index) => {
        const section = document.querySelectorAll('[data-phase-section]')[index]
        return section.getBoundingClientRect().top + window.scrollY
      }, shot.stop)
      await walkTo(top)
    } else if (shot.selector) {
      const top = await page.evaluate(
        ({ selector, offset }) => {
          const element = document.querySelector(selector)
          return Math.max(0, element.getBoundingClientRect().top + window.scrollY + offset)
        },
        { selector: shot.selector, offset: shot.offset ?? 0 },
      )
      await walkTo(top)
    }
    // Let the entrances, counters and the camera settle.
    await page.waitForTimeout(2600)
    const png = await page.screenshot()
    await sharp(png).webp({ quality: 80 }).toFile(join(dir, `${shot.name}.webp`))
    console.log('✓', viewport.name, shot.name)
  }
  await context.close()
}

await browser.close()

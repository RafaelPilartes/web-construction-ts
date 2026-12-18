// Full-page screenshots of every inner page (and any path you pass) at 1440 px and 390 px.
// Each page is scrolled top to bottom first so the one-time entrances fire, then captured whole.
// Usage (dev server running): node scripts/capture-pages.mjs [baseUrl] [outDir] [--only=/obras,/sobre] [--scale=1]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const args = process.argv.slice(2)
const positional = args.filter((arg) => !arg.startsWith('--'))
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.split('=')[1]
const baseUrl = (positional[0] ?? 'http://localhost:5179').replace(/\/$/, '')
const outDir = positional[1] ?? 'captures/pages'
const scale = Number(option('scale') ?? 1)

const PATHS = option('only')?.split(',') ?? [
  '/servicos',
  '/servicos/estradas-e-pavimentacao',
  '/obras',
  '/obras/reabilitacao-estrada-lubango',
  '/sobre',
  '/parceiros',
  '/carreiras',
  '/contactos',
  '/pagina-que-nao-existe',
]

const viewports = [
  { name: '1440', width: 1440, height: 900, isMobile: false, hasTouch: false },
  { name: '390', width: 390, height: 844, isMobile: true, hasTouch: true },
]

const browser = await chromium.launch({ channel: 'chrome' })
const problems = []

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: scale, isMobile: viewport.isMobile, hasTouch: viewport.hasTouch })
  const page = await context.newPage()
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`[${viewport.name}] ${message.text()}`)
  })
  page.on('pageerror', (error) => problems.push(`[${viewport.name}] pageerror ${error.message}`))
  await mkdir(join(outDir, viewport.name), { recursive: true })

  for (const path of PATHS) {
    await page.goto(`${baseUrl}${path}`, { waitUntil: 'networkidle' })
    // Wait for the opening screen to lift.
    await page.waitForTimeout(2600)
    // Lazy images grow the page as it scrolls, so the height is read again on every step.
    for (let y = 0; y < (await page.evaluate(() => document.documentElement.scrollHeight)); y += Math.round(viewport.height * 0.33)) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
      await page.waitForTimeout(110)
    }
    await page.waitForTimeout(700)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.waitForTimeout(400)
    const name = path === '/' ? 'home' : path.slice(1).replaceAll('/', '_')
    await page.screenshot({ path: join(outDir, viewport.name, `${name}.png`), fullPage: true })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 0) problems.push(`[${viewport.name}] ${path}: page is ${overflow}px wider than the screen`)
    console.log('✓', viewport.name, path)
  }
  await context.close()
}

await browser.close()
if (problems.length) console.log('\nProblems:\n' + problems.join('\n'))

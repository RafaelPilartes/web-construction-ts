// Frames of the opening logo intro (desktop), to check its timing and look.
// Usage (with the dev server running): node scripts/capture-intro.mjs [baseUrl] [outDir]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const baseUrl = process.argv[2] ?? 'http://localhost:5179/'
const outDir = process.argv[3] ?? 'captures/intro'
await mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(baseUrl, { waitUntil: 'commit' })
const start = Date.now()
for (const at of [250, 600, 950, 1300, 1650, 2000, 2500, 3200]) {
  const wait = at - (Date.now() - start)
  if (wait > 0) await page.waitForTimeout(wait)
  await page.screenshot({ path: join(outDir, `intro-${String(at).padStart(4, '0')}.png`) })
}
await browser.close()
console.log('done')

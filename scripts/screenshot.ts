/**
 * Takes pictures of every page for review, from the built site.
 *
 *   npm run shots                     every route, three sizes, plus home in 10 steps
 *   npm run shots -- --reduced        the same with reduced motion
 *   npm run shots -- --only=home --size=390 --steps=20 --scale=2
 */
import { mkdir } from 'node:fs/promises'
import { chromium, type Page } from 'playwright'
import { routeMeta } from '../src/content/seo'
import { serve } from './serve'

const arg = (name: string) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const reduced = process.argv.includes('--reduced')
const steps = Number(arg('steps') ?? 10)
const sizes = [
  [390, 844],
  [768, 1024],
  [1440, 900],
].filter(([w]) => !arg('size') || Number(arg('size')) === w) as [number, number][]
const out = `${arg('out') ?? 'qa/screenshots'}${reduced ? '/reduced' : ''}`

/** Scrolls through the page once so reveals run and lazy images load. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.6) {
      scrollTo(0, y)
      await pause(60)
    }
    scrollTo(0, 0)
    await Promise.all(
      [...document.images]
        // A lazy image that is hidden at this size never loads, so don't wait for it.
        .filter((i) => i.offsetParent !== null)
        .map((i) => i.decode().catch(() => undefined)),
    )
    await pause(1300)
  })
}

const server = await serve()
const browser = await chromium.launch()
await mkdir(out, { recursive: true })
let problems = 0

for (const [width, height] of sizes) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: Number(arg('scale') ?? 1),
    isMobile: width < 700,
    hasTouch: width < 1000,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  })
  // tsx wraps inner functions in a helper that does not exist in the browser.
  await context.addInitScript('globalThis.__name = (fn) => fn')
  const page = await context.newPage()
  const report = (message: string) => {
    problems++
    console.error(`  ! ${width} ${page.url()}: ${message}`)
  }
  page.on('console', (m) => {
    // The not-found page is meant to answer with a 404, so its own address is not a problem.
    const expected = m.location().url.endsWith('/no-such-page/')
    if (['error', 'warning'].includes(m.type()) && !expected)
      report(`${m.text()} ${m.location().url}`)
  })
  page.on('pageerror', (e) => report(e.message))
  page.on('requestfailed', (r) => {
    if (!/ERR_ABORTED/.test(r.failure()?.errorText ?? '')) report(`failed: ${r.url()}`)
  })

  for (const [key, { path }] of Object.entries(routeMeta)) {
    if (arg('only') && arg('only') !== key) continue
    await page.goto(server.url(path), { waitUntil: 'networkidle' })
    await settle(page)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    if (overflow > 0) report(`page is ${overflow}px wider than the window`)
    await page.screenshot({ path: `${out}/${key}-${width}.jpg`, fullPage: true, quality: 75 })

    if (key === 'home') {
      for (let i = 0; i < steps; i++) {
        await page.evaluate(
          (f) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f),
          i / steps,
        )
        await page.waitForTimeout(1100)
        const name = String(Math.round((i / steps) * 100)).padStart(2, '0')
        await page.screenshot({ path: `${out}/home-${width}-${name}.jpg`, quality: 75 })
      }
    }
    console.log(`${key} at ${width}`)
  }
  await context.close()
}

await browser.close()
await server.close()
console.log(problems ? `${problems} problem(s)` : 'No errors, no sideways scroll')
process.exit(problems ? 1 : 0)

/**
 * Runs Lighthouse (mobile) on every page of the built site and saves the reports in
 * qa/lighthouse/. Run `npm run build` first, then `npm run lighthouse`.
 * Stops with an error when a page misses the budget.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'
import { chromium } from 'playwright'
import { routeMeta } from '../src/content/seo'
import { serve } from './serve'

const BUDGET = { performance: 90, accessibility: 95, 'best-practices': 95, seo: 95 }
const LIMITS = { 'largest-contentful-paint': 2500, 'cumulative-layout-shift': 0.05 }

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7)
const server = await serve()
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless=new', '--no-first-run'],
})
mkdirSync('qa/lighthouse', { recursive: true })

const rows: string[] = []
let missed = 0
for (const [key, { path }] of Object.entries(routeMeta)) {
  if (key === 'notFound' || (only && only !== key)) continue
  const result = await lighthouse(server.url(path), { port: chrome.port, output: 'html' })
  if (!result) throw new Error(`No Lighthouse result for ${path}`)
  const { categories, audits } = result.lhr
  const scores = Object.entries(BUDGET).map(([id, min]) => {
    const score = Math.round((categories[id]?.score ?? 0) * 100)
    if (score < min) missed++
    return score
  })
  for (const [id, max] of Object.entries(LIMITS))
    if ((audits[id]?.numericValue ?? Infinity) > max) missed++

  const lcp = ((audits['largest-contentful-paint']?.numericValue ?? 0) / 1000).toFixed(1)
  const cls = (audits['cumulative-layout-shift']?.numericValue ?? 0).toFixed(3)
  const tbt = Math.round(audits['total-blocking-time']?.numericValue ?? 0)
  rows.push(`| \`${path}\` | ${scores.join(' | ')} | ${lcp} s | ${cls} | ${tbt} ms |`)
  console.log(rows.at(-1))

  for (const [id, audit] of Object.entries(audits))
    if (audit.score !== null && audit.score < 0.9 && audit.scoreDisplayMode === 'binary')
      console.log(`    ${id}: ${audit.title}`)
  if (key === 'home') writeFileSync('qa/lighthouse/home.html', String(result.report))
}

if (!only) {
  writeFileSync(
    'qa/lighthouse/summary.md',
    `# Lighthouse, mobile\n
Run on the built site with \`npm run lighthouse\`. The full home page report is in \`home.html\`.\n
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows.join('\n')}
`,
  )
}
chrome.kill()
await server.close()
console.log(missed ? `${missed} value(s) over budget` : 'Every page is inside the budget')
process.exit(missed ? 1 : 0)

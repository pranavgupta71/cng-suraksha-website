/**
 * Checks the built site, not the source: words, links, headings, images, keyboard use
 * and what people see without JavaScript. Run `npm run build` first.
 *
 *   npm run check:site
 *   npm run check:site -- --offline    skips asking other websites if their links work
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { type BrowserContext, chromium } from 'playwright'
import { routeMeta } from '../src/content/seo'
import { BASE_PATH, CONTACT_EMAIL, PLAY_STORE_URL, sources, WEB_APP_URL } from '../src/content/site'
import { serve } from './serve'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const problems: string[] = []
const notes: string[] = []
const fail = (where: string, what: string) => problems.push(`${where}: ${what}`)

// ------------------------------------------------------------- the built text

/** Whole words only: "defined" and "block" are fine. */
const BANNED =
  /\b(blasts?|explo(?:de[sd]?|sions?|sives?)|accidents?|incidents?|deaths?|dead|died|kill(?:s|ed)?|fatal|injur(?:y|ies|ed)|bursts?|fires?|crash(?:es)?|danger(?:s|ous)?|tragedy|lock(?:s|ed|ing)?|cut[- ]?offs?|shut[- ]?offs?|fines?|penalt(?:y|ies)|fraud|illegal|politic\w*|minister|guaranteed?|lorem|todo|tbd)\b/gi
/** Official names that contain a banned word. */
const ALLOWED = [/Petroleum and Explosives Safety Organi[sz]ation/g]
/** Plates of vehicles that did not pass must stay partly hidden. */
const FULL_PLATE = /\b(HR87F|HR63D|KA03AK|UP16CT)\s?\d{2,4}\b/g

const pages = readdirSync(dist, { recursive: true, encoding: 'utf8' }).filter((f) =>
  f.endsWith('.html'),
)
const seen = { title: new Map<string, string>(), description: new Map<string, string>() }

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

function scan(where: string, text: string) {
  const clean = ALLOWED.reduce((t, name) => t.replace(name, ''), text)
  for (const [word] of clean.matchAll(BANNED)) fail(where, `uses the word "${word}"`)
  for (const [plate] of text.matchAll(FULL_PLATE)) fail(where, `shows the full plate ${plate}`)
  for (const [mail] of text.matchAll(/[\w.+-]+@[\w-]+\.[\w.]*\w/g))
    if (mail !== CONTACT_EMAIL) fail(where, `shows the address ${mail}`)
}

for (const file of pages) {
  const html = readFileSync(path.join(dist, file), 'utf8')
  // Alt text, labels and meta tags count as text too. Scripts and SVG paths don't.
  const attributes = [...html.matchAll(/\s(?:alt|aria-label|content|title)="([^"]*)"/g)]
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
  scan(file, decode([body, ...attributes.map((m) => m[1])].join(' \n ')))

  const h1 = html.match(/<h1\b/g)?.length ?? 0
  if (h1 !== 1) fail(file, `has ${h1} h1 headings`)
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(img)) fail(file, `image without alt text: ${img.slice(0, 120)}`)
    if (!/\swidth="/.test(img)) fail(file, `image without a size: ${img.slice(0, 120)}`)
  }
  const title = html.match(/<title>([^<]*)/)?.[1] ?? ''
  const description = html.match(/name="description" content="([^"]*)"/)?.[1] ?? ''
  for (const [kind, value] of Object.entries({ title, description })) {
    const others = seen[kind as keyof typeof seen]
    if (!value) fail(file, `has no ${kind}`)
    else if (others.has(value)) fail(file, `has the same ${kind} as ${others.get(value)}`)
    others.set(value, file)
  }

  // Every address on our own site must be a real file.
  for (const [, url = ''] of html.matchAll(/\s(?:href|src|srcset|poster)="([^"]+)"/g)) {
    for (const part of url.split(',').map((u) => u.trim().split(' ')[0] ?? '')) {
      if (!part.startsWith('/')) continue
      const [clean = ''] = part.split(/[?#]/)
      const target = path.join(dist, clean.slice(BASE_PATH.length))
      const isPage = existsSync(target) && statSync(target).isDirectory()
      if (
        !clean.startsWith(`${BASE_PATH}/`) ||
        !existsSync(isPage ? `${target}/index.html` : target)
      )
        fail(file, `links to ${part}, which does not exist`)
      if (isPage && !clean.endsWith('/')) fail(file, `${part} needs a / at the end`)
      const id = part.split('#')[1]
      if (id && isPage && !readFileSync(`${target}/index.html`, 'utf8').includes(`id="${id}"`))
        fail(file, `links to #${id}, which is not on that page`)
    }
  }
}

// Text that only the scripts contain, such as the other answers in the rules picker.
for (const file of readdirSync(path.join(dist, 'assets')).filter((f) => f.endsWith('.js'))) {
  if (/^(react|vendor)/.test(file)) continue
  const strings = readFileSync(path.join(dist, 'assets', file), 'utf8').matchAll(
    /(["'`])((?:(?!\1)[^\\\n]|\\.)*)\1/g,
  )
  // Sentences only, so code words such as "incident" in a library are skipped.
  for (const [, , text = ''] of strings)
    if (/^[A-Z][^{}<>=]* [^{}<>=]*[.?!]$/.test(text)) scan(`assets/${file}`, text)
}

// ---------------------------------------------------------------- the browser

const server = await serve()
const browser = await chromium.launch()
const home = server.url('/')
const ready = async (context: BrowserContext, url: string) => {
  await context.addInitScript('globalThis.__name = (fn) => fn')
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'load' })
  return page
}

// Click every link to another website and see what really opens.
const external = new Set<string>()
for (const route of Object.values(routeMeta)) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await context.route(
    (url) => url.origin !== server.origin,
    (r) => r.fulfill({ contentType: 'text/html', body: '<title>stub</title>' }),
  )
  const page = await ready(context, server.url(route.path))
  const links = page.locator('a[href^="http"]')
  for (let i = 0; i < (await links.count()); i++) {
    const link = links.nth(i)
    const href = (await link.getAttribute('href')) ?? ''
    if (href.startsWith(server.origin)) continue
    external.add(href)
    const [popup] = await Promise.all([
      page.waitForEvent('popup', { timeout: 5000 }).catch(() => null),
      link.evaluate((el: HTMLElement) => el.click()),
    ])
    if (!popup) {
      fail(route.path, `${href} does not open a new tab`)
      continue
    }
    await popup.waitForURL((url) => url.href !== 'about:blank').catch(() => undefined)
    if (popup.url() !== new URL(href).href) fail(route.path, `${href} opened ${popup.url()}`)
    if (await popup.evaluate(() => window.opener !== null))
      fail(route.path, `${href} keeps an opener`)
    if (!(await link.getAttribute('rel'))?.includes('noopener'))
      fail(route.path, `${href} has no rel`)
    await popup.close()
  }
  const mail = await page
    .locator('a[href^="mailto:"]')
    .evaluateAll((all) => all.map((a) => a.getAttribute('href')))
  for (const m of mail)
    if (m?.split('?')[0] !== `mailto:${CONTACT_EMAIL}`) fail(route.path, `mails ${m}`)
  await context.close()
}
for (const url of [PLAY_STORE_URL, WEB_APP_URL, ...sources.map((s) => s.url)])
  if (!external.has(url) && !external.has(new URL(url).href))
    fail('links', `${url} is never linked`)

// Without JavaScript, every page must still show all of its text.
for (const route of Object.values(routeMeta)) {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await page.goto(server.url(route.path))
  // The logo and the rule card fade in once, with plain CSS.
  await page.waitForTimeout(2000)
  const hidden = await page.locator('main :is(h1, h2, h3, p, li, a)').evaluateAll((all) =>
    all
      .filter((el) => {
        if (el.closest('.sr-only, details:not([open]), [aria-hidden]')) return false
        for (let n: Element | null = el; n; n = n.parentElement)
          if (Number(getComputedStyle(n).opacity) < 0.99) return true
        return false
      })
      .map((el) => el.textContent?.slice(0, 60)),
  )
  if (hidden.length) fail(route.path, `hidden without JavaScript: ${hidden.join(' | ')}`)
  await context.close()
}

// Tab through the whole home page. Each stop must be on screen, visible and outlined.
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ready(context, home)
  await page.waitForFunction(() => '__started' in window)
  let stops = 0
  for (; stops < 120; stops++) {
    await page.keyboard.press('Tab')
    // Focus can move the page or fade a button in, so let that finish.
    await page.waitForTimeout(700)
    const stop = await page.evaluate(() => {
      const el = document.activeElement
      if (!el || el === document.body) return null
      const box = el.getBoundingClientRect()
      const style = getComputedStyle(el)
      // Radio buttons are drawn by their label.
      const shown = el.matches('input') ? (el.closest('label') ?? el) : el
      let opacity = 1
      for (let n: Element | null = shown; n; n = n.parentElement)
        opacity *= Number(getComputedStyle(n).opacity)
      const ring = getComputedStyle(shown)
      return {
        name: el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 50) ?? '',
        tag: el.tagName,
        onScreen: box.bottom > 0 && box.top < innerHeight,
        opacity,
        outlined:
          style.outlineStyle !== 'none' ||
          ring.outlineStyle !== 'none' ||
          ring.boxShadow !== 'none',
      }
    })
    if (!stop) break
    const label = `${stop.tag} "${stop.name}"`
    if (!stop.onScreen) fail('keyboard', `${label} is off screen when focused`)
    if (stop.opacity < 0.5)
      fail('keyboard', `${label} is see-through when focused (${stop.opacity})`)
    if (!stop.outlined) fail('keyboard', `${label} has no focus outline`)
  }
  notes.push(`${stops} keyboard stops on the home page`)
  await context.close()
}

// The phone menu: opens, keeps focus inside the bar, closes with Escape.
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  })
  const page = await ready(context, home)
  await page.waitForFunction(() => '__started' in window)
  const toggle = page.locator('.nav-toggle')
  const open = () => page.locator('.nav').getAttribute('data-open')
  await toggle.click()
  if ((await open()) === null) fail('menu', 'does not open')
  if ((await toggle.getAttribute('aria-expanded')) !== 'true')
    fail('menu', 'aria-expanded is wrong')
  await page.keyboard.press('Escape')
  if ((await open()) !== null) fail('menu', 'Escape does not close it')
  await toggle.click()
  await page.locator('.nav-links a').first().click()
  await page.waitForTimeout(400)
  if ((await open()) !== null) fail('menu', 'stays open after choosing a page')
  if (page.url() === home) fail('menu', 'the first link does not go anywhere')
  await context.close()
}

await browser.close()
await server.close()

// ----------------------------------------------------------- other websites

if (!process.argv.includes('--offline')) {
  for (const url of external) {
    const answer = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)' },
      signal: AbortSignal.timeout(25_000),
    }).then(
      (r) => r.status,
      (e: Error) => e.name,
    )
    // Some government sites refuse automated visits, so this is a note to look by hand.
    notes.push(`${answer} ${url}`)
    if (answer === 404 || answer === 410) fail('links', `${url} answers ${answer}`)
  }
}

console.log(notes.map((n) => `  ${n}`).join('\n'))
if (problems.length) {
  console.error(
    `\n${problems.length} problem(s):\n${[...new Set(problems)].map((p) => `  ! ${p}`).join('\n')}`,
  )
  process.exit(1)
}
console.log(`\nAll good. ${pages.length} pages, ${external.size} outside links.`)

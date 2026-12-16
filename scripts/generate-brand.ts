/**
 * Renders the share image and the icons from the real logo.
 * Run with `npm run brand` after the logo, the headline or the colours change.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { hero } from '../src/content/site'

const file = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url))
const out = (name: string) => new URL(`../public/${name}`, import.meta.url)
const dataUrl = (path: string, type: string) =>
  `data:${type};base64,${file(path).toString('base64')}`

const inter = dataUrl(
  'node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2',
  'font/woff2',
)
const logo = dataUrl('public/assets/brand/suraksha-plus.png', 'image/png')
const screen = dataUrl('public/assets/app/compliant-badge-554.webp', 'image/webp')

const html = `<!doctype html><style>
  @font-face { font-family: Inter; src: url(${inter}); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; color: #fff;
    background: #006c42; font-family: Inter; }
  .text { position: absolute; left: 72px; top: 72px; bottom: 68px; display: flex;
    flex-direction: column; width: 720px; }
  .logo { align-self: flex-start; padding: 14px 22px; border-radius: 20px; background: #fff; }
  .logo img { display: block; width: 250px; }
  h1 { margin-top: auto; font-size: 82px; font-weight: 700; line-height: 1.03;
    letter-spacing: -0.045em; text-wrap: balance; }
  p { margin-top: 26px; font-size: 29px; line-height: 1.35; color: #d8ebdf; }
  .phone { position: absolute; left: 812px; top: 66px; width: 316px; padding: 9px;
    border-radius: 48px; background: #0a0f0c; box-shadow: 0 40px 80px rgb(0 0 0 / .35); }
  .phone img { display: block; width: 100%; border-radius: 40px; }
</style>
<div class="text">
  <div class="logo"><img src="${logo}"></div>
  <h1>${hero.headline.map((line) => `<div>${line}</div>`).join('')}</h1>
  <p>CNG cylinder certificates, checked in seconds.</p>
</div>
<div class="phone"><img src="${screen}"></div>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
const og = await page.screenshot({ type: 'png' })
await browser.close()
await sharp(og).png({ palette: true, quality: 92, effort: 10 }).toFile(out('og.png').pathname)

/** The emblem centred on white. `share` is its width as a part of the icon. */
async function icon(size: number, share: number) {
  const emblem = await sharp(file('public/assets/brand/emblem.png'))
    .trim()
    .resize({ width: Math.round(size * share) })
    .toBuffer()
  return sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: emblem }])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

writeFileSync(out('icon-192.png'), await icon(192, 0.82))
writeFileSync(out('icon-512.png'), await icon(512, 0.82))
writeFileSync(out('apple-touch-icon.png'), await icon(180, 0.82))

/** A small tab icon has no room to spare, so the emblem fills it on a clear background. */
const sizes = [16, 32, 48]
const pngs = await Promise.all(
  sizes.map((size) =>
    sharp(file('public/assets/brand/emblem.png'))
      .trim()
      .resize({ width: size, height: size, fit: 'contain', background: '#ffffff00' })
      .png()
      .toBuffer(),
  ),
)
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
pngs.forEach((png, i) => {
  const at = 6 + 16 * i
  const size = sizes[i] ?? 0
  header.writeUInt8(size, at)
  header.writeUInt8(size, at + 1)
  header.writeUInt16LE(1, at + 4)
  header.writeUInt16LE(32, at + 6)
  header.writeUInt32LE(png.length, at + 8)
  header.writeUInt32LE(offset, at + 12)
  offset += png.length
})
writeFileSync(out('favicon.ico'), Buffer.concat([header, ...pngs]))
console.log('Wrote og.png, favicon.ico, apple-touch-icon.png, icon-192.png and icon-512.png')

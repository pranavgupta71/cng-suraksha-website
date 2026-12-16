// Writes the QR code for the Play Store link. Runs before every build.
import { readFile, writeFile } from 'node:fs/promises'
import QRCode from 'qrcode'

const site = await readFile(new URL('../src/content/site.ts', import.meta.url), 'utf8')
const url = /PLAY_STORE_URL\s*=\s*'([^']+)'/.exec(site)?.[1]
if (!url) throw new Error('PLAY_STORE_URL not found in src/content/site.ts')

const svg = await QRCode.toString(url, {
  type: 'svg',
  margin: 2,
  errorCorrectionLevel: 'M',
  color: { dark: '#0e4d2a', light: '#ffffff' },
})
await writeFile(new URL('../public/assets/qr-play-store.svg', import.meta.url), svg)
console.log(`QR code written for ${url}`)

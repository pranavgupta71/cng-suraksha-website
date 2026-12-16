// Turns the built app into one real HTML file per route, plus 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = path.resolve(
  import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname),
  '..',
)
const dist = path.join(root, 'dist')
const ssr = path.join(root, '.ssr')

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssr, copyPublicDir: false, manifest: false },
})
const { render, head, routes } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))

const pageFile = {
  home: 'Home',
  how: 'HowItWorks',
  hydrotest: 'Hydrotest',
  stations: 'ForStations',
  about: 'About',
  sources: 'Sources',
  privacy: 'Privacy',
  notFound: 'NotFound',
}
const base = /(?:src|href)="([^"]*\/)assets\/index-/.exec(template)?.[1]
if (!base) throw new Error('Could not find the base path in dist/index.html')

/** Every chunk a page needs, so the browser fetches them together. */
function chunksFor(key) {
  const entry = `src/pages/${pageFile[key]}.tsx`
  const seen = new Set()
  const visit = (id) => {
    const chunk = manifest[id]
    if (!chunk) throw new Error(`${id} is missing from the Vite manifest`)
    if (chunk.isEntry || seen.has(chunk.file)) return
    seen.add(chunk.file)
    chunk.imports?.forEach(visit)
  }
  visit(entry)
  return [...seen]
}

const inter = Object.values(manifest)
  .flatMap((c) => c.assets ?? [])
  .find((f) => /inter-latin/.test(f))

for (const route of routes) {
  const html = await render(route.path)
  const links = [
    inter &&
      `<link rel="preload" href="${base}${inter}" as="font" type="font/woff2" crossorigin />`,
    ...chunksFor(route.key).map(
      (f) => `<link rel="modulepreload" crossorigin href="${base}${f}" />`,
    ),
  ]
  const page = template
    .replace('<!--head-->', () => [head(route.key), ...links.filter(Boolean)].join('\n    '))
    .replace('<!--app-->', () => html)
  const file =
    route.key === 'notFound'
      ? path.join(dist, '404.html')
      : path.join(dist, route.path, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, page)
  console.log(`${path.relative(root, file).padEnd(32)} ${(page.length / 1024).toFixed(1)} KB`)
}

const origin = /rel="canonical" href="([^"]+)\/"/.exec(head('home'))[1]
const urls = routes
  .filter((r) => r.key !== 'notFound')
  .map((r) => `  <url><loc>${origin}${r.path}</loc></url>`)
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
)

await rm(path.join(dist, '.vite'), { recursive: true })
await rm(ssr, { recursive: true })

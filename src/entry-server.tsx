import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { App } from './App'
import { canonical, type RouteKey, routeMeta, structuredData } from './content/seo'
import { BASE_PATH, SITE_URL } from './content/site'
import { notFound, pageFor, pages } from './routes'

export const routes = Object.entries(routeMeta).map(([key, meta]) => ({ key, ...meta }))

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Everything in <head> that differs between pages. */
export function head(key: RouteKey): string {
  const { title, description, path } = routeMeta[key]
  const url = canonical(path)
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
  ]
  if (key === 'notFound') {
    tags.push('<meta name="robots" content="noindex" />')
    return tags.join('\n    ')
  }
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="CNG Suraksha" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="CNG Suraksha. Every cylinder. Checked before it’s filled." />',
    '<meta name="twitter:card" content="summary_large_image" />',
  )
  if (key === 'home') {
    const frame = (set: string) => `${BASE_PATH}/assets/hero-seq/${set}/0001.webp`
    tags.push(
      `<link rel="preload" as="image" href="${frame('desktop')}" media="(min-width: 768px)" fetchpriority="high" />`,
      `<link rel="preload" as="image" href="${frame('mobile')}" media="(max-width: 767.98px)" fetchpriority="high" />`,
      `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}

export async function render(path: string): Promise<string> {
  await Promise.all([...pages, notFound].map((p) => p.preload()))
  if (pageFor(path) === notFound && path !== routeMeta.notFound.path) {
    throw new Error(`No page for ${path}`)
  }
  return renderToString(
    <StrictMode>
      <StaticRouter
        basename={`${BASE_PATH}/`}
        location={`${BASE_PATH}${path}`}
        future={{ v7_relativeSplatPath: true }}
      >
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}

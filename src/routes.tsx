import type { ComponentType } from 'react'
import { type RouteKey, routeMeta } from './content/seo'

type Loader = () => Promise<{ default: ComponentType }>

export interface Page {
  key: RouteKey
  Component: ComponentType
  preload: () => Promise<unknown>
}

/**
 * Like React.lazy, but a page that has been preloaded renders straight away. The
 * build preloads every page before renderToString, and the browser preloads the
 * current one before hydrating, so both produce the same HTML.
 */
function page(key: RouteKey, load: Loader): Page {
  let Loaded: ComponentType | undefined
  let pending: Promise<unknown> | undefined
  const preload = () =>
    (pending ??= load().then((module) => {
      Loaded = module.default
    }))
  function Component() {
    if (!Loaded) throw preload()
    return <Loaded />
  }
  return { key, Component, preload }
}

export const pages: Page[] = [
  page('home', () => import('./pages/Home')),
  page('how', () => import('./pages/HowItWorks')),
  page('hydrotest', () => import('./pages/Hydrotest')),
  page('stations', () => import('./pages/ForStations')),
  page('about', () => import('./pages/About')),
  page('sources', () => import('./pages/Sources')),
  page('privacy', () => import('./pages/Privacy')),
]
export const notFound = page('notFound', () => import('./pages/NotFound'))

const trim = (path: string) => path.replace(/\/+$/, '') || '/'

/** The page for a path with the base already removed. */
export const pageFor = (path: string): Page =>
  pages.find((p) => trim(routeMeta[p.key].path) === trim(path)) ?? notFound

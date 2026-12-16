import { Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { canonical, routeMeta } from './content/seo'
import { notFound, pageFor, pages } from './routes'

/** Keeps the title, scroll position and focus right when moving between pages. */
function RouteEffects() {
  const { pathname, hash } = useLocation()
  const type = useNavigationType()
  const first = useRef(true)

  useEffect(() => {
    const meta = routeMeta[pageFor(pathname).key]
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical(meta.path))
  }, [pathname])

  useEffect(() => {
    const isFirst = first.current
    first.current = false
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      return
    }
    if (isFirst || type === 'POP') return
    window.scrollTo(0, 0)
    document.querySelector('h1')?.focus({ preventScroll: true })
  }, [pathname, hash, type])

  return null
}

export function App() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Suspense>
          <Routes>
            {pages.map(({ key, Component }) => (
              <Route key={key} path={routeMeta[key].path} element={<Component />} />
            ))}
            <Route path="*" element={<notFound.Component />} />
          </Routes>
          <RouteEffects />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

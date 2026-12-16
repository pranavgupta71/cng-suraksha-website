import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { asset } from '../asset'
import { addTickerTask } from '../motion/ticker'

const links = [
  { to: '/how-it-works/', label: 'How it works' },
  { to: '/hydrotest/', label: 'Hydro test' },
  { to: '/for-stations/', label: 'For stations' },
  { to: '/about/', label: 'Our story' },
]

/** Hides on the way down, returns on the way up, and matches the band behind it. */
export function Nav() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const nav = ref.current
    if (!nav) return
    const bands = [...document.querySelectorAll('[data-nav-dark]')]
    let lastY = window.scrollY
    let hidden = false
    let dark = false
    return addTickerTask({
      read() {
        const y = window.scrollY
        if (Math.abs(y - lastY) > 6) {
          hidden = y > lastY && y > 120
          lastY = y
        }
        if (y < 10) hidden = false
        dark = bands.some((band) => {
          const { top, bottom } = band.getBoundingClientRect()
          return top <= 26 && bottom > 26
        })
      },
      write() {
        nav.toggleAttribute('data-hidden', hidden)
        nav.toggleAttribute('data-dark', dark)
      },
    })
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      ref.current?.querySelector('button')?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      ref={ref}
      className="nav"
      data-open={open || undefined}
      // Matches the first band of the page before the script runs.
      data-dark={pathname === '/' ? '' : undefined}
    >
      <nav aria-label="Main" className="wrap flex h-(--nav-h) items-center gap-8">
        <Link to="/" className="nav-brand">
          <img src={asset('brand/emblem.png')} width={193} height={97} alt="" />
          CNG Suraksha
        </Link>
        <ul className="nav-links" id="nav-links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
        <Link to="/#download" className="nav-cta">
          Get the app
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  )
}

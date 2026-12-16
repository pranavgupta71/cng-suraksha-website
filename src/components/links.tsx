import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../asset'
import { PLAY_STORE_URL, type SourceId, sourceNumber } from '../content/site'
import { Chevron } from './Icon'

const NEW_TAB = { target: '_blank', rel: 'noopener' } as const

/** A text link with a ›. Pass `to` for a page here, or `href` for another site. */
export function More({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  const inner = (
    <>
      <span>{children}</span>
      {/* The word joiner keeps the › on the same line as the last word. */}
      {'\u2060'}
      <Chevron />
    </>
  )
  if (to) {
    return (
      <Link to={to} className="more">
        {inner}
      </Link>
    )
  }
  return (
    <a href={href} className="more" {...NEW_TAB}>
      {inner}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-link" {...NEW_TAB}>
      {children}
    </a>
  )
}

export function PlayBadge() {
  return (
    <a href={PLAY_STORE_URL} className="play" {...NEW_TAB}>
      <img
        src={asset('brand/google-play-badge.png')}
        width={646}
        height={250}
        alt="Get it on Google Play"
      />
    </a>
  )
}

/** Footnote number, linked to its entry on the sources page. */
export function Cite({ id }: { id: SourceId }) {
  const n = sourceNumber(id)
  return (
    <span className="cite">
      <Link to={`/sources/#${id}`} aria-label={`Source ${n}`}>
        {n}
      </Link>
    </span>
  )
}

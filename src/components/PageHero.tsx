import type { ReactNode } from 'react'
import { Lines } from './Lines'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  /** Sits beside the title on wide screens. */
  media?: ReactNode
}

/** Top of every sub-page. Nothing here waits for a reveal, so it paints at once. */
export function PageHero({ eyebrow, title, children, media }: PageHeroProps) {
  return (
    <header className="tone-paper pt-[calc(var(--nav-h)+clamp(56px,10vh,120px))] pb-16">
      <div className={`wrap ${media ? 'grid items-center gap-14 lg:grid-cols-[1.35fr_1fr]' : ''}`}>
        <div className="max-w-[900px]">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 tabIndex={-1} className="text-display-l">
            {typeof title === 'string' ? <Lines text={title} /> : title}
          </h1>
          {children && <div className="mt-6 max-w-[640px] text-body-l text-fg-2">{children}</div>}
        </div>
        {media}
      </div>
    </header>
  )
}

import type { ReactNode } from 'react'
import { Reveal } from '../motion/Reveal'
import { Lines } from './Lines'

export type Tone = 'paper' | 'paper2' | 'night' | 'forest'

interface SectionProps {
  tone?: Tone
  id?: string
  labelledBy?: string
  className?: string
  children: ReactNode
}

export const isDark = (tone: Tone) => tone === 'night' || tone === 'forest'

/** A full-width band. The nav turns dark while a dark band is behind it. */
export function Section({
  tone = 'paper',
  id,
  labelledBy,
  className = '',
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-nav-dark={isDark(tone) ? '' : undefined}
      className={`tone-${tone} py-(--section-y) ${className}`}
    >
      {children}
    </section>
  )
}

interface HeadingProps {
  id?: string
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  center?: boolean
}

/** Eyebrow, headline and lead, revealed as one cascade. */
export function Heading({ id, eyebrow, title, children, center }: HeadingProps) {
  const align = center ? 'mx-auto text-center' : ''
  return (
    <div className={`max-w-[920px] ${align}`}>
      {eyebrow && (
        <Reveal as="p" className="eyebrow mb-4">
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" index={1}>
        <span id={id} className="block text-display-l">
          {typeof title === 'string' ? <Lines text={title} /> : title}
        </span>
      </Reveal>
      {children && (
        <Reveal index={2} className={`mt-6 max-w-[640px] text-body-l text-fg-2 ${align}`}>
          {children}
        </Reveal>
      )}
    </div>
  )
}

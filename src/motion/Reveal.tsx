import type { CSSProperties, ElementType, ReactNode } from 'react'
import { Children, isValidElement } from 'react'
import { useReveal } from './useReveal'

interface RevealProps {
  as?: ElementType
  /** Media also scales up slightly from 0.98. */
  media?: boolean
  /** Place in a stagger group, 0 to 3. */
  index?: number
  className?: string
  children: ReactNode
}

export function Reveal({ as: Tag = 'div', media, index = 0, className, children }: RevealProps) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag
      ref={ref}
      data-reveal={media ? 'media' : ''}
      className={className}
      style={{ '--i': index } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

interface StaggerProps {
  /** Tag for each wrapped child, such as "li". */
  item?: ElementType
  itemClassName?: string
  media?: boolean
  children: ReactNode
}

/** Steps in one cascade. Longer lists start again, so nothing waits too long. */
const GROUP = 4

/** Reveals its children one after another, 80 ms apart. */
export function Stagger({ item = 'div', itemClassName, media, children }: StaggerProps) {
  return (
    <>
      {Children.toArray(children).map((child, i) => (
        <Reveal
          key={isValidElement(child) ? child.key : i}
          as={item}
          index={i % GROUP}
          media={media}
          className={itemClassName}
        >
          {child}
        </Reveal>
      ))}
    </>
  )
}

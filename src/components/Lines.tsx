import { Fragment } from 'react'

/** Breaks a headline between sentences first, and inside one only if it must. */
export function Lines({ text }: { text: string }) {
  return text.split(/(?<=[.?]) /).map((sentence) => (
    <Fragment key={sentence}>
      <span className="inline-block">{sentence}</span>{' '}
    </Fragment>
  ))
}

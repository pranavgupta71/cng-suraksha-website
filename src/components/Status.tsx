import type { Status } from '../content/site'
import { StatusIcon } from './Icon'

const words: Record<Status, string> = {
  ok: 'COMPLIANT',
  stop: 'NON-COMPLIANT',
  wait: 'PROCESSING',
}

/** Status is always an icon plus a word, never colour alone. */
export function StatusBadge({ status, hidden }: { status: Status; hidden?: boolean }) {
  return (
    <span className={`badge badge-${status}`} aria-hidden={hidden}>
      <StatusIcon name={status} />
      {words[status]}
    </span>
  )
}

export function Plate({ number }: { number: string }) {
  const masked = number.includes('•')
  return (
    <span className="plate">
      <i aria-hidden>IND</i>
      {masked ? (
        <>
          <b aria-hidden>{number}</b>
          <span className="sr-only">{number.replace(/•+/, '')}, partly hidden</span>
        </>
      ) : (
        <b>{number}</b>
      )}
    </span>
  )
}

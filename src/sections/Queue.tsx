import { type CSSProperties, useRef } from 'react'
import { Lines } from '../components/Lines'
import { Plate, StatusBadge } from '../components/Status'
import { queue } from '../content/site'
import { useScrollProgress } from '../motion/useScrollProgress'

export function Queue() {
  const scene = useRef<HTMLElement>(null)
  useScrollProgress(scene)
  return (
    <section
      ref={scene}
      className="scene queue tone-forest"
      data-nav-dark=""
      aria-labelledby="queue"
    >
      <div className="stage">
        <div className="stage-inner wrap">
          <div>
            <p className="eyebrow mb-4">{queue.eyebrow}</p>
            <h2 id="queue" className="text-display-l">
              <Lines text={queue.headline} />
            </h2>
            <p className="mt-5 max-w-[520px] text-body-l text-fg-2">{queue.body}</p>
          </div>
          <div>
            <ul className="board" aria-label="Sample queue">
              {queue.rows.map((row) => (
                <li
                  key={row.plate}
                  className="queue-row"
                  style={{ '--done-at': row.doneAt } as CSSProperties}
                >
                  <Plate number={row.plate} />
                  <span className="queue-status">
                    <StatusBadge status="wait" hidden />
                    <StatusBadge status={row.result} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-caption text-fg-2">{queue.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

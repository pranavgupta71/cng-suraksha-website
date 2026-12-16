import { type CSSProperties, type ReactNode, useRef } from 'react'
import { Phone } from '../components/Picture'
import { Heading } from '../components/Section'
import { Plate, StatusBadge } from '../components/Status'
import { how } from '../content/site'
import { useScrollProgress } from '../motion/useScrollProgress'

const { record } = how

/** A value that replaces a grey bar once the check has reached it. */
function Slot({ at, children }: { at: number; children: ReactNode }) {
  return (
    <span className="record-slot" style={{ '--at': at } as CSSProperties}>
      <span className="record-blank" aria-hidden />
      <span className="record-value">{children}</span>
    </span>
  )
}

function Rows({ rows, at }: { rows: string[][]; at: number }) {
  return (
    <dl>
      {rows.map(([label, value], i) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className="data">
            <Slot at={at + i * 0.012}>{value}</Slot>
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** The truck's record, filling in as each step finishes. */
function VehicleRecord() {
  return (
    <div className="record">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold">{record.title}</h3>
        <Slot at={0.06}>
          <Plate number={record.plate} />
        </Slot>
      </div>
      <div className="record-part">
        <Rows rows={record.rc} at={0.25} />
      </div>
      <div className="record-part">
        <Rows rows={record.cylinder} at={0.45} />
      </div>
      <div className="record-part flex items-center justify-between">
        <span className="text-caption text-ink-2">Verdict</span>
        <Slot at={0.64}>
          <StatusBadge status="ok" />
        </Slot>
      </div>
    </div>
  )
}

function Badges({ step }: { step: string }) {
  if (step === 'verdict') {
    return (
      <p className="mt-5 flex flex-wrap gap-2">
        <StatusBadge status="ok" />
        <StatusBadge status="stop" />
        <StatusBadge status="wait" />
      </p>
    )
  }
  return null
}

export function How() {
  const scene = useRef<HTMLDivElement>(null)
  useScrollProgress(scene)
  return (
    <section id="how" className="tone-paper" aria-labelledby="how-title">
      <div className="wrap pt-(--section-y) pb-10">
        <Heading id="how-title" eyebrow={how.eyebrow} title={how.headline} center>
          {how.lead}
        </Heading>
      </div>
      <div ref={scene} className="scene how">
        <div className="stage">
          <div className="stage-inner wrap">
            <ol className="how-steps">
              {how.steps.map((step, i) => (
                <li key={step.id} className="how-step" style={{ '--i': i } as CSSProperties}>
                  <div className="how-copy">
                    <p className="eyebrow mb-3">Step {i + 1}</p>
                    <h3 className="text-headline">{step.title}</h3>
                    <p className="mt-3 text-body-l text-fg-2">{step.body}</p>
                    <Badges step={step.id} />
                  </div>
                  <div className="how-shot">
                    {step.screens.map((screen) => (
                      <Phone key={screen.image} name={screen.image} alt={screen.alt} />
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <VehicleRecord />
            <div className="how-progress" aria-hidden>
              {how.steps.map((step, i) => (
                <div key={step.id} style={{ '--i': i } as CSSProperties}>
                  <span />
                  <em>{step.short}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

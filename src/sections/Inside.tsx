import { type CSSProperties, useRef } from 'react'
import { CylinderDrawing } from '../components/CylinderDrawing'
import { Cite } from '../components/links'
import { inside } from '../content/site'
import { focusScene } from '../motion/focusScene'
import { useScrollProgress } from '../motion/useScrollProgress'

export function Inside() {
  const scene = useRef<HTMLElement>(null)
  useScrollProgress(scene)
  return (
    <section ref={scene} className="scene inside tone-paper2" aria-labelledby="inside">
      <div className="stage">
        <div className="stage-inner wrap">
          <div className="inside-art">
            <CylinderDrawing label={inside.drawingText} />
          </div>
          <div className="inside-head">
            <p className="eyebrow mb-3">{inside.eyebrow}</p>
            <h2 id="inside" className="text-headline">
              {inside.headline}
            </h2>
          </div>
          <div className="beats">
            {inside.beats.map((beat, i) => (
              <div
                key={beat.title}
                className="beat"
                style={{ '--i': i } as CSSProperties}
                onFocus={(e) => focusScene(e, scene.current, 0.2 + i * 0.28)}
              >
                <h3 className="text-title">{beat.title}</h3>
                <p className="mt-2 max-w-[46ch] text-fg-2">
                  {beat.body}
                  {beat.source && <Cite id={beat.source} />}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

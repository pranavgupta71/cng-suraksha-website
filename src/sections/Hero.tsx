import { type CSSProperties, type FocusEvent, useCallback, useRef } from 'react'
import { asset, assetInfo } from '../asset'
import { More, PlayBadge } from '../components/links'
import { Phone } from '../components/Picture'
import { hero, WEB_APP_URL } from '../content/site'
import { ImageSequenceCanvas, type SequenceHandle } from '../motion/ImageSequenceCanvas'
import { focusScene } from '../motion/focusScene'
import { mapRange } from '../motion/progress'
import { useScrollProgress } from '../motion/useScrollProgress'

const sequence = (kind: 'desktop' | 'mobile') => {
  const { w, h, count = 0 } = assetInfo(`hero-seq/${kind}`)
  return { base: asset(`hero-seq/${kind}/`), w, h, count }
}
const desktop = sequence('desktop')
const mobile = sequence('mobile')

/** From here on, the buttons are visible enough to press. */
const READY = 0.78

const step = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  const scene = useRef<HTMLElement>(null)
  const frames = useRef<SequenceHandle>(null)

  const onProgress = useCallback((p: number) => {
    frames.current?.setProgress(mapRange(p, 0.03, 0.72))
    scene.current?.firstElementChild?.toggleAttribute('data-ready', p > READY)
  }, [])
  useScrollProgress(scene, onProgress)

  /** Tabbing to a button that has not appeared yet moves the scene to it. */
  const onFocus = (e: FocusEvent) => {
    if (scene.current?.firstElementChild?.hasAttribute('data-ready')) return
    focusScene(e, scene.current, 0.92)
  }

  return (
    <section
      ref={scene}
      className="scene hero tone-night"
      data-nav-dark=""
      aria-labelledby="hero-title"
    >
      <div className="stage">
        <div className="stage-inner">
          <div className="hero-text">
            <div className="hero-head">
              <div className="hero-brand">
                <span className="logo-chip">
                  <img
                    src={asset('brand/suraksha-plus.webp')}
                    width={429}
                    height={97}
                    alt="Suraksha Plus. Safety is our first priority."
                  />
                </span>
                <p className="eyebrow">{hero.eyebrow}</p>
              </div>
              <h1 id="hero-title" tabIndex={-1} className="text-display-xl">
                {hero.headline.map((line) => (
                  <span key={line} className="block">
                    {line}{' '}
                  </span>
                ))}
              </h1>
            </div>
            <div className="hero-action" onFocus={onFocus}>
              <p className="hero-sub text-headline" style={step(0)}>
                {hero.subtext}
              </p>
              <div className="hero-buttons" style={step(1)}>
                <PlayBadge />
                <More href={WEB_APP_URL}>Open web app</More>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-window">
              <ImageSequenceCanvas
                ref={frames}
                desktop={desktop}
                mobile={mobile}
                alt={hero.sceneText}
                glow
              />
              <div className="hero-shade" />
              <div className="hero-dim" />
            </div>
            <div className="hero-phone">
              <Phone
                name="app/dashboard-queue"
                alt="The CNG Suraksha queue. Two vehicles are marked Compliant, one is marked Non-compliant and one is still processing."
              />
            </div>
          </div>
          <p className="hero-hint text-caption" aria-hidden>
            Scroll
          </p>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import { easeOutApple } from './progress'
import { useReducedMotion } from './useMedia'
import { onReveal } from './useReveal'

const DURATION = 1200

interface CountUpProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
}

export function formatNumber(value: number, decimals = 0) {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/**
 * Counts up once when revealed. The final value is in the HTML, so it is right
 * without JavaScript. Decorative: pair it with visually hidden text.
 */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const final = `${prefix}${formatNumber(value, decimals)}${suffix}`

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const show = (v: number) => {
      el.textContent = `${prefix}${formatNumber(v, decimals)}${suffix}`
    }
    let frame = 0
    show(0)
    const stop = onReveal(el, () => {
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION)
        show(value * easeOutApple(t))
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    return () => {
      stop()
      cancelAnimationFrame(frame)
      show(value)
    }
  }, [value, decimals, prefix, suffix, reduced])

  return (
    <span ref={ref} className="tabular-nums">
      {final}
    </span>
  )
}

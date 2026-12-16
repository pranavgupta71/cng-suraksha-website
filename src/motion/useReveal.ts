import { useCallback, useRef } from 'react'

type Listener = () => void
const listeners = new WeakMap<Element, Listener>()
let observer: IntersectionObserver | undefined

/** One shared observer. Each element is revealed once, then forgotten. */
function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer?.unobserve(entry.target)
        listeners.get(entry.target)?.()
        listeners.delete(entry.target)
      }
    },
    { threshold: 0.2, rootMargin: '0px 0px -15% 0px' },
  )
  return observer
}

export function onReveal(el: Element, listener: Listener): () => void {
  listeners.set(el, listener)
  getObserver().observe(el)
  return () => {
    listeners.delete(el)
    observer?.unobserve(el)
  }
}

/**
 * Ref for an element with a `data-reveal` attribute. The "before" state is in CSS,
 * so it is set before first paint. The state is written straight to the DOM.
 */
export function useReveal<T extends Element>() {
  const stop = useRef<() => void>(undefined)
  return useCallback((el: T | null) => {
    stop.current?.()
    stop.current = undefined
    if (el && !el.hasAttribute('data-in')) {
      stop.current = onReveal(el, () => el.setAttribute('data-in', ''))
    }
  }, [])
}

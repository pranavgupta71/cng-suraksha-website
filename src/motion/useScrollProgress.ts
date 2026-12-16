import { type RefObject, useEffect, useRef } from 'react'
import { sceneProgress } from './progress'
import { addTickerTask } from './ticker'
import { useScenes } from './useMedia'

/**
 * Ties a sticky stage to the scrollbar.
 *
 * Put the ref on a tall wrapper whose first element child is the sticky stage. The
 * hook writes 0..1 to `--p` on that stage and never re-renders React. There is no
 * easing and no timer: scroll fast and it moves fast, stop and it holds its frame.
 *
 * `onProgress` is for work CSS can't do, such as drawing a canvas frame.
 */
export function useScrollProgress(
  wrapper: RefObject<HTMLElement | null>,
  onProgress?: (p: number) => void,
) {
  const enabled = useScenes()
  const callback = useRef(onProgress)
  useEffect(() => {
    callback.current = onProgress
  })

  useEffect(() => {
    const root = wrapper.current
    const stage = root?.firstElementChild
    if (!enabled || !root || !(stage instanceof HTMLElement)) return

    let next = 0
    let last = -1
    let active = false
    let wasActive = false

    const remove = addTickerTask({
      read() {
        const rect = root.getBoundingClientRect()
        next = sceneProgress(rect.top, rect.height, stage.offsetHeight)
        active = rect.top < window.innerHeight && rect.bottom > 0
      },
      write() {
        if (active !== wasActive) {
          stage.toggleAttribute('data-active', active)
          wasActive = active
        }
        if (next === last) return
        last = next
        stage.style.setProperty('--p', next.toFixed(4))
        callback.current?.(next)
      },
    })

    return () => {
      remove()
      stage.style.removeProperty('--p')
      stage.removeAttribute('data-active')
    }
  }, [enabled, wrapper])
}

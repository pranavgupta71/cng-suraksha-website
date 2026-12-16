import { useCallback, useSyncExternalStore } from 'react'

/** Subscribe to a media query. The server always answers false. */
export function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

/**
 * Scroll scenes run only when motion is welcome and the window is tall enough to
 * hold a full stage. Keep in step with the media query in styles/scenes.css.
 */
export const useScenes = () =>
  useMedia('(prefers-reduced-motion: no-preference) and (min-height: 640px)')

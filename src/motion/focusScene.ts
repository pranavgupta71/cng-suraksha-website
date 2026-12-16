import type { FocusEvent } from 'react'

/**
 * Keyboard help for scroll scenes. A link inside a scene can be invisible until its
 * moment comes, so when someone tabs to it, the page scrolls to that moment.
 */
export function focusScene(e: FocusEvent, root: HTMLElement | null, progress: number) {
  const stage = root?.firstElementChild
  if (!root || !stage || !e.target.matches(':focus-visible')) return
  const travel = root.offsetHeight - stage.clientHeight
  // With no travel the scene is a plain, fully visible layout.
  if (travel < 100) return
  const top = root.getBoundingClientRect().top + window.scrollY
  window.scrollTo(0, top + travel * progress)
}

/** Pure maths behind every scroll scene. No DOM, so it is easy to test. */

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

/** Where p sits inside start..end, as 0..1. Holds at 0 before and at 1 after. */
export function mapRange(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0
  return clamp((p - start) / (end - start))
}

/**
 * How far the viewport has travelled through a tall wrapper, 0..1.
 * `top` is the wrapper's getBoundingClientRect().top.
 */
export function sceneProgress(top: number, wrapperHeight: number, stageHeight: number): number {
  const travel = wrapperHeight - stageHeight
  if (travel <= 0) return top <= 0 ? 1 : 0
  return clamp(-top / travel)
}

/** Which frame of an n-frame sequence to show at progress p. */
export function frameIndex(p: number, frames: number): number {
  if (frames <= 0) return 0
  return Math.round(clamp(p) * (frames - 1))
}

/** object-fit: cover, as a drawImage destination rectangle. */
export function coverRect(srcW: number, srcH: number, boxW: number, boxH: number) {
  const scale = Math.max(boxW / srcW, boxH / srcH)
  const width = srcW * scale
  const height = srcH * scale
  return { x: (boxW - width) / 2, y: (boxH - height) / 2, width, height }
}

/** The curve behind --ease-out-apple: cubic-bezier(0.25, 1, 0.5, 1). */
export const easeOutApple = (t: number) => 1 - (1 - clamp(t)) ** 4

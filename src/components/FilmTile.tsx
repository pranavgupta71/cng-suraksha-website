import { useEffect, useRef } from 'react'
import { asset } from '../asset'
import { useReducedMotion } from '../motion/useMedia'

/** Short silent film. Plays while on screen, unless the visitor asked for less motion. */
export function FilmTile() {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    let pausedByUser = false
    let visible = false
    const onPause = () => {
      if (visible) pausedByUser = true
    }
    video.addEventListener('pause', onPause)
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false
        if (!visible) video.pause()
        else if (!pausedByUser) void video.play().catch(() => undefined)
      },
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.removeEventListener('pause', onPause)
    }
  }, [reduced])

  return (
    <video
      ref={ref}
      className="mx-auto aspect-[368/656] w-full max-w-[340px] rounded-card bg-black object-cover"
      src={asset('video/promo-loop.mp4')}
      poster={asset('video/poster.webp')}
      width={368}
      height={656}
      controls
      muted
      loop
      playsInline
      preload="none"
      aria-label="Short silent film: a CNG station from above, an attendant scanning a number plate, a green Compliant result, and a family driving off."
    />
  )
}

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { coverRect, frameIndex } from './progress'
import { useScenes } from './useMedia'

export interface SequenceHandle {
  setProgress: (p: number) => void
}

interface Sequence {
  /** Folder URL, ending in a slash. Files are 0001.webp, 0002.webp and so on. */
  base: string
  w: number
  h: number
  count: number
}

interface Props {
  desktop: Sequence
  mobile: Sequence
  alt: string
  /** Also draws the current frame, tiny, for a soft glow behind the picture. */
  glow?: boolean
}

const BATCH = 8
const url = (seq: Sequence, i: number) => `${seq.base}${String(i + 1).padStart(4, '0')}.webp`

const afterLoad = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve()
    else window.addEventListener('load', () => resolve(), { once: true })
  })

function pickSequence(desktop: Sequence, mobile: Sequence) {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean }
    deviceMemory?: number
  }
  // Decoded frames stay in memory, so small machines get the small set as well.
  const light = nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4
  return window.innerWidth < 768 || light ? mobile : desktop
}

/**
 * Scroll-scrubbed footage. Frame 1 is a plain <img>, so it paints first, counts as
 * the page's largest paint, and is all that loads when scenes are off.
 */
export const ImageSequenceCanvas = forwardRef<SequenceHandle, Props>(function ImageSequenceCanvas(
  { desktop, mobile, alt, glow },
  handle,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLCanvasElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const draw = useRef<() => void>(undefined)
  const enabled = useScenes()

  useImperativeHandle(handle, () => ({
    setProgress(p) {
      progress.current = p
      draw.current?.()
    },
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!enabled || !canvas || !ctx) return

    const seq = pickSequence(desktop, mobile)
    const frames = new Array<ImageBitmap | undefined>(seq.count)
    const abort = new AbortController()
    const glowCtx = glowRef.current?.getContext('2d')
    let loaded = 0
    let drawn = -1

    /** The wanted frame, or the closest earlier one that has arrived. */
    const nearest = (index: number) => {
      for (let i = index; i >= 0; i--) if (frames[i]) return i
      return -1
    }

    const render = () => {
      const index = nearest(frameIndex(progress.current, seq.count))
      const bar = barRef.current
      if (bar) {
        bar.style.opacity = progress.current > 0.01 && loaded < seq.count ? '1' : '0'
        bar.style.transform = `scaleX(${loaded / seq.count})`
      }
      const frame = frames[index]
      if (!frame || index === drawn) return
      drawn = index
      const box = coverRect(frame.width, frame.height, canvas.width, canvas.height)
      ctx.drawImage(frame, box.x, box.y, box.width, box.height)
      if (glowCtx) glowCtx.drawImage(frame, 0, 0, glowCtx.canvas.width, glowCtx.canvas.height)
    }
    draw.current = render

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(canvas.clientWidth * dpr)
      const height = Math.round(canvas.clientHeight * dpr)
      if (!width || !height || (width === canvas.width && height === canvas.height)) return
      canvas.width = width
      canvas.height = height
      drawn = -1
      render()
    }
    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    resize()

    const load = async (i: number) => {
      const res = await fetch(url(seq, i), { signal: abort.signal })
      const bitmap = await createImageBitmap(await res.blob())
      if (abort.signal.aborted) return bitmap.close()
      frames[i] = bitmap
      loaded++
      render()
    }

    void (async () => {
      await afterLoad()
      for (let i = 0; i < seq.count && !abort.signal.aborted; i += BATCH) {
        const batch = Array.from({ length: Math.min(BATCH, seq.count - i) }, (_, k) => load(i + k))
        // A frame that fails to load is skipped; the one before it is shown instead.
        await Promise.allSettled(batch)
      }
      if (barRef.current) barRef.current.style.opacity = '0'
    })()

    return () => {
      abort.abort()
      sizes.disconnect()
      draw.current = undefined
      for (const frame of frames) frame?.close()
    }
  }, [enabled, desktop, mobile])

  return (
    <>
      {glow && (
        <canvas ref={glowRef} className="sequence-glow" width={18} height={32} aria-hidden />
      )}
      <div className="sequence">
        <picture>
          <source media="(min-width: 768px)" srcSet={url(desktop, 0)} />
          <img src={url(mobile, 0)} width={mobile.w} height={mobile.h} alt={alt} {...PRIORITY} />
        </picture>
        <canvas ref={canvasRef} aria-hidden />
        <div ref={barRef} className="sequence-bar" aria-hidden />
      </div>
    </>
  )
})

// React 18 does not know the camelCase prop, so pass the attribute as written.
const PRIORITY = { fetchpriority: 'high' } as Record<string, string>

import { act, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useScrollProgress } from './useScrollProgress'

let matches = true
let top = 0
let renders = 0
const seen: number[] = []

function Scene() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, (p) => seen.push(p))
  renders++
  return (
    <div ref={ref} id="wrapper">
      <div id="stage" />
    </div>
  )
}

let host: HTMLDivElement
let root: ReturnType<typeof createRoot>

const scrollTo = (y: number) => {
  top = -y
  window.dispatchEvent(new Event('scroll'))
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    cb(0)
    return 0
  })
  vi.stubGlobal('matchMedia', () => ({
    matches,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }))
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    () => ({ top, height: 2700, bottom: top + 2700 }) as DOMRect,
  )
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(900)
  top = 0
  renders = 0
  seen.length = 0
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  matches = true
})

const stageP = () => document.getElementById('stage')?.style.getPropertyValue('--p')

describe('useScrollProgress', () => {
  it('writes progress to --p without re-rendering React', () => {
    act(() => root.render(<Scene />))
    const before = renders
    scrollTo(900)
    expect(stageP()).toBe('0.5000')
    scrollTo(99999)
    expect(stageP()).toBe('1.0000')
    expect(renders).toBe(before)
    expect(seen).toEqual([0, 0.5, 1])
  })

  it('does nothing when scenes are off, as with reduced motion', () => {
    matches = false
    act(() => root.render(<Scene />))
    scrollTo(900)
    expect(stageP()).toBe('')
  })
})

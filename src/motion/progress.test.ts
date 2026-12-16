import { describe, expect, it } from 'vitest'
import { coverRect, easeOutApple, frameIndex, mapRange, sceneProgress } from './progress'

describe('mapRange', () => {
  it('maps a sub-range to 0..1', () => {
    expect(mapRange(0.05, 0.05, 0.2)).toBe(0)
    expect(mapRange(0.125, 0.05, 0.2)).toBeCloseTo(0.5)
    expect(mapRange(0.2, 0.05, 0.2)).toBe(1)
  })
  it('holds its ends outside the range', () => {
    expect(mapRange(0, 0.3, 0.6)).toBe(0)
    expect(mapRange(1, 0.3, 0.6)).toBe(1)
  })
  it('acts as a step when the range is empty', () => {
    expect(mapRange(0.49, 0.5, 0.5)).toBe(0)
    expect(mapRange(0.5, 0.5, 0.5)).toBe(1)
  })
})

describe('sceneProgress', () => {
  // A 300vh wrapper around a 100vh stage in a 900px window: 1800px of travel.
  it('is 0 before the stage sticks and 1 after it lets go', () => {
    expect(sceneProgress(400, 2700, 900)).toBe(0)
    expect(sceneProgress(0, 2700, 900)).toBe(0)
    expect(sceneProgress(-1800, 2700, 900)).toBe(1)
    expect(sceneProgress(-5000, 2700, 900)).toBe(1)
  })
  it('follows the scroll position exactly, with no easing', () => {
    expect(sceneProgress(-450, 2700, 900)).toBe(0.25)
    expect(sceneProgress(-900, 2700, 900)).toBe(0.5)
  })
  it('does not divide by zero when there is nothing to travel', () => {
    expect(sceneProgress(10, 900, 900)).toBe(0)
    expect(sceneProgress(-10, 900, 900)).toBe(1)
  })
})

describe('frameIndex', () => {
  it('covers the first and last frame', () => {
    expect(frameIndex(0, 107)).toBe(0)
    expect(frameIndex(1, 107)).toBe(106)
  })
  it('rounds to the nearest frame', () => {
    expect(frameIndex(0.5, 107)).toBe(53)
    expect(frameIndex(0.004, 107)).toBe(0)
    expect(frameIndex(0.005, 107)).toBe(1)
  })
  it('never leaves the sequence', () => {
    expect(frameIndex(-1, 107)).toBe(0)
    expect(frameIndex(2, 107)).toBe(106)
    expect(frameIndex(0.5, 0)).toBe(0)
  })
})

describe('coverRect', () => {
  it('fills a wide box and crops top and bottom evenly', () => {
    expect(coverRect(100, 200, 200, 200)).toEqual({ x: 0, y: -100, width: 200, height: 400 })
  })
  it('fills a tall box and crops the sides evenly', () => {
    expect(coverRect(200, 100, 100, 100)).toEqual({ x: -50, y: 0, width: 200, height: 100 })
  })
})

describe('easeOutApple', () => {
  it('starts fast and ends exactly on the target', () => {
    expect(easeOutApple(0)).toBe(0)
    expect(easeOutApple(0.25)).toBeGreaterThan(0.6)
    expect(easeOutApple(1)).toBe(1)
  })
})

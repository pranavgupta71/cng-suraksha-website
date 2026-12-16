import { describe, expect, it } from 'vitest'
import { describeDueDate, nextTestDate } from './testDate'

const iso = (d?: Date) =>
  d &&
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')

describe('nextTestDate', () => {
  it('matches the dates on real PESO certificates', () => {
    expect(iso(nextTestDate('2025-02-15'))).toBe('2028-02-14')
    expect(iso(nextTestDate('2025-06-21'))).toBe('2028-06-20')
  })
  it('handles the first of a month and leap days', () => {
    expect(iso(nextTestDate('2025-03-01'))).toBe('2028-02-29')
    expect(iso(nextTestDate('2024-02-29'))).toBe('2027-02-28')
    expect(iso(nextTestDate('2025-01-01'))).toBe('2027-12-31')
  })
  it('ignores an unfinished date', () => {
    expect(nextTestDate('')).toBeUndefined()
    expect(nextTestDate('0002-01-01')).toBeUndefined()
  })
})

describe('describeDueDate', () => {
  const now = new Date(2026, 11, 17)
  it('says whether the date is ahead or past', () => {
    expect(describeDueDate('2025-02-15', now).label).toBe('Your next test is due by')
    expect(describeDueDate('2023-12-18', now).label).toBe('Your next test is due by')
    expect(describeDueDate('2023-12-17', now).label).toBe('Your test was due by')
  })
  it('accepts a test done today and rejects one in the future', () => {
    expect(describeDueDate('2026-12-17', now).date).toBe('16 December 2029')
    expect(describeDueDate('2026-12-18', now).label).toBe('Check the date')
  })
})

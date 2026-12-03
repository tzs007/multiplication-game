import { describe, expect, it } from 'vitest'
import { computeStreaks, localDateKey } from '@/lib/streak'

describe('streak', () => {
  it('localDateKey uses local time', () => {
    expect(localDateKey(new Date(2026, 0, 5, 0, 30))).toBe('2026-01-05')
    expect(localDateKey(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31')
  })
  it('empty → 0/0', () => expect(computeStreaks([], '2026-12-03')).toEqual({ current: 0, longest: 0 }))
  it('consecutive days incl. today', () =>
    expect(computeStreaks(['2026-12-01', '2026-12-02', '2026-12-03'], '2026-12-03')).toEqual({ current: 3, longest: 3 }))
  it('streak survives until today ends', () =>
    expect(computeStreaks(['2026-12-01', '2026-12-02'], '2026-12-03')).toEqual({ current: 2, longest: 2 }))
  it('gap breaks current, longest kept', () =>
    expect(computeStreaks(['2026-11-20', '2026-11-21', '2026-11-22', '2026-12-03'], '2026-12-03')).toEqual({
      current: 1,
      longest: 3,
    }))
  it('old streak only → current 0', () =>
    expect(computeStreaks(['2026-11-20', '2026-11-21'], '2026-12-03')).toEqual({ current: 0, longest: 2 }))
  it('across month boundary, unsorted, duplicates', () =>
    expect(computeStreaks(['2026-12-01', '2026-11-30', '2026-12-01'], '2026-12-01')).toEqual({ current: 2, longest: 2 }))
})

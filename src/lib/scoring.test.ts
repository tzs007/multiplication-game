import { describe, expect, it } from 'vitest'
import { pointsFor } from '@/lib/scoring'

describe('pointsFor', () => {
  it.each([
    [1, 2, -2], [2, 2, -2], [3, 2, -2],
    [4, 3, -1], [5, 3, -1], [6, 3, -1],
    [7, 4, 0], [8, 4, 0], [9, 4, 0],
    [10, 2, -2],
  ])('a=%i → +%i / %i', (a, good, bad) => {
    expect(pointsFor(a, true)).toBe(good)
    expect(pointsFor(a, false)).toBe(bad)
  })

  it('9×5 vs 5×9 — az első tényező dönt', () => {
    expect(pointsFor(9, true)).toBe(4)
    expect(pointsFor(9, false)).toBe(0)
    expect(pointsFor(5, true)).toBe(3)
    expect(pointsFor(5, false)).toBe(-1)
  })
})

import { describe, expect, it } from 'vitest'
import { createQuestion, factWeight, generateOptions, pickFact, type Fact } from '@/lib/question'
import { seededRng } from '@/lib/random'
import { factKey, parseFactKey } from '@/lib/facts'

describe('generateOptions', () => {
  it('every fact 1..10 × 1..10 yields 4 unique positive options', () => {
    const rng = seededRng(1)
    for (let a = 1; a <= 10; a++)
      for (let b = 1; b <= 10; b++) {
        const o = generateOptions(a, b, rng)
        expect(o).toHaveLength(4)
        expect(new Set(o).size).toBe(4)
        expect(o).toContain(a * b)
        expect(o.every((n) => Number.isInteger(n) && n > 0)).toBe(true)
      }
  })

  it('distractors are "near" answers when possible', () => {
    const near = new Set([49, 63, 48, 64, 55, 57, 46, 66])
    for (let seed = 0; seed < 20; seed++) {
      const o = generateOptions(7, 8, seededRng(seed)).filter((n) => n !== 56)
      expect(o.every((n) => near.has(n))).toBe(true)
    }
  })

  it('option order varies (correct not always at same index)', () => {
    const rng = seededRng(3)
    const idx = new Set(Array.from({ length: 40 }, () => generateOptions(6, 7, rng).indexOf(42)))
    expect(idx.size).toBeGreaterThan(1)
  })
})

describe('pickFact', () => {
  it('factWeight caps at 5', () => {
    expect(factWeight(0)).toBe(1)
    expect(factWeight(2)).toBe(3)
    expect(factWeight(9)).toBe(5)
  })

  it('respects tables and never repeats prev', () => {
    const rng = seededRng(4)
    let prev: Fact | null = null
    for (let i = 0; i < 500; i++) {
      const f: Fact = pickFact([3, 7], {}, prev, rng)
      expect([3, 7]).toContain(f.a)
      expect(f.b).toBeGreaterThanOrEqual(1)
      expect(f.b).toBeLessThanOrEqual(10)
      if (prev) expect(f).not.toEqual(prev)
      prev = f
    }
  })

  it('often-missed facts come up more often', () => {
    const rng = seededRng(5)
    let hits = 0
    for (let i = 0; i < 2000; i++) {
      const f = pickFact([2], { '2x3': 4 }, null, rng)
      if (f.b === 3) hits++
    }
    expect(hits / 2000).toBeGreaterThan(0.3)
  })
})

describe('createQuestion / facts', () => {
  it('builds a consistent question', () => {
    const q = createQuestion([4], {}, null, seededRng(6))
    expect(q.a).toBe(4)
    expect(q.answer).toBe(q.a * q.b)
    expect(q.options).toContain(q.answer)
  })

  it('factKey round-trips', () => {
    expect(factKey(7, 8)).toBe('7x8')
    expect(parseFactKey('7x8')).toEqual({ a: 7, b: 8 })
  })
})

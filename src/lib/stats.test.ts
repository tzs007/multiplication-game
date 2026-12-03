import { describe, expect, it } from 'vitest'
import { summarize, tableAccuracy, topMistakes } from '@/lib/stats'

const facts = { '7x8': { correct: 1, wrong: 3 }, '7x6': { correct: 2, wrong: 0 }, '3x4': { correct: 0, wrong: 1 } }

describe('stats', () => {
  it('summarize', () => expect(summarize(facts)).toEqual({ total: 7, correct: 3, accuracy: 3 / 7 }))
  it('summarize empty → accuracy null', () => expect(summarize({}).accuracy).toBeNull())
  it('tableAccuracy', () => {
    const t = tableAccuracy(facts)
    expect(t).toHaveLength(10)
    expect(t[6]).toEqual({ table: 7, total: 6, accuracy: 3 / 6 })
    expect(t[0]).toEqual({ table: 1, total: 0, accuracy: null })
  })
  it('topMistakes sorted by wrong desc, excludes 0', () =>
    expect(topMistakes(facts)).toEqual([
      { a: 7, b: 8, wrong: 3 },
      { a: 3, b: 4, wrong: 1 },
    ]))
  it('topMistakes caps at n', () => {
    const many = Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`2x${i + 1}`, { correct: 0, wrong: i + 1 }]))
    expect(topMistakes(many).map((m) => m.wrong)).toEqual([8, 7, 6, 5, 4])
  })
})

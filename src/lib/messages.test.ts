import { expect, it } from 'vitest'
import { ENCOURAGEMENTS, PRAISES, randomMessage } from '@/lib/messages'
import { seededRng } from '@/lib/random'

it('15 unique praises and encouragements', () => {
  expect(PRAISES).toHaveLength(15)
  expect(ENCOURAGEMENTS).toHaveLength(15)
  expect(new Set(PRAISES).size).toBe(15)
  expect(new Set(ENCOURAGEMENTS).size).toBe(15)
})

it('randomMessage picks from the list', () => {
  expect(PRAISES).toContain(randomMessage(PRAISES, seededRng(1)))
})

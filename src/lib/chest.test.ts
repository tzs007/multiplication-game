import { describe, expect, it } from 'vitest'
import { drawReward } from '@/lib/chest'
import { getReward, isTier, nextTier, REWARDS, TIER_INFO, TIERS } from '@/lib/rewards'
import { seededRng } from '@/lib/random'

describe('rewards', () => {
  it('REWARDS: 5/6/5/3 per tier, unique ids', () => {
    expect(REWARDS).toHaveLength(19)
    expect(new Set(REWARDS.map((r) => r.id)).size).toBe(19)
    const count = Object.fromEntries(TIERS.map((t) => [t, REWARDS.filter((r) => r.tier === t).length]))
    expect(count).toEqual({ bronz: 5, ezust: 6, arany: 5, legendas: 3 })
  })

  it('tier prices and names', () => {
    expect(TIERS).toEqual(['bronz', 'ezust', 'arany', 'legendas'])
    expect(TIER_INFO).toMatchObject({
      bronz: { name: 'Bronz', price: 50 },
      ezust: { name: 'Ezüst', price: 150 },
      arany: { name: 'Arany', price: 400 },
      legendas: { name: 'Legendás', price: 1000 },
    })
  })

  it('isTier rejects unknown, nextTier chains', () => {
    expect(isTier('arany')).toBe(true)
    expect(isTier('gyemant')).toBe(false)
    expect(nextTier('bronz')).toBe('ezust')
    expect(nextTier('legendas')).toBeNull()
    expect(getReward(REWARDS[0].id)).toBe(REWARDS[0])
  })
})

describe('drawReward', () => {
  it('draws from own tier when not lucky', () => {
    const rng = seededRng(7)
    for (let i = 0; i < 300; i++) {
      const { reward, lucky } = drawReward('ezust', rng)
      expect(reward.tier).toBe(lucky ? 'arany' : 'ezust')
    }
  })

  it('lucky rate is ~10% for bronz', () => {
    const rng = seededRng(8)
    let lucky = 0
    for (let i = 0; i < 5000; i++) if (drawReward('bronz', rng).lucky) lucky++
    expect(lucky / 5000).toBeGreaterThan(0.08)
    expect(lucky / 5000).toBeLessThan(0.12)
  })

  it('every reward of a tier can be drawn (uniform pool)', () => {
    const rng = seededRng(10)
    const seen = new Set<string>()
    for (let i = 0; i < 1000; i++) seen.add(drawReward('arany', rng).reward.id)
    for (const r of REWARDS.filter((r) => r.tier === 'arany')) expect(seen).toContain(r.id)
  })

  it('legendas is never lucky', () => {
    const rng = seededRng(9)
    for (let i = 0; i < 300; i++)
      expect(drawReward('legendas', rng)).toMatchObject({ lucky: false, reward: { tier: 'legendas' } })
  })
})

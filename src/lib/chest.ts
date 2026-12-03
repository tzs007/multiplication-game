import { pickOne, type Rng } from '@/lib/random'
import { nextTier, REWARDS, type Reward, type Tier } from '@/lib/rewards'

export const LUCKY_CHANCE = 0.1

export function drawReward(chestTier: Tier, rng: Rng): { reward: Reward; lucky: boolean } {
  const upgrade = nextTier(chestTier)
  const lucky = upgrade !== null && rng() < LUCKY_CHANCE
  const tier = lucky ? upgrade : chestTier
  return { reward: pickOne(REWARDS.filter((r) => r.tier === tier), rng), lucky }
}

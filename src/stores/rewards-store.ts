import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { drawReward } from '@/lib/chest'
import type { Rng } from '@/lib/random'
import { TIER_INFO, type Tier } from '@/lib/rewards'
import { useWalletStore } from '@/stores/wallet-store'

export type WonReward = {
  id: string
  rewardId: string
  chestTier: Tier
  lucky: boolean
  wonAt: string
  redeemedAt?: string
}

type RewardsState = {
  won: WonReward[]
  /** Not cryptographic protection — accepted risk (see spec). */
  parentPin: string | null
  openChest: (tier: Tier, rng?: Rng) => WonReward | null
  setPin: (pin: string) => boolean
  redeem: (id: string, pin: string) => boolean
}

export const useRewardsStore = create<RewardsState>()(
  persist(
    (set, get) => ({
      won: [],
      parentPin: null,
      openChest: (tier, rng = Math.random) => {
        if (!useWalletStore.getState().spendPoints(TIER_INFO[tier].price)) return null
        const { reward, lucky } = drawReward(tier, rng)
        const item: WonReward = {
          id: crypto.randomUUID(),
          rewardId: reward.id,
          chestTier: tier,
          lucky,
          wonAt: new Date().toISOString(),
        }
        set((s) => ({ won: [...s.won, item] }))
        return item
      },
      setPin: (pin) => {
        if (!/^\d{4}$/.test(pin)) return false
        set({ parentPin: pin })
        return true
      },
      redeem: (id, pin) => {
        const { parentPin, won } = get()
        if (!parentPin || pin !== parentPin) return false
        if (!won.some((w) => w.id === id && !w.redeemedAt)) return false
        const now = new Date().toISOString()
        set({ won: won.map((w) => (w.id === id ? { ...w, redeemedAt: now } : w)) })
        return true
      },
    }),
    { name: 'szorzo-rewards', version: 1, partialize: (s) => ({ won: s.won, parentPin: s.parentPin }) },
  ),
)

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type WalletState = {
  points: number
  addPoints: (delta: number) => void
  spendPoints: (amount: number) => boolean
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      points: 0,
      addPoints: (delta) => set((s) => ({ points: Math.max(0, s.points + delta) })),
      spendPoints: (amount) => {
        if (get().points < amount) return false
        set((s) => ({ points: s.points - amount }))
        return true
      },
    }),
    { name: 'szorzo-wallet', version: 1, partialize: (s) => ({ points: s.points }) },
  ),
)

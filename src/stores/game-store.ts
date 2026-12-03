import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type GameState = {
  score: number
  increment: (by?: number) => void
  reset: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      score: 0,
      increment: (by = 1) => set((s) => ({ score: s.score + by })),
      reset: () => set({ score: 0 }),
    }),
    { name: 'multiplication-game' },
  ),
)

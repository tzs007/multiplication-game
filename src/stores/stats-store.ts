import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { factKey } from '@/lib/facts'
import type { FactStats } from '@/lib/stats'
import { localDateKey } from '@/lib/streak'

type StatsState = {
  facts: FactStats
  pointsEarned: number
  practiceDays: string[]
  recordAnswer: (a: number, b: number, correct: boolean, delta: number, now?: Date) => void
}

export const useStatsStore = create<StatsState>()(
  persist(
    (set) => ({
      facts: {},
      pointsEarned: 0,
      practiceDays: [],
      recordAnswer: (a, b, correct, delta, now = new Date()) =>
        set((s) => {
          const key = factKey(a, b)
          const prev = s.facts[key] ?? { correct: 0, wrong: 0 }
          const day = localDateKey(now)
          return {
            facts: {
              ...s.facts,
              [key]: correct ? { ...prev, correct: prev.correct + 1 } : { ...prev, wrong: prev.wrong + 1 },
            },
            pointsEarned: s.pointsEarned + Math.max(0, delta),
            practiceDays: s.practiceDays.includes(day) ? s.practiceDays : [...s.practiceDays, day],
          }
        }),
    }),
    {
      name: 'szorzo-stats',
      version: 1,
      partialize: (s) => ({ facts: s.facts, pointsEarned: s.pointsEarned, practiceDays: s.practiceDays }),
    },
  ),
)

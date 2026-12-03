import { create } from 'zustand'
import type { FactKey } from '@/lib/facts'
import { createQuestion, type Question } from '@/lib/question'
import type { Rng } from '@/lib/random'
import { pointsFor } from '@/lib/scoring'
import { useSettingsStore } from '@/stores/settings-store'
import { useStatsStore } from '@/stores/stats-store'
import { useWalletStore } from '@/stores/wallet-store'

export const ROUND_LENGTH = 10
export const FEEDBACK_MS = 900

type AnswerResult = { correct: boolean; delta: number; answer: number }

type GameState = {
  status: 'idle' | 'playing' | 'finished'
  index: number
  question: Question | null
  selected: number | null
  results: boolean[]
  pointsGained: number
  startRound: (rng?: Rng) => void
  answer: (value: number) => AnswerResult | null
  next: (rng?: Rng) => void
  reset: () => void
}

function wrongCounts(): Record<FactKey, number> {
  const facts = useStatsStore.getState().facts
  return Object.fromEntries(Object.entries(facts).map(([k, f]) => [k, f.wrong]))
}

const initial = {
  status: 'idle' as const,
  index: 0,
  question: null,
  selected: null,
  results: [],
  pointsGained: 0,
}

export const useGameStore = create<GameState>()((set, get) => ({
  ...initial,
  startRound: (rng = Math.random) =>
    set({
      ...initial,
      status: 'playing',
      question: createQuestion(useSettingsStore.getState().tables, wrongCounts(), null, rng),
    }),
  answer: (value) => {
    const { status, question, selected } = get()
    if (status !== 'playing' || !question || selected !== null) return null
    const correct = value === question.answer
    const delta = pointsFor(question.a, correct)
    useWalletStore.getState().addPoints(delta)
    useStatsStore.getState().recordAnswer(question.a, question.b, correct, delta)
    set((s) => ({ selected: value, results: [...s.results, correct], pointsGained: s.pointsGained + delta }))
    return { correct, delta, answer: question.answer }
  },
  next: (rng = Math.random) => {
    const { status, question, selected, index } = get()
    if (status !== 'playing' || selected === null) return
    if (index + 1 >= ROUND_LENGTH) {
      set({ status: 'finished', selected: null })
      return
    }
    set({
      index: index + 1,
      selected: null,
      question: createQuestion(useSettingsStore.getState().tables, wrongCounts(), question, rng),
    })
  },
  reset: () => set(initial),
}))

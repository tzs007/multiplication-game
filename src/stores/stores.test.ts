import { beforeEach, describe, expect, it } from 'vitest'
import { seededRng } from '@/lib/random'
import { ROUND_LENGTH, useGameStore } from '@/stores/game-store'
import { useRewardsStore } from '@/stores/rewards-store'
import { useSettingsStore } from '@/stores/settings-store'
import { useStatsStore } from '@/stores/stats-store'
import { useWalletStore } from '@/stores/wallet-store'

const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

beforeEach(() => {
  localStorage.clear()
  useWalletStore.setState({ points: 0 })
  useStatsStore.setState({ facts: {}, pointsEarned: 0, practiceDays: [] })
  useSettingsStore.setState({ tables: ALL })
  useRewardsStore.setState({ won: [], parentPin: null })
  useGameStore.getState().reset()
})

describe('wallet', () => {
  it('never goes below 0', () => {
    useWalletStore.setState({ points: 1 })
    useWalletStore.getState().addPoints(-2)
    expect(useWalletStore.getState().points).toBe(0)
  })
  it('spendPoints fails without enough points', () => {
    useWalletStore.setState({ points: 49 })
    expect(useWalletStore.getState().spendPoints(50)).toBe(false)
    expect(useWalletStore.getState().points).toBe(49)
    useWalletStore.setState({ points: 50 })
    expect(useWalletStore.getState().spendPoints(50)).toBe(true)
    expect(useWalletStore.getState().points).toBe(0)
  })
})

describe('stats', () => {
  it('recordAnswer updates facts, pointsEarned, practiceDays (once per day)', () => {
    const d = new Date(2026, 11, 3, 10)
    useStatsStore.getState().recordAnswer(7, 8, true, 4, d)
    useStatsStore.getState().recordAnswer(7, 8, false, 0, d)
    useStatsStore.getState().recordAnswer(3, 2, false, -2, d)
    useStatsStore.getState().recordAnswer(3, 2, true, 2, new Date(2026, 11, 4, 0, 5))
    const s = useStatsStore.getState()
    expect(s.facts['7x8']).toEqual({ correct: 1, wrong: 1 })
    expect(s.facts['3x2']).toEqual({ correct: 1, wrong: 1 })
    expect(s.pointsEarned).toBe(6)
    expect(s.practiceDays).toEqual(['2026-12-03', '2026-12-04'])
  })
})

describe('settings', () => {
  it('toggleTable never empties the selection', () => {
    useSettingsStore.setState({ tables: [3] })
    useSettingsStore.getState().toggleTable(3)
    expect(useSettingsStore.getState().tables).toEqual([3])
    useSettingsStore.getState().toggleTable(1)
    expect(useSettingsStore.getState().tables).toEqual([1, 3])
    useSettingsStore.getState().toggleTable(3)
    expect(useSettingsStore.getState().tables).toEqual([1])
    useSettingsStore.getState().setAllTables()
    expect(useSettingsStore.getState().tables).toEqual(ALL)
  })
})

describe('rewards', () => {
  it('openChest without enough points changes nothing', () => {
    useWalletStore.setState({ points: 10 })
    expect(useRewardsStore.getState().openChest('bronz', seededRng(1))).toBeNull()
    expect(useWalletStore.getState().points).toBe(10)
    expect(useRewardsStore.getState().won).toHaveLength(0)
  })
  it('openChest spends points and persists the won reward', () => {
    useWalletStore.setState({ points: 160 })
    const w = useRewardsStore.getState().openChest('ezust', seededRng(1))!
    expect(w.chestTier).toBe('ezust')
    expect(useWalletStore.getState().points).toBe(10)
    expect(useRewardsStore.getState().won).toEqual([w])
    expect(JSON.parse(localStorage.getItem('szorzo-rewards')!).state.won[0].id).toBe(w.id)
    expect(JSON.parse(localStorage.getItem('szorzo-wallet')!).state.points).toBe(10)
  })
  it('PIN: set once, redeem needs correct pin', () => {
    useWalletStore.setState({ points: 50 })
    const w = useRewardsStore.getState().openChest('bronz', seededRng(1))!
    expect(useRewardsStore.getState().setPin('12a4')).toBe(false)
    expect(useRewardsStore.getState().parentPin).toBeNull()
    expect(useRewardsStore.getState().redeem(w.id, '1234')).toBe(false)
    expect(useRewardsStore.getState().setPin('1234')).toBe(true)
    expect(useRewardsStore.getState().redeem(w.id, '0000')).toBe(false)
    expect(useRewardsStore.getState().won[0].redeemedAt).toBeUndefined()
    expect(useRewardsStore.getState().redeem(w.id, '1234')).toBe(true)
    expect(useRewardsStore.getState().won[0].redeemedAt).toBeTypeOf('string')
  })
})

describe('game', () => {
  it('answer scores once, answer twice is ignored', () => {
    useSettingsStore.setState({ tables: [9] })
    useGameStore.getState().startRound(seededRng(1))
    const q = useGameStore.getState().question!
    expect(q.a).toBe(9)
    expect(useGameStore.getState().answer(q.answer)).toEqual({ correct: true, delta: 4, answer: q.answer })
    expect(useGameStore.getState().answer(q.answer)).toBeNull()
    expect(useWalletStore.getState().points).toBe(4)
    expect(useStatsStore.getState().facts[`9x${q.b}`]).toEqual({ correct: 1, wrong: 0 })
  })
  it('round finishes after ROUND_LENGTH questions, no direct repeats', () => {
    useGameStore.getState().startRound(seededRng(2))
    let prev = ''
    for (let i = 0; i < ROUND_LENGTH; i++) {
      const q = useGameStore.getState().question!
      expect(`${q.a}x${q.b}`).not.toBe(prev)
      prev = `${q.a}x${q.b}`
      useGameStore.getState().answer(q.options.find((o) => o !== q.answer)!)
      useGameStore.getState().next(seededRng(i))
    }
    const g = useGameStore.getState()
    expect(g.status).toBe('finished')
    expect(g.results).toEqual(Array(ROUND_LENGTH).fill(false))
  })
  it('next before answering does nothing', () => {
    useGameStore.getState().startRound(seededRng(3))
    const q = useGameStore.getState().question
    useGameStore.getState().next(seededRng(4))
    expect(useGameStore.getState().question).toBe(q)
    expect(useGameStore.getState().index).toBe(0)
  })
})

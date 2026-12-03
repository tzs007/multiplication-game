### Task 4: Zustand store-ok

**Files:**
- Create: `src/stores/wallet-store.ts`, `src/stores/stats-store.ts`, `src/stores/rewards-store.ts`, `src/stores/settings-store.ts`
- Rewrite: `src/stores/game-store.ts` (nem persist)
- Test: `src/stores/stores.test.ts`

**Interfaces:**
- Consumes: Task 2–3 `lib` exportjai.
- Produces:
  - `useWalletStore` (`szorzo-wallet`): `points: number`, `addPoints(delta: number): void` (0 alá nem megy), `spendPoints(amount: number): boolean` (false és változatlan, ha nincs elég).
  - `useStatsStore` (`szorzo-stats`): `facts: FactStats`, `pointsEarned: number` (csak pozitív deltákat összegez), `practiceDays: string[]`, `recordAnswer(a: number, b: number, correct: boolean, delta: number, now?: Date): void`.
  - `useSettingsStore` (`szorzo-settings`): `tables: number[]` (alap `[1..10]`, rendezett), `toggleTable(n: number): void`, `setAllTables(): void`.
  - `useRewardsStore` (`szorzo-rewards`): `won: WonReward[]` ahol `WonReward = { id: string; rewardId: string; chestTier: Tier; lucky: boolean; wonAt: string; redeemedAt?: string }`; `parentPin: string | null`; `openChest(tier: Tier, rng?: Rng): WonReward | null`; `setPin(pin: string): boolean` (csak `/^\d{4}$/`); `redeem(id: string, pin: string): boolean`.
  - `useGameStore`: `ROUND_LENGTH = 10`, `FEEDBACK_MS = 900` (exportált konstansok); állapot `status: 'idle' | 'playing' | 'finished'`, `index: number`, `question: Question | null`, `selected: number | null`, `results: boolean[]`, `pointsGained: number`; akciók `startRound(rng?: Rng): void` (táblák a settings store-ból), `answer(value: number): { correct: boolean; delta: number; answer: number } | null`, `next(rng?: Rng): void`, `reset(): void`.

- [ ] **Step 1: Failing tesztek** (`beforeEach`: `localStorage.clear()` és minden store `setState` alapértékre)

```ts
it('wallet never goes below 0', () => {
  useWalletStore.setState({ points: 1 })
  useWalletStore.getState().addPoints(-2)
  expect(useWalletStore.getState().points).toBe(0)
})
it('spendPoints fails without enough points', () => {
  useWalletStore.setState({ points: 49 })
  expect(useWalletStore.getState().spendPoints(50)).toBe(false)
  expect(useWalletStore.getState().points).toBe(49)
})
it('recordAnswer updates facts, pointsEarned, practiceDays (once per day)', () => {
  const d = new Date(2026, 11, 3, 10)
  useStatsStore.getState().recordAnswer(7, 8, true, 4, d)
  useStatsStore.getState().recordAnswer(7, 8, false, 0, d)
  useStatsStore.getState().recordAnswer(3, 2, false, -2, d)
  const s = useStatsStore.getState()
  expect(s.facts['7x8']).toEqual({ correct: 1, wrong: 1 })
  expect(s.pointsEarned).toBe(4)
  expect(s.practiceDays).toEqual(['2026-12-03'])
})
it('toggleTable never empties the selection', () => {
  useSettingsStore.setState({ tables: [3] })
  useSettingsStore.getState().toggleTable(3)
  expect(useSettingsStore.getState().tables).toEqual([3])
  useSettingsStore.getState().toggleTable(1)
  expect(useSettingsStore.getState().tables).toEqual([1, 3])
})
it('openChest without enough points changes nothing', () => {
  useWalletStore.setState({ points: 10 })
  expect(useRewardsStore.getState().openChest('bronz', seededRng(1))).toBeNull()
  expect(useWalletStore.getState().points).toBe(10)
  expect(useRewardsStore.getState().won).toHaveLength(0)
})
it('openChest spends points and persists the won reward', () => {
  useWalletStore.setState({ points: 160 })
  const w = useRewardsStore.getState().openChest('ezust', seededRng(1))!
  expect(useWalletStore.getState().points).toBe(10)
  expect(useRewardsStore.getState().won).toEqual([w])
  expect(JSON.parse(localStorage.getItem('szorzo-rewards')!).state.won[0].id).toBe(w.id)
})
it('PIN: set once, redeem needs correct pin', () => {
  useWalletStore.setState({ points: 50 })
  const w = useRewardsStore.getState().openChest('bronz', seededRng(1))!
  expect(useRewardsStore.getState().setPin('12a4')).toBe(false)
  expect(useRewardsStore.getState().setPin('1234')).toBe(true)
  expect(useRewardsStore.getState().redeem(w.id, '0000')).toBe(false)
  expect(useRewardsStore.getState().won[0].redeemedAt).toBeUndefined()
  expect(useRewardsStore.getState().redeem(w.id, '1234')).toBe(true)
  expect(useRewardsStore.getState().won[0].redeemedAt).toBeTypeOf('string')
})
it('game round: answer scores once, answer twice is ignored', () => {
  useSettingsStore.setState({ tables: [9] })
  useWalletStore.setState({ points: 0 })
  const g = useGameStore.getState()
  g.startRound(seededRng(1))
  const q = useGameStore.getState().question!
  expect(q.a).toBe(9)
  expect(useGameStore.getState().answer(q.answer)).toEqual({ correct: true, delta: 4, answer: q.answer })
  expect(useGameStore.getState().answer(q.answer)).toBeNull()
  expect(useWalletStore.getState().points).toBe(4)
})
it('round finishes after ROUND_LENGTH questions', () => {
  useGameStore.getState().startRound(seededRng(2))
  for (let i = 0; i < ROUND_LENGTH; i++) {
    const q = useGameStore.getState().question!
    useGameStore.getState().answer(q.options.find((o) => o !== q.answer)!)
    useGameStore.getState().next(seededRng(i))
  }
  expect(useGameStore.getState().status).toBe('finished')
  expect(useGameStore.getState().results).toHaveLength(ROUND_LENGTH)
})
```

- [ ] **Step 2:** `npm test` → FAIL.

- [ ] **Step 3: Implementáció.** Persistnél `version: 1` és `partialize`-szal csak az adatmezők. A `game-store` `answer` akciója hívja a `useWalletStore.getState().addPoints(delta)`-t és a `useStatsStore.getState().recordAnswer(...)`-t; a következő feladat a `useStatsStore` `wrong` számaiból súlyoz és az előző tényt kizárja. `openChest` sorrendje: `spendPoints` → `drawReward` → `won` bővítése (`id`: `crypto.randomUUID()`). A régi `home-page.tsx` ideiglenesen igazítandó, hogy a build zöld maradjon (Task 5-ben törlődik).

- [ ] **Step 4:** `npm test && npm run build` → PASS.

- [ ] **Step 5: Commit** (task fájl → `done/`)
  `git commit -m "feat(stores): pénztárca, statisztika, jutalmak, beállítások, játék store"`

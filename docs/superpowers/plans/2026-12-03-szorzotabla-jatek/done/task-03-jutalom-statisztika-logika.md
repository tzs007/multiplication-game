### Task 3: Jutalom-, láda-, sorozat- és statisztika-logika

**Files:**
- Create: `src/lib/rewards.ts`, `src/lib/chest.ts`, `src/lib/streak.ts`, `src/lib/stats.ts`, `src/lib/messages.ts`
- Test: `src/lib/chest.test.ts`, `src/lib/streak.test.ts`, `src/lib/stats.test.ts`, `src/lib/messages.test.ts`

**Interfaces:**
- Consumes: `Rng`, `pickOne`, `seededRng` (Task 2), `FactKey`, `parseFactKey` (Task 2).
- Produces:
  - `type Tier = 'bronz' | 'ezust' | 'arany' | 'legendas'`; `TIERS: readonly Tier[]` (ebben a sorrendben); `TIER_INFO: Record<Tier, { name: string; price: number }>` = Bronz 50, Ezüst 150, Arany 400, Legendás 1000; `isTier(x: string): x is Tier`; `nextTier(t: Tier): Tier | null`.
  - `type Reward = { id: string; tier: Tier; title: string; emoji: string }`; `REWARDS: readonly Reward[]` (20 db, a spec listája szó szerint); `getReward(id: string): Reward | undefined`.
  - `LUCKY_CHANCE = 0.1`; `drawReward(chestTier: Tier, rng: Rng): { reward: Reward; lucky: boolean }`.
  - `localDateKey(d: Date): string` (`YYYY-MM-DD`, helyi idő); `computeStreaks(days: readonly string[], today: string): { current: number; longest: number }`.
  - `type FactStats = Record<FactKey, { correct: number; wrong: number }>`; `summarize(facts): { total: number; correct: number; accuracy: number | null }`; `tableAccuracy(facts): { table: number; total: number; accuracy: number | null }[]` (table 1..10, mindig 10 elem); `topMistakes(facts, n = 5): { a: number; b: number; wrong: number }[]`.
  - `PRAISES: readonly string[]` (15), `ENCOURAGEMENTS: readonly string[]` (15), `randomMessage(list, rng): string`.

Jutalomlista (`id` kebab-case, pl. `bronz-csoki`):
- Bronz: 1 tábla csoki · gumicukor · +15 perc képernyőidő · 200 Ft · kedvenc üdítő
- Ezüst: 500 Ft · +30 perc játékidő · te választod a vacsorát · te választod az esti filmet · hétvégén 30 perccel később lefekvés · egy házimunka alól felmentés
- Arany: 1000 Ft · 800 V-Buck · új képregény/könyv · pizzaest · közös program (gokart/bowling)
- Legendás: 2000 Ft · 2800 V-Buck · kis LEGO készlet

- [ ] **Step 1: Failing tesztek**

> Megjegyzés: a spec „20 db”-ot ír, de a felsorolás 19 elemű (5+6+5+3). A felsorolás a mérvadó.

```ts
// chest.test.ts
it('REWARDS: 5/6/5/3 per tier, unique ids', () => {
  expect(REWARDS).toHaveLength(19)
  expect(new Set(REWARDS.map((r) => r.id)).size).toBe(19)
  const count = Object.fromEntries(TIERS.map((t) => [t, REWARDS.filter((r) => r.tier === t).length]))
  expect(count).toEqual({ bronz: 5, ezust: 6, arany: 5, legendas: 3 })
})
it('draws from own tier when not lucky', () => {
  const rng = seededRng(7)
  for (let i = 0; i < 300; i++) {
    const { reward, lucky } = drawReward('ezust', rng)
    expect(reward.tier).toBe(lucky ? 'arany' : 'ezust')
  }
})
it('lucky rate is ~10% for bronz/ezust/arany', () => {
  const rng = seededRng(8); let lucky = 0
  for (let i = 0; i < 5000; i++) if (drawReward('bronz', rng).lucky) lucky++
  expect(lucky / 5000).toBeGreaterThan(0.08); expect(lucky / 5000).toBeLessThan(0.12)
})
it('legendas is never lucky', () => {
  const rng = seededRng(9)
  for (let i = 0; i < 300; i++) expect(drawReward('legendas', rng)).toMatchObject({ lucky: false, reward: { tier: 'legendas' } })
})
it('isTier rejects unknown', () => { expect(isTier('arany')).toBe(true); expect(isTier('gyemant')).toBe(false) })

// streak.test.ts
it('localDateKey uses local time', () => {
  expect(localDateKey(new Date(2026, 0, 5, 0, 30))).toBe('2026-01-05')
  expect(localDateKey(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31')
})
it('empty → 0/0', () => expect(computeStreaks([], '2026-12-03')).toEqual({ current: 0, longest: 0 }))
it('consecutive days incl. today', () =>
  expect(computeStreaks(['2026-12-01', '2026-12-02', '2026-12-03'], '2026-12-03')).toEqual({ current: 3, longest: 3 }))
it('streak survives until today ends', () =>
  expect(computeStreaks(['2026-12-01', '2026-12-02'], '2026-12-03')).toEqual({ current: 2, longest: 2 }))
it('gap breaks current, longest kept', () =>
  expect(computeStreaks(['2026-11-20', '2026-11-21', '2026-11-22', '2026-12-03'], '2026-12-03')).toEqual({ current: 1, longest: 3 }))
it('across month boundary, unsorted, duplicates', () =>
  expect(computeStreaks(['2026-12-01', '2026-11-30', '2026-12-01'], '2026-12-01')).toEqual({ current: 2, longest: 2 }))

// stats.test.ts
const facts = { '7x8': { correct: 1, wrong: 3 }, '7x6': { correct: 2, wrong: 0 }, '3x4': { correct: 0, wrong: 1 } }
it('summarize', () => expect(summarize(facts)).toEqual({ total: 7, correct: 3, accuracy: 3 / 7 }))
it('summarize empty → accuracy null', () => expect(summarize({}).accuracy).toBeNull())
it('tableAccuracy', () => {
  const t = tableAccuracy(facts)
  expect(t).toHaveLength(10)
  expect(t[6]).toEqual({ table: 7, total: 6, accuracy: 3 / 6 })
  expect(t[0]).toEqual({ table: 1, total: 0, accuracy: null })
})
it('topMistakes sorted by wrong desc, excludes 0', () =>
  expect(topMistakes(facts)).toEqual([{ a: 7, b: 8, wrong: 3 }, { a: 3, b: 4, wrong: 1 }]))

// messages.test.ts
it('15 unique praises and encouragements', () => {
  expect(new Set(PRAISES).size).toBe(15); expect(new Set(ENCOURAGEMENTS).size).toBe(15)
})
```

- [ ] **Step 2:** `npm test` → FAIL.

- [ ] **Step 3: Implementáció.** `drawReward`: ha `chestTier !== 'legendas'` és `rng() < LUCKY_CHANCE` → `nextTier` poolja, különben a saját; a poolból `pickOne`. `computeStreaks`: egyedi, rendezett napok; napkülönbség `Date.UTC`-vel a `YYYY-MM-DD` részekből; `current` csak akkor > 0, ha az utolsó nap `today` vagy tegnap. Az üzenetek rövidek, 12 évesnek szólók, biztatók (a biztatás soha nem ledorongoló), pl. „Szuper vagy! 🚀”, „Semmi gond, legközelebb meglesz! 💪”.

- [ ] **Step 4:** `npm test` → PASS.

- [ ] **Step 5: Commit** (task fájl → `done/`)
  `git commit -m "feat(lib): jutalmak, ládasorsolás, sorozat és statisztika"`

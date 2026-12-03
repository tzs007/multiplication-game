### Task 2: Feladat-logika (random, facts, scoring, question)

**Files:**
- Create: `src/lib/random.ts`, `src/lib/facts.ts`, `src/lib/scoring.ts`, `src/lib/question.ts`
- Test: `src/lib/scoring.test.ts`, `src/lib/question.test.ts`
- Delete: `src/lib/smoke.test.ts`

**Interfaces:**
- Produces:
  - `type Rng = () => number` (0 ≤ x < 1); `randomInt(rng: Rng, min: number, max: number): number` (zárt intervallum); `shuffle<T>(items: readonly T[], rng: Rng): T[]` (új tömb); `pickOne<T>(items: readonly T[], rng: Rng): T`; `seededRng(seed: number): Rng` (mulberry32, tesztekhez).
  - `type FactKey = string` (`"7x8"` formátum); `factKey(a: number, b: number): FactKey`; `parseFactKey(k: FactKey): { a: number; b: number }`.
  - `pointsFor(a: number, correct: boolean): number`.
  - `type Fact = { a: number; b: number }`; `type Question = Fact & { answer: number; options: number[] }`.
  - `generateOptions(a: number, b: number, rng: Rng): number[]` — 4 elem, véletlen sorrend, tartalmazza `a*b`-t.
  - `factWeight(wrong: number): number` = `min(1 + wrong, 5)`.
  - `pickFact(tables: number[], wrongCounts: Record<FactKey, number>, prev: Fact | null, rng: Rng): Fact` — `a ∈ tables`, `b ∈ 1..10`, súlyozott, `prev`-vel nem egyezhet.
  - `createQuestion(tables, wrongCounts, prev, rng): Question`.

- [ ] **Step 1: Failing tesztek**

```ts
// scoring.test.ts
it.each([
  [1, 2, -2], [2, 2, -2], [3, 2, -2],
  [4, 3, -1], [5, 3, -1], [6, 3, -1],
  [7, 4, 0], [8, 4, 0], [9, 4, 0],
  [10, 2, -2],
])('a=%i → +%i / %i', (a, good, bad) => {
  expect(pointsFor(a, true)).toBe(good)
  expect(pointsFor(a, false)).toBe(bad)
})
it('9×5 vs 5×9 — az első tényező dönt', () => {
  expect(pointsFor(9, true)).toBe(4); expect(pointsFor(5, false)).toBe(-1)
})

// question.test.ts
it('every fact 1..10 × 1..10 yields 4 unique positive options', () => {
  const rng = seededRng(1)
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) {
    const o = generateOptions(a, b, rng)
    expect(o).toHaveLength(4)
    expect(new Set(o).size).toBe(4)
    expect(o).toContain(a * b)
    expect(o.every((n) => Number.isInteger(n) && n > 0)).toBe(true)
  }
})
it('distractors are "near" answers when possible', () => {
  // 7×8: jelöltek a×(b±1)=49,63; (a±1)×b=48,64; 56±1; 56±10
  const near = new Set([49, 63, 48, 64, 55, 57, 46, 66])
  const o = generateOptions(7, 8, seededRng(2)).filter((n) => n !== 56)
  expect(o.every((n) => near.has(n))).toBe(true)
})
it('option order varies (correct not always at same index)', () => {
  const rng = seededRng(3)
  const idx = new Set(Array.from({ length: 40 }, () => generateOptions(6, 7, rng).indexOf(42)))
  expect(idx.size).toBeGreaterThan(1)
})
it('factWeight caps at 5', () => {
  expect(factWeight(0)).toBe(1); expect(factWeight(2)).toBe(3); expect(factWeight(9)).toBe(5)
})
it('pickFact respects tables and never repeats prev', () => {
  const rng = seededRng(4)
  let prev = null
  for (let i = 0; i < 500; i++) {
    const f = pickFact([3, 7], {}, prev, rng)
    expect([3, 7]).toContain(f.a)
    expect(f.b).toBeGreaterThanOrEqual(1); expect(f.b).toBeLessThanOrEqual(10)
    if (prev) expect(f).not.toEqual(prev)
    prev = f
  }
})
it('often-missed facts come up more often', () => {
  const rng = seededRng(5)
  let hits = 0
  for (let i = 0; i < 2000; i++) { const f = pickFact([2], { '2x3': 4 }, null, rng); if (f.b === 3) hits++ }
  // súly 5 vs 9×1 → várható 5/14 ≈ 0.357
  expect(hits / 2000).toBeGreaterThan(0.3)
})
```

- [ ] **Step 2:** `npm test` → FAIL (modulok nem léteznek).

- [ ] **Step 3: Implementáció**
  - `generateOptions`: jelöltlista sorrendben `a*(b-1), a*(b+1), (a-1)*b, (a+1)*b, c-1, c+1, c-10, c+10`; szűrés: > 0, ≠ c, egyedi; véletlenszerűen kiválaszt 3-at; ha kevesebb mint 3 van, kitöltés `c+2, c+3, c-2, …` pozitív, egyedi értékekkel. Végül `shuffle([c, ...distractors])`.
  - `pickFact`: összes `(a,b)` pár a `tables × 1..10`-ből, `prev` kizárva, súly `factWeight(wrongCounts[factKey(a,b)] ?? 0)`, kumulatív súlyos húzás.

- [ ] **Step 4:** `npm test` → PASS.

- [ ] **Step 5: Commit** (task fájl → `done/`)
  `git commit -m "feat(lib): pontozás és feladatgenerálás"`

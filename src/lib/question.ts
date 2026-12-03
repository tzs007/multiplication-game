import { factKey, type FactKey } from '@/lib/facts'
import { shuffle, type Rng } from '@/lib/random'

export type Fact = { a: number; b: number }
export type Question = Fact & { answer: number; options: number[] }

export function generateOptions(a: number, b: number, rng: Rng): number[] {
  const c = a * b
  const near = [a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b, c - 1, c + 1, c - 10, c + 10]
  const candidates = [...new Set(near.filter((n) => n > 0 && n !== c))]
  const distractors = shuffle(candidates, rng).slice(0, 3)
  for (let step = 2; distractors.length < 3; step++) {
    for (const n of [c + step, c - step]) {
      if (distractors.length < 3 && n > 0 && n !== c && !distractors.includes(n)) distractors.push(n)
    }
  }
  return shuffle([c, ...distractors], rng)
}

export function factWeight(wrong: number): number {
  return Math.min(1 + wrong, 5)
}

export function pickFact(
  tables: number[],
  wrongCounts: Record<FactKey, number>,
  prev: Fact | null,
  rng: Rng,
): Fact {
  const pool: { fact: Fact; weight: number }[] = []
  for (const a of tables)
    for (let b = 1; b <= 10; b++) {
      if (prev && prev.a === a && prev.b === b) continue
      pool.push({ fact: { a, b }, weight: factWeight(wrongCounts[factKey(a, b)] ?? 0) })
    }
  const total = pool.reduce((s, p) => s + p.weight, 0)
  let r = rng() * total
  for (const p of pool) {
    r -= p.weight
    if (r < 0) return p.fact
  }
  return pool[pool.length - 1].fact
}

export function createQuestion(
  tables: number[],
  wrongCounts: Record<FactKey, number>,
  prev: Fact | null,
  rng: Rng,
): Question {
  const { a, b } = pickFact(tables, wrongCounts, prev, rng)
  return { a, b, answer: a * b, options: generateOptions(a, b, rng) }
}

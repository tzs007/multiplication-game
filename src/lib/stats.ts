import { parseFactKey, type FactKey } from '@/lib/facts'

export type FactStats = Record<FactKey, { correct: number; wrong: number }>

export function summarize(facts: FactStats): { total: number; correct: number; accuracy: number | null } {
  let total = 0
  let correct = 0
  for (const f of Object.values(facts)) {
    total += f.correct + f.wrong
    correct += f.correct
  }
  return { total, correct, accuracy: total ? correct / total : null }
}

export function tableAccuracy(facts: FactStats): { table: number; total: number; accuracy: number | null }[] {
  const rows = Array.from({ length: 10 }, (_, i) => ({ table: i + 1, total: 0, correct: 0 }))
  for (const [key, f] of Object.entries(facts)) {
    const row = rows[parseFactKey(key).a - 1]
    if (!row) continue
    row.total += f.correct + f.wrong
    row.correct += f.correct
  }
  return rows.map(({ table, total, correct }) => ({ table, total, accuracy: total ? correct / total : null }))
}

export function topMistakes(facts: FactStats, n = 5): { a: number; b: number; wrong: number }[] {
  return Object.entries(facts)
    .filter(([, f]) => f.wrong > 0)
    .map(([key, f]) => ({ ...parseFactKey(key), wrong: f.wrong }))
    .sort((x, y) => y.wrong - x.wrong || x.a - y.a || x.b - y.b)
    .slice(0, n)
}

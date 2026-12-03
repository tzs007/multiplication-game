/** A multiplication fact key, e.g. "7x8". */
export type FactKey = string

export function factKey(a: number, b: number): FactKey {
  return `${a}x${b}`
}

export function parseFactKey(key: FactKey): { a: number; b: number } {
  const [a, b] = key.split('x').map(Number)
  return { a, b }
}

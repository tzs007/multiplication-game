/** Points for an answer — decided by the FIRST factor (a). */
export function pointsFor(a: number, correct: boolean): number {
  if (a >= 7 && a <= 9) return correct ? 4 : 0
  if (a >= 4 && a <= 6) return correct ? 3 : -1
  return correct ? 2 : -2
}

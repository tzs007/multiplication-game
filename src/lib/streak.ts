const pad = (n: number) => String(n).padStart(2, '0')

/** YYYY-MM-DD in the device's local time zone. */
export function localDateKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function dayNumber(key: string): number {
  const [y, m, d] = key.split('-').map(Number)
  return Date.UTC(y, m - 1, d) / 86_400_000
}

export function computeStreaks(days: readonly string[], today: string): { current: number; longest: number } {
  const nums = [...new Set(days.map(dayNumber))].sort((a, b) => a - b)
  if (nums.length === 0) return { current: 0, longest: 0 }
  let longest = 1
  let run = 1
  for (let i = 1; i < nums.length; i++) {
    run = nums[i] === nums[i - 1] + 1 ? run + 1 : 1
    longest = Math.max(longest, run)
  }
  const gap = dayNumber(today) - nums[nums.length - 1]
  return { current: gap <= 1 ? run : 0, longest }
}

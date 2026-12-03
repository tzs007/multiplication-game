import type { tableAccuracy } from '@/lib/stats'

type Row = ReturnType<typeof tableAccuracy>[number]

const pct = (x: number) => `${Math.round(x * 100)}%`

/** Single-series horizontal bars: hit rate per table (first factor). */
export function TableAccuracyChart({ data }: { data: Row[] }) {
  return (
    <section className="sticker p-4">
      <h2 className="font-display text-xl font-semibold">Találati arány táblánként</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {data.map((d) => (
          <li
            key={d.table}
            className="grid grid-cols-[2rem_1fr_3rem] items-center gap-2"
            aria-label={
              d.accuracy === null ? `${d.table}-es tábla: még nincs adat` : `${d.table}-es tábla: ${pct(d.accuracy)}, ${d.total} válasz`
            }
          >
            <span className="text-right font-display text-lg font-bold tabular-nums">{d.table}</span>
            <div className="h-4 overflow-hidden rounded-[4px] bg-secondary">
              {d.accuracy !== null && (
                <div className="h-full rounded-[4px] bg-grape" style={{ width: `${Math.max(d.accuracy * 100, 2)}%` }} />
              )}
            </div>
            <span className="text-right text-sm font-bold tabular-nums text-ink/80">
              {d.accuracy === null ? '—' : pct(d.accuracy)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

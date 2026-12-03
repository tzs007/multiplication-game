import { cn } from '@/lib/utils'

type TablePickerProps = { selected: number[]; onToggle: (n: number) => void; onAll: () => void }

export function TablePicker({ selected, onToggle, onAll }: TablePickerProps) {
  const all = selected.length === 10
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold">Melyik táblákat gyakorlod?</h2>
        <button
          type="button"
          onClick={onAll}
          disabled={all}
          className="min-h-12 rounded-xl px-3 font-bold text-grape underline-offset-4 disabled:text-ink/40 enabled:underline"
        >
          Mind
        </button>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
          const on = selected.includes(n)
          return (
            <button
              key={n}
              type="button"
              aria-pressed={on}
              aria-label={`${n}-es tábla`}
              onClick={() => onToggle(n)}
              className={cn(
                'aspect-square min-h-12 rounded-2xl border-[3px] border-ink font-display text-2xl font-bold tabular-nums transition-[transform,box-shadow] duration-75',
                on
                  ? 'bg-grape text-white shadow-[0_4px_0_var(--ink)] active:translate-y-1 active:shadow-none'
                  : 'border-dashed bg-secondary text-ink/50',
              )}
            >
              {n}
            </button>
          )
        })}
      </div>
    </div>
  )
}

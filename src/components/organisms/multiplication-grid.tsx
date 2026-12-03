import { useState } from 'react'
import { cn } from '@/lib/utils'

const N = Array.from({ length: 10 }, (_, i) => i + 1)

export function MultiplicationGrid() {
  const [sel, setSel] = useState<{ r: number; c: number } | null>(null)

  const head = (active: boolean) =>
    cn(
      'grid aspect-square place-items-center rounded-md font-display text-[clamp(0.75rem,3.6vw,1.05rem)] font-bold transition-colors',
      active ? 'bg-lemon text-ink' : 'bg-grape text-white',
    )

  return (
    <div className="flex flex-col gap-4">
      <div data-small-ok className="sticker p-2">
        <div className="grid grid-cols-11 gap-0.5" role="grid" aria-label="Szorzótábla">
          <div className="grid aspect-square place-items-center font-display text-lg font-bold text-grape">×</div>
          {N.map((c) => (
            <div key={`h${c}`} className={head(sel?.c === c)} role="columnheader">
              {c}
            </div>
          ))}
          {N.map((r) => (
            <div key={`r${r}`} className="contents" role="row">
              <div className={head(sel?.r === r)} role="rowheader">
                {r}
              </div>
              {N.map((c) => {
                const isSel = sel?.r === r && sel?.c === c
                const inLine = sel && (sel.r === r || sel.c === c) && !isSel
                return (
                  <button
                    key={c}
                    type="button"
                    role="gridcell"
                    aria-label={`${r} × ${c} = ${r * c}`}
                    aria-selected={isSel}
                    onClick={() => setSel(isSel ? null : { r, c })}
                    className={cn(
                      'relative grid aspect-square place-items-center rounded-md text-[clamp(0.68rem,3.2vw,0.95rem)] font-bold tabular-nums transition-[background-color,transform]',
                      r === c ? 'bg-secondary' : 'bg-transparent',
                      inLine && 'bg-lemon/45',
                      isSel && 'z-10 scale-125 border-2 border-ink bg-coral text-white shadow-[0_2px_0_var(--ink)]',
                    )}
                  >
                    {r * c}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="min-h-10 text-center font-display text-3xl font-bold text-white tabular-nums" aria-live="polite">
        {sel ? (
          <>
            {sel.r} <span className="text-lemon">×</span> {sel.c} = {sel.r * sel.c}
          </>
        ) : (
          <span className="text-xl text-white/70">Koppints egy számra!</span>
        )}
      </p>
    </div>
  )
}

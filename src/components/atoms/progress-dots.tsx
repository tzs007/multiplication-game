import { cn } from '@/lib/utils'

export function ProgressDots({ total, results }: { total: number; results: boolean[] }) {
  return (
    <ol className="flex w-full items-center justify-center gap-1.5" aria-label={`${results.length}/${total} feladat`}>
      {Array.from({ length: total }, (_, i) => {
        const r = results[i]
        return (
          <li
            key={i}
            className={cn(
              'h-3 flex-1 rounded-full border-2 border-ink transition-colors',
              r === true && 'bg-mint',
              r === false && 'bg-coral',
              r === undefined && i === results.length && 'bg-lemon',
              r === undefined && i !== results.length && 'bg-white/25',
            )}
          />
        )
      })}
    </ol>
  )
}

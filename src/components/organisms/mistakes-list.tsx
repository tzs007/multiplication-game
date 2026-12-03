import type { topMistakes } from '@/lib/stats'

export function MistakesList({ items }: { items: ReturnType<typeof topMistakes> }) {
  return (
    <section className="sticker p-4">
      <h2 className="font-display text-xl font-semibold">Ezeket érdemes gyakorolni</h2>
      {items.length === 0 ? (
        <p className="mt-2 text-ink/70">Még nincs elrontott feladat. Szép!</p>
      ) : (
        <ol className="mt-3 flex flex-col gap-2">
          {items.map((m) => (
            <li key={`${m.a}x${m.b}`} className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
              <span className="font-display text-xl font-bold tabular-nums">
                {m.a} × {m.b} = {m.a * m.b}
              </span>
              <span className="rounded-full border-2 border-ink bg-coral px-2 text-sm font-extrabold text-white">
                {m.wrong} hiba
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

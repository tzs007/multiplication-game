export function QuestionDisplay({ a, b }: { a: number; b: number }) {
  return (
    <div
      className="sticker flex w-full items-center justify-center px-4 py-8"
      aria-live="polite"
      aria-label={`Mennyi ${a} szorozva ${b}?`}
    >
      <p className="font-display text-[clamp(2.75rem,14vw,4.75rem)] leading-none font-bold whitespace-nowrap tabular-nums">
        {a}
        <span className="mx-[0.18em] text-grape">×</span>
        {b}
        <span className="mx-[0.18em] text-ink/40">=</span>
        <span className="text-coral">?</span>
      </p>
    </div>
  )
}

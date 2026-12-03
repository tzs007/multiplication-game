import { cn } from '@/lib/utils'

type AnswerGridProps = {
  options: number[]
  selected: number | null
  answer: number
  onPick: (value: number) => void
}

export function AnswerGrid({ options, selected, answer, onPick }: AnswerGridProps) {
  const revealed = selected !== null
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      {options.map((o) => {
        const isAnswer = o === answer
        const isPicked = o === selected
        return (
          <button
            key={o}
            type="button"
            data-testid="answer-option"
            disabled={revealed}
            onClick={() => onPick(o)}
            className={cn(
              'min-h-20 rounded-3xl border-[3px] border-ink bg-paper font-display text-4xl font-bold text-ink tabular-nums',
              'shadow-[0_6px_0_var(--ink)] transition-[transform,box-shadow,background-color,opacity] duration-75',
              'active:translate-y-[6px] active:shadow-none disabled:active:translate-y-0',
              'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-lemon',
              revealed && isAnswer && 'bg-mint',
              revealed && isPicked && !isAnswer && 'animate-[shake_0.35s] bg-coral text-white',
              revealed && !isAnswer && !isPicked && 'opacity-45',
              revealed && isPicked && 'translate-y-[6px] shadow-none',
            )}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

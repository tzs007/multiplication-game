import { StarIcon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/atoms/icon'
import { cn } from '@/lib/utils'

export function PointsBadge({ points, className }: { points: number; className?: string }) {
  return (
    <div
      className={cn(
        'inline-flex h-11 items-center gap-1.5 rounded-full border-[3px] border-ink bg-lemon pr-4 pl-2 font-display text-xl font-bold text-ink shadow-[0_3px_0_var(--ink)]',
        className,
      )}
      aria-label={`${points} pont`}
    >
      <span className="grid size-7 place-items-center rounded-full bg-ink text-lemon">
        <Icon icon={StarIcon} size={16} strokeWidth={3} />
      </span>
      <span className="tabular-nums">{points}</span>
    </div>
  )
}

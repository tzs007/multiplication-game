import { useState } from 'react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/atoms/icon'
import { cn } from '@/lib/utils'

type PinPadProps = { title: string; error?: string; onComplete: (pin: string) => void }

const KEY =
  'grid min-h-14 place-items-center rounded-2xl border-[3px] border-ink bg-paper font-display text-2xl font-bold text-ink shadow-[0_4px_0_var(--ink)] active:translate-y-1 active:shadow-none'

export function PinPad({ title, error, onComplete }: PinPadProps) {
  const [digits, setDigits] = useState('')

  const press = (d: string) => {
    const next = (digits + d).slice(0, 4)
    if (next.length === 4) {
      setDigits('')
      onComplete(next)
    } else setDigits(next)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-center font-display text-xl font-semibold">{title}</p>
      <div className="flex gap-3" aria-label={`${digits.length} / 4 számjegy`}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn('size-5 rounded-full border-[3px] border-ink', i < digits.length ? 'bg-grape' : 'bg-paper')}
          />
        ))}
      </div>
      <p className="min-h-6 text-center text-sm font-bold text-coral-dark" role="alert">
        {error}
      </p>
      <div className="grid w-full max-w-72 grid-cols-3 gap-3">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <button key={d} type="button" className={KEY} onClick={() => press(d)}>
            {d}
          </button>
        ))}
        <span />
        <button type="button" className={KEY} onClick={() => press('0')}>
          0
        </button>
        <button
          type="button"
          className={KEY}
          onClick={() => setDigits((s) => s.slice(0, -1))}
          aria-label="Törlés"
        >
          <Icon icon={Delete02Icon} />
        </button>
      </div>
    </div>
  )
}

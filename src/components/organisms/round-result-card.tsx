import { RepeatIcon, Store01Icon } from '@hugeicons/core-free-icons'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { Icon } from '@/components/atoms/icon'

type RoundResultCardProps = { correct: number; total: number; points: number; onAgain: () => void; onShop: () => void }

function headline(correct: number, total: number) {
  if (correct === total) return 'Hibátlan kör!'
  if (correct >= total * 0.8) return 'Szuper kör!'
  if (correct >= total * 0.5) return 'Szép munka!'
  return 'Jó gyakorlás volt!'
}

export function RoundResultCard({ correct, total, points, onAgain, onShop }: RoundResultCardProps) {
  return (
    <section className="sticker flex w-full flex-col items-center gap-5 px-5 py-7 text-center">
      <h2 className="font-display text-3xl font-bold">{headline(correct, total)}</h2>
      <div className="flex w-full justify-center gap-3">
        <div className="flex-1 rounded-2xl bg-mint/30 px-2 py-3">
          <p className="font-display text-5xl font-bold tabular-nums">
            {correct}
            <span className="text-2xl text-ink/50">/{total}</span>
          </p>
          <p className="text-sm font-bold text-ink/70">jó válasz</p>
        </div>
        <div className="flex-1 rounded-2xl bg-lemon/50 px-2 py-3">
          <p className="font-display text-5xl font-bold tabular-nums">
            {points > 0 ? `+${points}` : points}
          </p>
          <p className="text-sm font-bold text-ink/70">pont</p>
        </div>
      </div>
      <div className="flex w-full flex-col gap-3">
        <ChunkyButton size="xl" color="grape" onClick={onAgain}>
          <Icon icon={RepeatIcon} size={28} />
          Új kör
        </ChunkyButton>
        <ChunkyButton size="lg" color="lemon" onClick={onShop}>
          <Icon icon={Store01Icon} size={24} />
          Bolt
        </ChunkyButton>
      </div>
    </section>
  )
}

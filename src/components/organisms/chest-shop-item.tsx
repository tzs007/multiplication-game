import { StarIcon } from '@hugeicons/core-free-icons'
import { useNavigate } from 'react-router'
import { ChestArt } from '@/components/atoms/chest-art'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { Icon } from '@/components/atoms/icon'
import { REWARDS, TIER_INFO, type Tier } from '@/lib/rewards'
import { useWalletStore } from '@/stores/wallet-store'

export function ChestShopItem({ tier }: { tier: Tier }) {
  const navigate = useNavigate()
  const points = useWalletStore((s) => s.points)
  const { name, price } = TIER_INFO[tier]
  const missing = price - points
  const rewards = REWARDS.filter((r) => r.tier === tier)

  return (
    <article className="sticker flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3">
        <ChestArt tier={tier} size={72} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl leading-tight font-bold">{name} láda</h2>
          <p className="flex items-center gap-1 font-display text-lg font-semibold text-grape">
            <Icon icon={StarIcon} size={18} strokeWidth={3} />
            {price} pont
          </p>
        </div>
      </div>
      <details className="group rounded-2xl bg-secondary px-3">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-bold">
          <span>Mi lehet benne?</span>
          <span aria-hidden className="text-xl tracking-wider">
            {rewards.map((r) => r.emoji).join('')}
          </span>
        </summary>
        <ul className="flex flex-col gap-1 pb-3">
          {rewards.map((r) => (
            <li key={r.id} className="flex gap-2">
              <span aria-hidden>{r.emoji}</span>
              {r.title}
            </li>
          ))}
          {tier !== 'legendas' && <li className="text-sm text-ink/60">10% eséllyel egy szinttel jobb nyeremény!</li>}
        </ul>
      </details>
      <ChunkyButton
        color={missing > 0 ? 'white' : 'mint'}
        size="lg"
        disabled={missing > 0}
        onClick={() => navigate(`/lada/${tier}`)}
      >
        {missing > 0 ? `Még ${missing} pont kell` : 'Megveszem'}
      </ChunkyButton>
    </article>
  )
}

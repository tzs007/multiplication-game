import type { ReactNode } from 'react'
import { CheckmarkBadge01Icon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/atoms/icon'
import { TIER_INFO, type Reward, type Tier } from '@/lib/rewards'
import { cn } from '@/lib/utils'

const TIER_BG: Record<Tier, string> = {
  bronz: 'bg-bronze',
  ezust: 'bg-silver',
  arany: 'bg-gold',
  legendas: 'bg-legend',
}

const dateFmt = new Intl.DateTimeFormat('hu-HU', { month: 'short', day: 'numeric' })

type RewardCardProps = {
  reward: Reward
  chestTier: Tier
  lucky: boolean
  wonAt: string
  redeemedAt?: string
  action?: ReactNode
}

export function RewardCard({ reward, chestTier, lucky, wonAt, redeemedAt, action }: RewardCardProps) {
  return (
    <article className={cn('sticker flex items-center gap-3 p-3', redeemedAt && 'opacity-70')}>
      <div
        className={cn(
          'grid size-14 shrink-0 place-items-center rounded-2xl border-[3px] border-ink text-3xl',
          TIER_BG[reward.tier],
        )}
        aria-hidden
      >
        {reward.emoji}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-lg leading-tight font-semibold">{reward.title}</h3>
        <p className="text-sm font-bold text-ink/60">
          {TIER_INFO[chestTier].name} ládából, {dateFmt.format(new Date(wonAt))}
        </p>
        {lucky && (
          <span className="mt-1 inline-block rounded-full border-2 border-ink bg-mint px-2 text-xs font-extrabold">
            Szerencse!
          </span>
        )}
        {redeemedAt && (
          <p className="mt-1 flex items-center gap-1 text-sm font-bold text-mint-dark">
            <Icon icon={CheckmarkBadge01Icon} size={18} />
            Beváltva {dateFmt.format(new Date(redeemedAt))}
          </p>
        )}
      </div>
      {action}
    </article>
  )
}

import { useState } from 'react'
import { Store01Icon } from '@hugeicons/core-free-icons'
import { useNavigate } from 'react-router'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { Icon } from '@/components/atoms/icon'
import { RewardCard } from '@/components/molecules/reward-card'
import { PinDialog } from '@/components/organisms/pin-dialog'
import { getReward } from '@/lib/rewards'
import { useRewardsStore, type WonReward } from '@/stores/rewards-store'

export function PrizesPage() {
  const navigate = useNavigate()
  const won = useRewardsStore((s) => s.won)
  const parentPin = useRewardsStore((s) => s.parentPin)
  const setPin = useRewardsStore((s) => s.setPin)
  const redeem = useRewardsStore((s) => s.redeem)
  const [target, setTarget] = useState<string | null>(null)

  const newestFirst = [...won].reverse()
  const pending = newestFirst.filter((w) => !w.redeemedAt)
  const redeemed = newestFirst.filter((w) => w.redeemedAt)

  const card = (w: WonReward, withAction: boolean) => {
    const reward = getReward(w.rewardId)
    if (!reward) return null
    return (
      <RewardCard
        key={w.id}
        reward={reward}
        chestTier={w.chestTier}
        lucky={w.lucky}
        wonAt={w.wonAt}
        redeemedAt={w.redeemedAt}
        action={
          withAction && (
            <ChunkyButton color="grape" className="shrink-0 px-3 text-base" onClick={() => setTarget(w.id)}>
              Beváltom
            </ChunkyButton>
          )
        }
      />
    )
  }

  return (
    <div className="flex flex-col gap-4 px-4 pt-2 pb-6">
      <h1 className="font-display text-3xl font-bold text-white">Nyereményeim</h1>

      {won.length === 0 ? (
        <section className="sticker flex flex-col items-center gap-4 p-6 text-center">
          <span className="text-6xl" aria-hidden>
            🎁
          </span>
          <p className="font-display text-xl font-semibold">Még nincs nyereményed.</p>
          <p className="text-ink/70">Gyűjts pontot a játékkal, és nyiss ládát a boltban!</p>
          <ChunkyButton color="lemon" size="lg" className="w-full" onClick={() => navigate('/bolt')}>
            <Icon icon={Store01Icon} />
            Irány a bolt
          </ChunkyButton>
        </section>
      ) : (
        <>
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold text-white">Beváltásra vár ({pending.length})</h2>
            {pending.length === 0 && <p className="text-white/70">Minden nyereményed be van váltva.</p>}
            {pending.map((w) => card(w, true))}
          </section>
          {redeemed.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-display text-xl font-semibold text-white">Beváltva ({redeemed.length})</h2>
              {redeemed.map((w) => card(w, false))}
            </section>
          )}
        </>
      )}

      <PinDialog
        open={target !== null}
        onOpenChange={(o) => !o && setTarget(null)}
        mode={parentPin ? 'verify' : 'set'}
        onSubmit={(pin) => {
          if (!target) return false
          if (!parentPin && !setPin(pin)) return false
          return redeem(target, pin)
        }}
      />
    </div>
  )
}

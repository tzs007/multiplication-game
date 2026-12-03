import { Fire03Icon, GiftIcon, PlayIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ChestArt } from '@/components/atoms/chest-art'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { Icon } from '@/components/atoms/icon'
import { TablePicker } from '@/components/molecules/table-picker'
import { TIER_INFO, TIERS } from '@/lib/rewards'
import { computeStreaks, localDateKey } from '@/lib/streak'
import { useGameStore } from '@/stores/game-store'
import { useSettingsStore } from '@/stores/settings-store'
import { useStatsStore } from '@/stores/stats-store'
import { useWalletStore } from '@/stores/wallet-store'

export function StartPage() {
  const navigate = useNavigate()
  const tables = useSettingsStore((s) => s.tables)
  const toggleTable = useSettingsStore((s) => s.toggleTable)
  const setAllTables = useSettingsStore((s) => s.setAllTables)
  const practiceDays = useStatsStore((s) => s.practiceDays)
  const points = useWalletStore((s) => s.points)
  const startRound = useGameStore((s) => s.startRound)

  const [today] = useState(() => localDateKey(new Date()))
  const { current } = computeStreaks(practiceDays, today)
  const goal = TIERS.find((t) => TIER_INFO[t].price > points)
  const affordable = [...TIERS].reverse().find((t) => TIER_INFO[t].price <= points)

  const play = () => {
    startRound()
    navigate('/jatek')
  }

  return (
    <div className="flex flex-col gap-5 px-4 pt-2 pb-6">
      <section className="sticker flex items-center gap-3 p-4">
        <ChestArt tier={affordable ?? goal ?? 'legendas'} size={64} className="shrink-0" />
        <div className="min-w-0 flex-1">
          {affordable ? (
            <p className="font-display text-xl leading-tight font-semibold">
              Nyitható egy {TIER_INFO[affordable].name.toLowerCase()} láda!
            </p>
          ) : (
            <p className="font-display text-xl leading-tight font-semibold">Gyűjts pontot ládára!</p>
          )}
          {goal && (
            <>
              <p className="mt-0.5 text-sm font-bold text-ink/70">
                {TIER_INFO[goal].name} láda: még {TIER_INFO[goal].price - points} pont
              </p>
              <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-ink bg-secondary">
                <div
                  className="h-full bg-mint"
                  style={{ width: `${Math.min(100, (points / TIER_INFO[goal].price) * 100)}%` }}
                />
              </div>
            </>
          )}
        </div>
      </section>

      <div className="flex items-center gap-2 font-display text-lg font-semibold text-white">
        <Icon icon={Fire03Icon} className={current > 0 ? 'text-coral' : 'text-white/50'} />
        {current > 0 ? `${current} napos sorozat — gyakorolj ma is!` : 'Kezdj ma egy új sorozatot!'}
      </div>

      <section className="sticker p-4">
        <TablePicker selected={tables} onToggle={toggleTable} onAll={setAllTables} />
      </section>

      <ChunkyButton size="xl" color="lemon" onClick={play} className="text-3xl">
        <Icon icon={PlayIcon} size={30} strokeWidth={2.6} />
        Játék!
      </ChunkyButton>
      <ChunkyButton size="md" color="white" onClick={() => navigate('/nyeremenyek')}>
        <Icon icon={GiftIcon} />
        Nyereményeim
      </ChunkyButton>
    </div>
  )
}

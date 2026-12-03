import { useState } from 'react'
import { CheckmarkCircle02Icon, Fire03Icon, StarIcon, Target01Icon } from '@hugeicons/core-free-icons'
import { StatTile } from '@/components/molecules/stat-tile'
import { MistakesList } from '@/components/organisms/mistakes-list'
import { TableAccuracyChart } from '@/components/organisms/table-accuracy-chart'
import { summarize, tableAccuracy, topMistakes } from '@/lib/stats'
import { computeStreaks, localDateKey } from '@/lib/streak'
import { useStatsStore } from '@/stores/stats-store'

export function StatsPage() {
  const facts = useStatsStore((s) => s.facts)
  const pointsEarned = useStatsStore((s) => s.pointsEarned)
  const practiceDays = useStatsStore((s) => s.practiceDays)
  const [today] = useState(() => localDateKey(new Date()))

  const { total, accuracy } = summarize(facts)
  const streak = computeStreaks(practiceDays, today)

  return (
    <div className="flex flex-col gap-4 px-4 pt-2 pb-6">
      <h1 className="font-display text-3xl font-bold text-white">Statisztika</h1>
      <div className="grid grid-cols-2 gap-3">
        <StatTile icon={CheckmarkCircle02Icon} accent="bg-sky" label="összes válasz" value={String(total)} />
        <StatTile
          icon={Target01Icon}
          accent="bg-mint"
          label="találati arány"
          value={accuracy === null ? '—' : `${Math.round(accuracy * 100)}%`}
        />
        <StatTile icon={StarIcon} accent="bg-lemon" label="összes szerzett pont" value={String(pointsEarned)} />
        <StatTile
          icon={Fire03Icon}
          accent="bg-coral"
          label="napos sorozat"
          value={String(streak.current)}
          sub={`Leghosszabb: ${streak.longest} nap`}
        />
      </div>
      <TableAccuracyChart data={tableAccuracy(facts)} />
      <MistakesList items={topMistakes(facts)} />
    </div>
  )
}

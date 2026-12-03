import { Icon, type IconData } from '@/components/atoms/icon'

type StatTileProps = { label: string; value: string; sub?: string; icon: IconData; accent: string }

export function StatTile({ label, value, sub, icon, accent }: StatTileProps) {
  return (
    <div className="sticker flex flex-col gap-1 p-3">
      <span className={`grid size-9 place-items-center rounded-xl border-[3px] border-ink ${accent}`}>
        <Icon icon={icon} size={18} strokeWidth={2.6} />
      </span>
      <p className="mt-1 font-display text-3xl leading-none font-bold tabular-nums">{value}</p>
      <p className="text-sm leading-tight font-bold text-ink/70">{label}</p>
      {sub && <p className="text-xs font-bold text-ink/50">{sub}</p>}
    </div>
  )
}

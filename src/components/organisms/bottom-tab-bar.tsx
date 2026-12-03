import { ChartHistogramIcon, GridTableIcon, Home01Icon, Store01Icon } from '@hugeicons/core-free-icons'
import { NavLink } from 'react-router'
import { Icon, type IconData } from '@/components/atoms/icon'
import { cn } from '@/lib/utils'

const TABS: { to: string; label: string; icon: IconData }[] = [
  { to: '/', label: 'Kezdő', icon: Home01Icon },
  { to: '/bolt', label: 'Bolt', icon: Store01Icon },
  { to: '/tabla', label: 'Tábla', icon: GridTableIcon },
  { to: '/statisztika', label: 'Statisztika', icon: ChartHistogramIcon },
]

export function BottomTabBar() {
  return (
    <nav className="shrink-0 border-t-[3px] border-ink bg-paper pb-safe" aria-label="Fő menü">
      <ul className="grid grid-cols-4 gap-1 px-2 py-2">
        {TABS.map((t) => (
          <li key={t.to}>
            <NavLink
              to={t.to}
              end={t.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl border-[3px] text-xs font-bold text-ink/70 transition-colors',
                  isActive ? 'border-ink bg-lemon text-ink' : 'border-transparent',
                )
              }
            >
              <Icon icon={t.icon} size={24} />
              <span>{t.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

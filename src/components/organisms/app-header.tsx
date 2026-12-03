import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { useNavigate } from 'react-router'
import { Icon } from '@/components/atoms/icon'
import { PointsBadge } from '@/components/atoms/points-badge'
import { useWalletStore } from '@/stores/wallet-store'

type AppHeaderProps = { back?: boolean; onBack?: () => void; title?: string }

export function AppHeader({ back = false, onBack, title }: AppHeaderProps) {
  const points = useWalletStore((s) => s.points)
  const navigate = useNavigate()

  const goBack = () => {
    onBack?.()
    // history.state.idx is set by react-router; 0 means this is the first entry
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1)
    else navigate('/', { replace: true })
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 px-4">
      {back ? (
        <button
          type="button"
          onClick={goBack}
          className="grid size-12 place-items-center rounded-2xl border-[3px] border-ink bg-paper text-ink shadow-[0_3px_0_var(--ink)] active:translate-y-[3px] active:shadow-none"
          aria-label="Vissza"
        >
          <Icon icon={ArrowLeft01Icon} size={26} strokeWidth={3} />
        </button>
      ) : (
        <div className="font-display text-2xl leading-none font-bold tracking-tight text-white">
          Szorzó<span className="text-lemon">×</span>mester
        </div>
      )}
      {title && <h1 className="min-w-0 flex-1 truncate font-display text-xl font-semibold text-white">{title}</h1>}
      <PointsBadge points={points} />
    </header>
  )
}

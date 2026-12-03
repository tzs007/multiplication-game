import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { AppHeader } from '@/components/organisms/app-header'
import { ChestOpener } from '@/components/organisms/chest-opener'
import { FocusLayout } from '@/components/templates/focus-layout'
import { isTier, TIER_INFO } from '@/lib/rewards'
import { useRewardsStore } from '@/stores/rewards-store'
import { useWalletStore } from '@/stores/wallet-store'

export function ChestPage() {
  const { tier } = useParams()
  const navigate = useNavigate()
  const points = useWalletStore((s) => s.points)
  const openChest = useRewardsStore((s) => s.openChest)
  const [started, setStarted] = useState(false)

  if (!tier || !isTier(tier)) return <Navigate to="/bolt" replace />
  // Not enough points (e.g. refresh after opening): back to the shop, no new draw.
  if (!started && points < TIER_INFO[tier].price) return <Navigate to="/bolt" replace />

  return (
    <FocusLayout header={<AppHeader back title={`${TIER_INFO[tier].name} láda`} />}>
      <ChestOpener
        tier={tier}
        onOpen={() => {
          setStarted(true)
          return openChest(tier)
        }}
        onDone={() => navigate('/nyeremenyek', { replace: true })}
      />
    </FocusLayout>
  )
}

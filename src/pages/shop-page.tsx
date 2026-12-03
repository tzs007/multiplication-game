import { GiftIcon } from '@hugeicons/core-free-icons'
import { useNavigate } from 'react-router'
import { ChunkyButton } from '@/components/atoms/chunky-button'
import { Icon } from '@/components/atoms/icon'
import { ChestShopItem } from '@/components/organisms/chest-shop-item'
import { TIERS } from '@/lib/rewards'

export function ShopPage() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col gap-4 px-4 pt-2 pb-6">
      <div className="flex items-center justify-between gap-2">
        <h1 className="font-display text-3xl font-bold text-white">Bolt</h1>
        <ChunkyButton color="white" onClick={() => navigate('/nyeremenyek')}>
          <Icon icon={GiftIcon} />
          Nyereményeim
        </ChunkyButton>
      </div>
      {TIERS.map((t) => (
        <ChestShopItem key={t} tier={t} />
      ))}
    </div>
  )
}

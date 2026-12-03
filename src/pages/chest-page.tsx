import { AppHeader } from '@/components/organisms/app-header'
import { FocusLayout } from '@/components/templates/focus-layout'

export function ChestPage() {
  return (
    <FocusLayout header={<AppHeader back />}>
      <h1 className="p-4 font-display text-3xl font-bold">Láda</h1>
    </FocusLayout>
  )
}

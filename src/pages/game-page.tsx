import { AppHeader } from '@/components/organisms/app-header'
import { FocusLayout } from '@/components/templates/focus-layout'

export function GamePage() {
  return (
    <FocusLayout header={<AppHeader back />}>
      <h1 className="p-4 font-display text-3xl font-bold">Játék</h1>
    </FocusLayout>
  )
}

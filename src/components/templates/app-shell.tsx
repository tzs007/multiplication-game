import type { ReactNode } from 'react'
import { PhoneFrame } from '@/components/templates/phone-frame'

type AppShellProps = { header: ReactNode; tabBar: ReactNode; children: ReactNode }

export function AppShell({ header, tabBar, children }: AppShellProps) {
  return (
    <PhoneFrame>
      {header}
      <main data-scroll className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
        {children}
      </main>
      {tabBar}
    </PhoneFrame>
  )
}

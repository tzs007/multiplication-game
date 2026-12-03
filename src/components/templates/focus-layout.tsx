import type { ReactNode } from 'react'
import { PhoneFrame } from '@/components/templates/phone-frame'

type FocusLayoutProps = { header: ReactNode; children: ReactNode }

/** Layout without the tab bar — game and chest screens. */
export function FocusLayout({ header, children }: FocusLayoutProps) {
  return (
    <PhoneFrame>
      {header}
      <main data-scroll className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto pb-safe">
        {children}
      </main>
    </PhoneFrame>
  )
}

import type { ReactNode } from 'react'

/** Full-height mobile column; on desktop a centered ~480px "phone" on a decorated backdrop. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh justify-center sm:items-center sm:p-6">
      <div className="bg-playfield relative flex h-full w-full max-w-[480px] flex-col overflow-hidden pt-safe sm:h-[min(100%,920px)] sm:rounded-[2.75rem] sm:border-4 sm:border-ink sm:pt-0 sm:shadow-[0_10px_0_var(--ink)]">
        {children}
      </div>
    </div>
  )
}

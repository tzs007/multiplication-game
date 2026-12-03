import { RouterProvider } from 'react-router/dom'
import { Toaster } from '@/components/ui/sonner'
import { router } from '@/router'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        position="top-center"
        offset={{ top: 'calc(env(safe-area-inset-top) + 72px)' }}
        mobileOffset={{ top: 'calc(env(safe-area-inset-top) + 72px)', left: 16, right: 16 }}
        toastOptions={{
          classNames: {
            toast: '!rounded-2xl !border-[3px] !border-ink !text-ink !shadow-[0_4px_0_var(--ink)]',
            success: '!bg-mint',
            default: '!bg-paper',
            title: '!font-display !text-lg !font-semibold',
            description: '!text-base !font-bold !text-ink/80',
            icon: '!text-ink',
          },
        }}
      />
    </>
  )
}

export default App

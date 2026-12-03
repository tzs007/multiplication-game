import { RouterProvider } from 'react-router/dom'
import { Toaster } from '@/components/ui/sonner'
import { router } from '@/router'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-center" offset={{ top: 'calc(env(safe-area-inset-top) + 72px)' }} mobileOffset={{ top: 'calc(env(safe-area-inset-top) + 72px)' }} />
    </>
  )
}

export default App

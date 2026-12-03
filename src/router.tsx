import { createBrowserRouter, Navigate } from 'react-router'
import { ChestPage } from '@/pages/chest-page'
import { GamePage } from '@/pages/game-page'
import { ShellLayout } from '@/pages/shell-layout'
import { PrizesPage } from '@/pages/prizes-page'
import { ShopPage } from '@/pages/shop-page'
import { StartPage } from '@/pages/start-page'
import { StatsPage } from '@/pages/stats-page'
import { TablePage } from '@/pages/table-page'

export const router = createBrowserRouter([
  {
    element: <ShellLayout />,
    children: [
      { path: '/', element: <StartPage /> },
      { path: '/bolt', element: <ShopPage /> },
      { path: '/tabla', element: <TablePage /> },
      { path: '/statisztika', element: <StatsPage /> },
      { path: '/nyeremenyek', element: <PrizesPage /> },
    ],
  },
  { path: '/jatek', element: <GamePage /> },
  { path: '/lada/:tier', element: <ChestPage /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

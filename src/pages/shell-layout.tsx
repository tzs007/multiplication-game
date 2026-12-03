import { Outlet } from 'react-router'
import { AppHeader } from '@/components/organisms/app-header'
import { BottomTabBar } from '@/components/organisms/bottom-tab-bar'
import { AppShell } from '@/components/templates/app-shell'

export function ShellLayout() {
  return (
    <AppShell header={<AppHeader />} tabBar={<BottomTabBar />}>
      <Outlet />
    </AppShell>
  )
}

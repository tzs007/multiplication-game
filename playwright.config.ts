import { defineConfig, devices } from '@playwright/test'

const mobile = (width: number, height: number) => ({
  ...devices['Pixel 7'],
  viewport: { width, height },
  isMobile: true,
  hasTouch: true,
})

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173', browserName: 'chromium' },
  projects: [
    { name: 'm360', use: mobile(360, 640) },
    { name: 'm390', use: mobile(390, 844) },
    { name: 'm430', use: mobile(430, 932) },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    port: 4173,
    reuseExistingServer: !process.env.CI,
  },
})

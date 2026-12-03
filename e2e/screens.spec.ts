import { expect, test, type Page } from '@playwright/test'

const routes = ['/', '/jatek', '/bolt', '/lada/bronz', '/tabla', '/statisztika', '/nyeremenyek']
const noVerticalScroll = ['/jatek', '/tabla']

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('szorzo-wallet', JSON.stringify({ state: { points: 120 }, version: 1 }))
  })
})

/** Document and the app's own scroll container ([data-scroll]). */
async function metrics(page: Page) {
  return page.evaluate(() => {
    const el = document.querySelector<HTMLElement>('[data-scroll]')!
    return {
      docW: document.documentElement.scrollWidth,
      docH: document.documentElement.scrollHeight,
      w: innerWidth,
      h: innerHeight,
      innerSW: el.scrollWidth,
      innerCW: el.clientWidth,
      innerSH: el.scrollHeight,
      innerCH: el.clientHeight,
    }
  })
}

for (const route of routes) {
  test(`screen ${route}`, async ({ page }, info) => {
    await page.goto(route)
    await page.waitForTimeout(500)
    const m = await metrics(page)
    expect(m.docW).toBeLessThanOrEqual(m.w)
    expect(m.docH).toBeLessThanOrEqual(m.h)
    expect(m.innerSW).toBeLessThanOrEqual(m.innerCW)
    if (noVerticalScroll.includes(route)) expect(m.innerSH).toBeLessThanOrEqual(m.innerCH)
    const name = route === '/' ? '_root' : route.replaceAll('/', '_')
    await page.screenshot({ path: `test-results/screens/${info.project.name}${name}.png` })
  })
}

test('answer buttons are at least 64px tall', async ({ page }) => {
  await page.goto('/jatek')
  const options = await page.getByTestId('answer-option').all()
  expect(options).toHaveLength(4)
  for (const b of options) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(64)
})

test('game result card fits without scrolling', async ({ page }) => {
  await page.goto('/jatek')
  for (let i = 0; i < 10; i++) {
    await page.getByTestId('answer-option').first().click()
    await page.waitForTimeout(1000)
  }
  await expect(page.getByRole('button', { name: 'Új kör' })).toBeVisible()
  const m = await metrics(page)
  expect(m.innerSH).toBeLessThanOrEqual(m.innerCH)
})

for (const route of ['/', '/bolt', '/nyeremenyek', '/statisztika', '/tabla']) {
  test(`touch targets ≥ 48px on ${route}`, async ({ page }) => {
    await page.goto(route)
    await page.waitForTimeout(300)
    for (const el of await page.locator('button:visible, a:visible').all()) {
      if (await el.evaluate((n) => !!n.closest('[data-small-ok]'))) continue
      const box = (await el.boundingBox())!
      expect(box.height, await el.evaluate((n) => n.outerHTML.slice(0, 120))).toBeGreaterThanOrEqual(48)
    }
  })
}

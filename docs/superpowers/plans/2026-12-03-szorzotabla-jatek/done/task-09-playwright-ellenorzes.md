### Task 9: Playwright képernyő-ellenőrzés és javítások

**Files:**
- Create: `playwright.config.ts`, `e2e/screens.spec.ts`
- Modify: `.gitignore` (`test-results/`, `playwright-report/`), bármely komponens, amit a futás hibásnak mutat
- Modify: `vite.config.ts` Vitest `include` csak `src/**` (hogy a Vitest ne fusson az `e2e/`-re); `.oxlintrc.json` ha kell

**Interfaces:**
- Consumes: az összes útvonal (Task 5–8), store-kulcsok (Task 4).

**Konfiguráció:** `webServer: { command: 'npm run build && npm run preview -- --port 4173', port: 4173 }`; projektek: `m360` (360×640), `m390` (390×844), `m430` (430×932) `hasTouch: true, isMobile: true`, és `desktop` (1280×800). Chromium.

- [ ] **Step 1: Teszt** — `e2e/screens.spec.ts`:

```ts
const routes = ['/', '/jatek', '/bolt', '/lada/bronz', '/tabla', '/statisztika', '/nyeremenyek']
const noVerticalScroll = ['/jatek', '/tabla']
for (const route of routes) {
  test(`screen ${route}`, async ({ page }, info) => {
    await page.addInitScript(() => {
      localStorage.setItem('szorzo-wallet', JSON.stringify({ state: { points: 120 }, version: 1 }))
    })
    await page.goto(route)
    await page.waitForTimeout(400)
    const m = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight,
      w: innerWidth, h: innerHeight,
    }))
    expect(m.sw).toBeLessThanOrEqual(m.w)
    if (noVerticalScroll.includes(route)) expect(m.sh).toBeLessThanOrEqual(m.h)
    await page.screenshot({ path: `test-results/screens/${info.project.name}${route.replaceAll('/', '_') || '_root'}.png` })
  })
}
test('answer buttons are at least 64px tall', async ({ page }) => {
  await page.goto('/jatek')
  for (const b of await page.getByTestId('answer-option').all())
    expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(64)
})
for (const route of ['/', '/bolt', '/nyeremenyek', '/statisztika']) {
  test(`touch targets ≥ 48px on ${route}`, async ({ page }) => {
    await page.goto(route)
    for (const el of await page.locator('button:visible, a:visible').all()) {
      if (await el.evaluate((n) => !!n.closest('[data-small-ok]'))) continue
      expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(48)
    }
  })
}
```
  (Az `AnswerGrid` gombjai `data-testid="answer-option"`-t kapnak; a szorzótábla cellái — amelyek 360 px-en fizikailag nem lehetnek 48 px-esek — `data-small-ok` konténerben vannak.)

- [ ] **Step 2:** `npx playwright install chromium && npm run test:e2e` → hibák listája.

- [ ] **Step 3: Javítások** a talált túlcsordulásokra / méretekre; minden screenshotot megnézni (Read tool) mind a 4 szélességen — a vizuális hibákat (levágott szöveg, rossz igazítás, desktop oszlop) is javítani.

- [ ] **Step 4:** `npm run build && npm run lint && npm test && npm run test:e2e` → mind zöld.

- [ ] **Step 5: Commit** (task fájl → `done/`)
  `git commit -m "test(e2e): képernyő-ellenőrzés mobil és desktop szélességen"`

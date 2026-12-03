### Task 1: Alapozás — függőségek, Vitest, téma, PWA-light

**Files:**
- Modify: `package.json`, `components.json` (`iconLibrary: "hugeicons"`), `vite.config.ts` (Vitest `test` blokk), `index.html`, `src/index.css`
- Create: `src/components/ui/sonner.tsx`, `src/components/ui/dialog.tsx` (shadcn CLI), `public/manifest.webmanifest`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png`, `src/lib/smoke.test.ts` (Task 2-ben törölhető)
- Remove: `lucide-react`, `@fontsource-variable/geist`

**Interfaces:**
- Produces: Tailwind színtokenek: `--color-grape` (lila alap), `--color-grape-dark`, `--color-lemon`, `--color-mint`, `--color-coral`, `--color-sky`, plusz `-dark` párjaik a gombárnyékhoz; `font-display` (Fredoka) és `font-sans` (body) utility; `npm test` (vitest run).

- [ ] **Step 1: Branch**
  `git switch -c feat/szorzotabla-jatek`

- [ ] **Step 2: Függőségek**
  `npm i react-router motion canvas-confetti @hugeicons/react @hugeicons/core-free-icons @fontsource-variable/fredoka @fontsource-variable/nunito`
  `npm i -D vitest happy-dom @types/canvas-confetti @playwright/test`
  `npm rm lucide-react @fontsource-variable/geist`
  `npx shadcn@latest add sonner dialog` (ha a sonner `next-themes`-t húz be, a `theme` propot fixen `"light"`-ra állítjuk és a `next-themes` importot kivesszük).
  `package.json` scriptek: `"test": "vitest run"`, `"test:e2e": "playwright test"`.

- [ ] **Step 3: Smoke teszt** — `src/lib/smoke.test.ts`: `expect(1 + 1).toBe(2)`. Vitest config a `vite.config.ts`-ben: `test: { environment: 'happy-dom', include: ['src/**/*.test.ts'] }` (`/// <reference types="vitest/config" />`).
  Run: `npm test` → Expected: 1 passed.

- [ ] **Step 4: `index.html`**
  `lang="hu"`, `<title>Szorzómester</title>`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, `theme-color` = lila alap, `apple-mobile-web-app-capable=yes`, `mobile-web-app-capable=yes`, `apple-mobile-web-app-status-bar-style=black-translucent`, `<link rel="manifest" href="/manifest.webmanifest">`, `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`.

- [ ] **Step 5: Manifest + ikonok**
  `manifest.webmanifest`: `name: "Szorzómester"`, `short_name: "Szorzó"`, `start_url: "/"`, `display: "standalone"`, `orientation: "portrait"`, lila `background_color`/`theme_color`, 192/512 PNG ikonok (512 `purpose: "any maskable"`). Az ikonokat egy SVG-ből (lila háttér, sárga „×”) generáljuk egy egyszeri scripttel (pl. Playwright screenshot vagy `sips`), a scriptet nem commitoljuk.

- [ ] **Step 6: Téma `src/index.css`-ben** (frontend-design skill alapján)
  - Fredoka + Nunito import; `--font-display: 'Fredoka Variable'`, `--font-sans: 'Nunito Variable'`.
  - Paletta oklch-ban, a shadcn tokenek (`--primary` = grape, `--background` = világos lila-fehér, `--destructive` = coral, `--radius` ≈ 1rem) ehhez igazítva; `.dark` blokk törölhető.
  - `html, body, #root { height: 100%; }`, `body { overscroll-behavior: none; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }`, desktop háttér díszítés (pl. lila mintás radial-gradient/pöttyök) a `body`-n.
  - Utility: `.pb-safe`/`.pt-safe` → `env(safe-area-inset-bottom/top)`.

- [ ] **Step 7: Ellenőrzés**
  Run: `npm run build && npm run lint && npm test` → mindhárom hiba nélkül. (A régi `home-page` még a `game-store`-t használja; ez a Task 4–5-ben cserélődik.)

- [ ] **Step 8: Commit** (a task fájl `git mv`-vel a `done/`-ba)
  `git commit -m "chore: függőségek, Vitest, téma és PWA manifest"`

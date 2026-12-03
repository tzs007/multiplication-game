### Task 8: Szorzótábla és statisztika képernyő

**Files:**
- Create: `src/components/molecules/stat-tile.tsx`, `src/components/organisms/{multiplication-grid,table-accuracy-chart,mistakes-list}.tsx`
- Modify: `src/pages/{table,stats}-page.tsx`

**Interfaces:**
- Consumes: `useStatsStore`, `summarize`, `tableAccuracy`, `topMistakes`, `computeStreaks`, `localDateKey`, `Icon`.
- Produces:
  - `MultiplicationGrid()` — 11×11 CSS grid (fejléc sor/oszlop 1–10 + 100 cella); tap egy cellára → kijelölt `(r, c)`: a sor és oszlop fejléc kiemelve, a sor/oszlop halványan árnyékolva, a cella nagyítva; alatta kijelző „7 × 8 = 56”. Négyzetes cellák `aspect-square`, a rács szélessége `min(100%, …)` úgy, hogy 360 px-en (padding után ~328 px → ~29 px/cella) kiférjen görgetés nélkül; számok `tabular-nums`, kis méretnél 11–12 px.
  - `StatTile({ label: string; value: string; icon })`.
  - `TableAccuracyChart({ data: ReturnType<typeof tableAccuracy> })` — dataviz skill alapján: 10 vízszintes sáv (1–10), a hossz a %-ot mutatja, adat nélküli táblánál „—”; a sáv színe egy skálán (coral → lemon → mint), a % szöveggel is kiírva (nem csak szín).
  - `MistakesList({ items: ReturnType<typeof topMistakes> })` — top 5 „7 × 8 = 56 · 3 hiba”; üresen: „Még nincs elrontott feladat — szép!”.

**Viselkedés:**
- `/tabla`: cím + `MultiplicationGrid`, görgetés nélkül 360×640-en.
- `/statisztika`: 2×2 `StatTile` (összes válasz, találati %, összes szerzett pont, aktuális/leghosszabb sorozat), `TableAccuracyChart`, `MistakesList`. Üres állapotban is értelmes (0, „—”).

- [ ] **Step 1: Implementáció.**

- [ ] **Step 2: Ellenőrzés**
  Run: `npm run build && npm run lint && npm test` → zöld.
  Playwright 360×640: `/tabla` `scrollWidth <= innerWidth` és `scrollHeight <= innerHeight`; cellára tap kiemeli a fejléceket. `/statisztika` néhány lejátszott kör után valós adatot mutat.

- [ ] **Step 3: Commit** (task fájl → `done/`)
  `git commit -m "feat: szorzótábla és statisztika képernyő"`

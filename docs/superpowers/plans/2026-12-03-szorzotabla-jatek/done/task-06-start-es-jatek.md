### Task 6: Startképernyő és játék

**Files:**
- Create: `src/components/molecules/{question-display,answer-grid,table-picker}.tsx`, `src/components/organisms/round-result-card.tsx`
- Modify: `src/pages/start-page.tsx`, `src/pages/game-page.tsx`

**Interfaces:**
- Consumes: `useGameStore`, `ROUND_LENGTH`, `FEEDBACK_MS`, `useSettingsStore`, `useStatsStore`, `computeStreaks`, `localDateKey`, `PRAISES`, `ENCOURAGEMENTS`, `randomMessage`, `ChunkyButton`, `ProgressDots`, `Icon`.
- Produces:
  - `QuestionDisplay({ a: number; b: number })` — nagy Fredoka számok (`a × b = ?`), 360 px-en is egy sorban.
  - `AnswerGrid({ options: number[]; selected: number | null; answer: number; onPick: (v: number) => void })` — 2×2 rács, gombok ≥ 64 px magasak; ha `selected !== null`: a választott zöld (mint) ha jó, piros (coral) ha rossz, a helyes mindig zöld kiemelést kap, minden gomb `disabled`.
  - `TablePicker({ selected: number[]; onToggle: (n: number) => void; onAll: () => void })` — 1–10 kerek kapcsolók (5×2), „Mind” gomb.
  - `RoundResultCard({ correct: number; total: number; points: number; onAgain: () => void; onShop: () => void })`.

**Viselkedés:**
- Start (`/`): üdvözlés, aktuális sorozat („🔥 N napos sorozat”), `TablePicker`, nagy „Játék!” gomb → `startRound()` + `navigate('/jatek')`; link a Nyereményeimre.
- Játék (`/jatek`): ha `status === 'idle'` mountkor → `startRound()` (közvetlen URL/frissítés is működjön). Felül `ProgressDots`, középen `QuestionDisplay`, alul `AnswerGrid` (hüvelykujj-zóna). Tap → `answer(v)`; ha nem `null`: toast — jó: `randomMessage(PRAISES)` + `+N pont`; rossz: `randomMessage(ENCOURAGEMENTS)` + „A helyes: a × b = c” (+ a pontlevonás, ha van). `FEEDBACK_MS` után `next()`. A timer unmountkor törlődik. `finished` → `RoundResultCard` („Új kör” → `startRound()`, „Bolt” → `/bolt`). Kilépéskor (`FocusLayout` vissza) a kör `reset()`-elődik.
- Toast: `toast.success` / `toast(…)` rövid `duration` (~1500 ms), hogy ne takarja a következő feladatot; felül középen.
- Teljes `/jatek` nézet görgetés nélkül 360×640-en.

- [ ] **Step 1: Komponensek és oldalak implementálása.**

- [ ] **Step 2: Ellenőrzés**
  Run: `npm run build && npm run lint && npm test` → zöld.
  Playwright (webapp-testing skill) 360×640 és 390×844: start → csak a 9-es tábla → Játék → 10 válasz → eredménykártya; `document.scrollingElement.scrollHeight <= innerHeight` a játék közben; dupla gyors tap csak egy toastot ad; a pontszám-badge nő a jó válaszokkal.

- [ ] **Step 3: Commit** (task fájl → `done/`)
  `git commit -m "feat: startképernyő és játékkör"`

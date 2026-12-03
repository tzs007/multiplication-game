# Szorzótábla gyakorló játék — megvalósítási terv

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mobile-first, statikus React SPA, amelyben egy 12 éves szorzótáblát gyakorol, pontot gyűjt, ládákat nyit, és a nyereményeit a szülő PIN-nel váltja be.

**Architecture:** A teljes játéklogika tiszta függvényekben él a `src/lib/`-ben (Vitesttel tesztelve, injektálható `Rng`-vel). Az állapotot öt Zustand store tartja (négy `persist`-tel `localStorage`-ban). A UI atomic design szerint épül; a képernyők React Router útvonalak, a ládanyitó Motion + canvas-confetti.

**Tech Stack:** Vite 8, React 19, TypeScript 7, Tailwind v4, shadcn (radix-nova) + sonner, Zustand 5, react-router, motion, canvas-confetti, @hugeicons/react + @hugeicons/core-free-icons, @fontsource-variable/fredoka, Vitest (+happy-dom), Playwright.

**Spec:** `docs/superpowers/specs/2026-12-03-szorzotabla-jatek-design.md`

**Taskfájlok:** `docs/superpowers/plans/2026-12-03-szorzotabla-jatek/task-NN-*.md`. Kész task fájlja → `docs/superpowers/plans/2026-12-03-szorzotabla-jatek/done/` (`git mv`, a task commitjával együtt).

**Branch:** `feat/szorzotabla-jatek` (a `main`-ről leágazva, Task 1 előtt).

## Global Constraints

- Statikus SPA: nincs SSR, API route, szerveroldali kód; `npm run build` → `dist/`.
- Minden tartós állapot `localStorage`-ban, Zustand `persist`-tel; store-kulcsok: `szorzo-wallet`, `szorzo-stats`, `szorzo-rewards`, `szorzo-settings`.
- Atomic design: atom ↛ molecule ↛ organism ↛ template ↛ page irányban nincs felfelé import; store-t csak `pages/` és organism olvas; `@/` alias; kebab-case fájlnév, PascalCase komponens; store-ból egyedi slice-ot szelektálunk.
- Minden UI-szöveg magyarul.
- Mobil: `100dvh`, `env(safe-area-inset-*)`, érintési cél ≥ 48 px, válaszgomb ≥ 64 px magas, `touch-action: manipulation`, `viewport-fit=cover`, nincs hover-függő funkció.
- Elsődleges szélesség 360–430 px; desktopon max ~480 px széles középső oszlop díszített háttérrel.
- `/jatek` és `/tabla` képernyőn nincs függőleges görgetés 360×640-en sem; semmi nem lóg ki vízszintesen egyik képernyőn sem.
- Paletta: lila alap, citromsárga, mentazöld, korall. Display font: Fredoka; vastag, alsó árnyékos „nyomható” gombok.
- Ikonok kizárólag HugeIcons (`lucide-react` eltávolítva).
- Pontozás az ELSŐ tényező (`a`) alapján: 1–3 → +2/−2; 4–6 → +3/−1; 7–9 → +4/0; 10 → +2/−2. Pontszám nem megy 0 alá.
- Ládaárak: Bronz 50 · Ezüst 150 · Arany 400 · Legendás 1000.
- Hangok és service worker nincsenek.

## Review Focus

1. **Dupla tap a válaszon** a ~900 ms visszajelzés alatt — csak az első számít, a pont egyszer íródik jóvá (Task 4 teszt: `answer twice is ignored`).
2. **Ládaoldal frissítése / vissza / közvetlen URL** — nyitás után frissítve nincs új sorsolás és nincs második levonás; elég pont nélkül vagy ismeretlen `:tier`-rel a `/bolt`-ra kerül (Task 4 teszt: `openChest without enough points changes nothing`; Task 7 kézi ellenőrzés).
3. **Kevés feladatból álló feladattér** (pl. csak az 1-es tábla) — 1×1-nél is 4 különböző, pozitív opció jön (Task 2 teszt: `every fact 1..10 × 1..10 yields 4 unique positive options`).
4. **Utolsó tábla kikapcsolása a startképernyőn** — nem lehet üres a kiválasztás (Task 4 teszt: `toggleTable never empties the selection`).
5. **Éjfél körüli gyakorlás** — a napi sorozat helyi dátum szerint számol, nem UTC szerint, és a tegnapi gyakorlás még nem töri meg az aktuális sorozatot (Task 3 tesztek: `localDateKey uses local time`, `streak survives until today ends`).

## Fájlszerkezet

```
src/
  lib/
    random.ts          Rng típus, randomInt, shuffle, pickOne
    facts.ts           factKey / parseFactKey
    scoring.ts         pointsFor(a, correct)
    question.ts        generateOptions, pickFact, createQuestion
    rewards.ts         Tier, TIER_INFO, Reward, REWARDS, isTier
    chest.ts           drawReward (10% „Szerencse!”)
    streak.ts          localDateKey, computeStreaks
    stats.ts           summarize, tableAccuracy, topMistakes
    messages.ts        PRAISES (15), ENCOURAGEMENTS (15), randomMessage
    *.test.ts          Vitest
  stores/
    wallet-store.ts  stats-store.ts  rewards-store.ts  settings-store.ts  game-store.ts  (+ *.test.ts)
  components/
    ui/          button, sonner, dialog (shadcn)
    atoms/       chunky-button, icon, points-badge, chest-art, progress-dots
    molecules/   question-display, answer-grid, table-picker, stat-tile, pin-pad, reward-card
    organisms/   app-header, bottom-tab-bar, round-result-card, chest-shop-item, chest-opener,
                 multiplication-grid, table-accuracy-chart, mistakes-list, pin-dialog
    templates/   app-shell, focus-layout
  pages/         start-page, game-page, shop-page, chest-page, table-page, stats-page, prizes-page
  router.tsx     createBrowserRouter
e2e/screens.spec.ts    Playwright képernyő-ellenőrzés
public/manifest.webmanifest, public/icon-192.png, public/icon-512.png, public/apple-touch-icon.png
```

## Taskok

| # | Fájl | Tartalom |
|---|---|---|
| 1 | `task-01-alapozas.md` | Függőségek, Vitest, téma/paletta, fontok, index.html meta, PWA manifest |
| 2 | `task-02-feladat-logika.md` | random, facts, scoring, question |
| 3 | `task-03-jutalom-statisztika-logika.md` | rewards, chest, streak, stats, messages |
| 4 | `task-04-store-ok.md` | Az öt Zustand store |
| 5 | `task-05-app-vaz.md` | Router, sablonok, fejléc, tab-sáv, atomok, Toaster |
| 6 | `task-06-start-es-jatek.md` | Startképernyő + játék + eredménykártya + toastok |
| 7 | `task-07-bolt-lada-nyeremenyek.md` | Bolt, ládanyitó animáció, nyereményeim + PIN |
| 8 | `task-08-tabla-es-statisztika.md` | Szorzótábla rács + statisztika |
| 9 | `task-09-playwright-ellenorzes.md` | Képernyő-ellenőrzés 360/390/430/desktop, javítások |

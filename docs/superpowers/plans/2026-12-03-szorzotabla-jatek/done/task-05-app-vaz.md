### Task 5: App-váz — router, sablonok, fejléc, tab-sáv, atomok

Előtte: `frontend-design` skill betöltése; a vizuális irány (paletta, Fredoka, vastag nyomható gombok) itt rögzül, a többi képernyő ezt használja.

**Files:**
- Create: `src/router.tsx`, `src/components/atoms/{chunky-button,icon,points-badge,chest-art,progress-dots}.tsx`, `src/components/organisms/{app-header,bottom-tab-bar}.tsx`, `src/components/templates/{app-shell,focus-layout}.tsx`, üres oldal-placeholderek: `src/pages/{start,game,shop,chest,table,stats,prizes}-page.tsx`
- Modify: `src/App.tsx` (`<RouterProvider>` + `<Toaster position="top-center" />`), `src/main.tsx`
- Delete: `src/pages/home-page.tsx`

**Interfaces:**
- Consumes: `useWalletStore` (Task 4), `Tier`, `TIER_INFO` (Task 3).
- Produces:
  - `ChunkyButton(props: ComponentProps<'button'> & { color?: 'grape' | 'lemon' | 'mint' | 'coral' | 'sky' | 'white'; size?: 'md' | 'lg' | 'xl'; asChild?: boolean })` — alsó „3D” árnyék (`box-shadow: 0 6px 0 <dark>`), `active:` lenyomás (translate-y + kisebb árnyék), `md` ≥ 48 px, `xl` ≥ 64 px.
  - `Icon({ icon, size?, className? })` — `HugeiconsIcon` wrapper.
  - `PointsBadge({ points: number })`.
  - `ChestArt({ tier: Tier; size?: number; open?: boolean })` — SVG láda tier-színnel (bronz/ezüst/arany/legendás lila-szivárvány); `open` a fedelet felnyitva rajzolja (külön `<g>`-ben, hogy a Task 7 animálhassa: exportált `ChestLid`/`ChestBody` részek vagy `lidRef`-mentes `motion` wrapper a hívó oldalon — választás: `ChestArt` kap `lidProps?: MotionProps`-t).
  - `ProgressDots({ total: number; results: boolean[] })`.
  - `AppShell` — layout route: `<Outlet/>`, fejléc (`AppHeader`: cím/logó + `PointsBadge`), alsó `BottomTabBar` (Kezdő `/`, Bolt `/bolt`, Tábla `/tabla`, Statisztika `/statisztika`; aktív állapot `NavLink`-kel). Magasság `100dvh`, safe-area paddingek, tartalom `flex-1 overflow-y-auto`, desktopon `max-w-[480px] mx-auto` lekerekített „telefon-oszlop”.
  - `FocusLayout` — ugyanaz az oszlop tab-sáv nélkül, a fejlécben vissza gomb (`navigate(-1)` ha van history, különben `/`) + `PointsBadge`.
  - Útvonalak: `AppShell` alatt `/`, `/bolt`, `/tabla`, `/statisztika`, `/nyeremenyek`; `FocusLayout` alatt `/jatek`, `/lada/:tier`; `*` → `<Navigate to="/" replace />`.

- [ ] **Step 1: Atomok + sablonok + router implementálása** a fenti interfészekkel; a placeholder oldalak csak egy címet renderelnek.

- [ ] **Step 2: Ellenőrzés**
  Run: `npm run build && npm run lint && npm test` → zöld.
  Run: `npm run dev`, böngészőben (webapp-testing skill / Playwright, 390×844) minden útvonal betölt, a tab-sáv navigál, `/jatek`-on nincs tab-sáv, a böngésző „vissza” az előző képernyőre visz, nem lép ki.

- [ ] **Step 3: Commit** (task fájl → `done/`)
  `git commit -m "feat(ui): router, app-váz, fejléc és tab-sáv"`

### Task 7: Bolt, ládanyitó, Nyereményeim + PIN

**Files:**
- Create: `src/components/molecules/{pin-pad,reward-card}.tsx`, `src/components/organisms/{chest-shop-item,chest-opener,pin-dialog}.tsx`
- Modify: `src/pages/{shop,chest,prizes}-page.tsx`

**Interfaces:**
- Consumes: `useWalletStore`, `useRewardsStore` (`openChest`, `setPin`, `redeem`, `won`, `parentPin`), `TIERS`, `TIER_INFO`, `isTier`, `getReward`, `ChestArt`, `ChunkyButton`, shadcn `Dialog`.
- Produces:
  - `ChestShopItem({ tier: Tier })` — organism, olvassa a pontokat; ár, `ChestArt`, a tier jutalmainak listája (összecsukható vagy rövid felsorolás); gomb: „Megveszem” → `navigate('/lada/' + tier)`; ha kevés a pont: `disabled`, felirat „Még X pont kell”.
  - `ChestOpener({ tier: Tier; onOpen: () => WonReward | null; onDone: () => void })` — fázisok: `idle` (láda remeg, „Koppints a ládára!”) → tap → `onOpen()` → `opening` (fedél felpattan, fénysugár forog, `canvas-confetti`) → `revealed` (nyeremény-kártya kiúszik; `lucky` esetén „Szerencse!” címke) → „Szuper!” → `onDone()`. Motion `useReducedMotion` esetén egyszerűsített animáció.
  - `PinPad({ title: string; error?: string; onComplete: (pin: string) => void })` — 4 pötty + 3×4 számbillentyű (≥ 56 px), törlés gomb.
  - `PinDialog({ open; onOpenChange; mode: 'set' | 'verify'; onSubmit: (pin: string) => boolean })` — `set` módban kétszer kéri (megerősítés); hibánál barátságos üzenet („Nem ez a PIN — próbáld újra!”), a pöttyök törlődnek.
  - `RewardCard({ reward: Reward; lucky: boolean; wonAt: string; redeemedAt?: string; onRedeem?: () => void })`.

**Viselkedés:**
- `/bolt`: 4 `ChestShopItem` a `TIERS` sorrendjében; felül link a Nyereményeimre.
- `/lada/:tier`: érvénytelen `tier` → `<Navigate to="/bolt" replace />`. Mountkor, ha `points < price` és még nincs nyitás ebben a látogatásban → `/bolt`. A nyitás `onOpen`-je egyszer hívható (ref-guard), a pontlevonás + sorsolás az `openChest`-ben atomikus. Frissítés a nyitás után: a nyeremény már a listában van, nincs új sorsolás (a ládaoldal újra csak akkor nyit, ha újra tappolnak és van elég pont).
- `/nyeremenyek`: „Beváltásra vár” és „Beváltva” szekciók (legújabb elöl); „Beváltás (szülő)” gomb → ha nincs `parentPin`: `PinDialog mode="set"` majd `verify`; különben `verify` → `redeem`. Üres állapot: barátságos szöveg + gomb a Boltba.

- [ ] **Step 1: Implementáció** (a `ChestArt` `lidProps`-át animáljuk; a konfetti a `canvas-confetti` alap canvasán, tier-színekkel).

- [ ] **Step 2: Ellenőrzés**
  Run: `npm run build && npm run lint && npm test` → zöld.
  Playwright 390×844: `localStorage`-ba 60 pont → Bolt: Bronz gomb aktív, Ezüst „Még 90 pont kell” → Bronz → tap láda → nyeremény → „Szuper!” → Nyereményeim listában 1 elem, pont 10. Ládaoldal frissítése a kártya alatt nem ad második elemet. `/lada/gyemant` → `/bolt`. PIN beállítás 1234 → rossz PIN hibaüzenet → jó PIN → „Beváltva”.

- [ ] **Step 3: Commit** (task fájl → `done/`)
  `git commit -m "feat: bolt, ládanyitó animáció és nyereményeim PIN-nel"`

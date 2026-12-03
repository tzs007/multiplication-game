# Szorzótábla gyakorló játék — design

## Szándék, miért
Egy 12 éves fiú szorzótábla-gyakorlását motiválni játékosan. Gyakorol → pontot gyűjt → ládákat nyit a boltban → valódi jutalmat kap a szülőtől. Elsősorban a gyerek **mobilján**, böngészőből (Vercelen hostolt webapp, NEM natív app); asztali nézet is legyen rendes.

## Célok
- Pixelpontos, mobile-first reszponzív UI (360–430 px szélesség az elsődleges, desktopon középre igazított „telefon-oszlop”).
- Gyors, egykezes játék: nagy tappolható gombok, nincs görgetés játék közben.
- Erős gamification: pontok, ládák, nyitóanimáció, dicsérő/biztató toastok, statisztika, sorozat (streak).
- Játékos, friss, mókás design 12 évesnek; **HugeIcons** ikonok.

## Nem-célok
- Szerver, fiók, több eszköz közti szinkron, szülői dashboard.
- Szülői felület a jutalomlista szerkesztésére (a lista kódban, egy fájlban szerkeszthető).
- Natív app / app store.

## Anti-célok (akkor is kudarc, ha „működik”)
- Ha mobilon bármi kilóg, levágódik, a billentyűzet/böngészősáv eltakar valamit, vagy játék közben görgetni kell.
- Ha a telefon vissza-gesztusa kilép az appból.
- Ha frusztráló: büntetés a nehéz feladatoknál, ledorongoló hibaüzenet.

## Korlátok
- Statikus SPA (Vite + React 19 + TS + Tailwind v4 + shadcn + Zustand), Vercel, `vercel.json` SPA rewrite már megvan.
- Minden állapot `localStorage`-ban, Zustand `persist`.
- Atomic design mappaszerkezet és szabályok a `CLAUDE.md` szerint.

## Megközelítések
1. **React Router + Motion + canvas-confetti** — saját URL képernyőnként, működő vissza-gesztus; gazdag ládanyitó animáció. Ára: ~40–50 KB extra bundle. **← választott** (a szülő döntése).
2. Router nélkül, állapot-alapú képernyőváltás + tiszta CSS animációk — könnyebb, de a vissza-gesztus kilép az appból, szegényesebb animáció. Elvetve.
3. Játékmotor (Phaser stb.) — túlzás egy űrlapszerű játékhoz. Elvetve.

## Döntések (a szülőé)
- **Beváltás:** „Nyereményeim” lista; a szülő **PIN-nel** jelöli beváltottnak a nyereményt.
- **Feladat:** `a × b = ?`, 4 válaszlehetőség, egy helyes.
- **Pontozás — az ELSŐ tényező (`a`) dönt:**
  | a | jó | rossz |
  |---|---|---|
  | 1, 2, 3 | +2 | −2 |
  | 4, 5, 6 | +3 | −1 |
  | 7, 8, 9 | +4 | 0 |
  Pl. 9×5 → +4/0, 5×9 → +3/−1.
- **Toastok (shadcn sonner):** jó válasznál dicséret, rossz válasznál rövid motiváló mondat.
- **Képernyők:** start, játék, bolt, ládanyitó, szorzótábla, statisztika (+ nyereményeim, lásd lent).
- **Ikonok:** HugeIcons.

## Builder hívásai (javaslatok, a szülő javíthatja)
- `a = 10` → +2 / −2.
- Pontszám nem megy 0 alá.
- Feladattér: `a` a startképernyőn kiválasztott táblákból (1–10, alapból mind), `b` 1–10. Közvetlen ismétlés kizárva. A gyakran elrontott feladatok nagyobb súllyal jönnek (súly = 1 + hibák száma az adott tényre, max 5).
- Rossz válaszok „közeliek”: `a×(b±1)`, `(a±1)×b`, `helyes±1`, `helyes±10`; egyediek, pozitívak, a helyestől különbözők; a 4 opció sorrendje véletlen.
- Kör = 10 feladat, nincs időkorlát. Kör végén eredménykártya (jó válaszok, szerzett pont, „Új kör” / „Bolt”).
- Válasz után: választott gomb zöld/piros, a helyes kiemelve, ~900 ms után jön a következő. Rossz válasz toastja tartalmazza a helyes eredményt.
- Toast-szövegek: 15 dicséret + 15 biztatás, véletlenszerűen, magyarul.
- **Ládák:** Bronz 50 · Ezüst 150 · Arany 400 · Legendás 1000 pont. Minden láda a saját szintjének jutalmaiból sorsol egyenletesen; Bronz/Ezüst/Arany ládánál 10% eséllyel eggyel magasabb szintű jutalom („Szerencse!”).
- **Jutalomlista (20 db, `src/lib/rewards.ts`):**
  - Bronz: 1 tábla csoki · gumicukor · +15 perc képernyőidő · 200 Ft · kedvenc üdítő
  - Ezüst: 500 Ft · +30 perc játékidő · te választod a vacsorát · te választod az esti filmet · hétvégén 30 perccel később lefekvés · egy házimunka alól felmentés
  - Arany: 1000 Ft · 800 V-Buck · új képregény/könyv · pizzaest · közös program (gokart/bowling)
  - Legendás: 2000 Ft · 2800 V-Buck · kis LEGO készlet
- **PIN:** első beváltáskor a szülő beállít egy 4 jegyű PIN-t; utána minden beváltáshoz kell. (localStorage-ban, nem kriptográfiai védelem — elfogadott kockázat.)
- **Statisztika:** összes válasz, találati %, összes szerzett pont, táblánkénti (a=1..10) találati % sávdiagram, top 5 legtöbbször elrontott feladat, aktuális és leghosszabb napi sorozat (helyi dátum szerint).
- **Navigáció/útvonalak:** `/` start, `/jatek`, `/bolt`, `/lada/:tier`, `/tabla`, `/statisztika`, `/nyeremenyek`. Alsó tab-sáv (Kezdő, Bolt, Tábla, Statisztika) mindenhol, kivéve `/jatek` és `/lada/:tier`. Pontszám-badge a fejlécben.
- **Ládanyitó:** ha nincs elég pont, a bolt gombja letiltva („Még X pont kell”). Megvásárlás → `/lada/:tier`: a láda remeg (tap-to-open), fedél felpattan, fénysugár, konfetti, nyeremény-kártya kiúszik; „Szuper!” → nyereményeim. A pont levonása a nyitáskor történik, a sorsolás eredménye azonnal persistálódik (frissítés ne adjon új sorsolást).
- **Szorzótábla képernyő:** 10×10 rács, sor/oszlop fejléc kiemeléssel érintésre; mobilon négyzetes cellák, a teljes rács kifér 360 px-en görgetés nélkül.
- **Design:** élénk paletta (lila alap, citromsárga, mentazöld, korall), lekerekített „vastag” gombok alsó árnyékkal (nyomható hatás), játékos display font (Fredoka) + jól olvasható body font; nagy számok a feladatkártyán.
- **Mobil technika:** `100dvh`, `env(safe-area-inset-*)`, min. 48 px érintési cél (válaszgombok ≥ 64 px), `touch-action: manipulation`, viewport `viewport-fit=cover`, nincs hover-függő funkció. Desktopon max ~480 px széles középső oszlop díszített háttérrel.
- **PWA-light:** `manifest.webmanifest` + ikonok + `apple-mobile-web-app-capable` → kezdőképernyőre tehető, teljes képernyőn nyílik. Service worker nincs.
- **Hangok:** nincsenek (javaslat későbbre).
- **Tesztek:** Vitest a `lib/` tiszta logikára (pontozás, opciógenerálás, súlyozott választás, láda-sorsolás, streak). Playwright screenshot-ellenőrzés 360/390/430 px és desktop szélességen minden képernyőről.
- **Stack kiegészítés:** `react-router`, `motion`, `canvas-confetti`, `@hugeicons/react` + `@hugeicons/core-free-icons` (lucide eltávolítható), shadcn `sonner`, `@fontsource-variable/fredoka`, `vitest`.

## Store-ok (Zustand, `src/stores/`)
- `wallet-store` (persist): `points`, `addPoints`, `spendPoints`.
- `stats-store` (persist): tényenkénti `{correct, wrong}`, `pointsEarned`, gyakorlási napok listája.
- `rewards-store` (persist): megnyert nyeremények `{id, rewardId, tier, wonAt, redeemedAt?}`, `parentPin`.
- `settings-store` (persist): kiválasztott táblák.
- `game-store` (nem persist): aktuális kör állapota.

## Végrehajtási megjegyzés
A terv taskjai külön fájlokban; kész task fájlja a `done/` mappába kerül.

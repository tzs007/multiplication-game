# Multiplication Game

Static React SPA (no server runtime), hosted on Vercel.

## Stack
- **Vite + React 19 + TypeScript** — `npm run build` emits a fully static `dist/`
- **Tailwind CSS v4** via `@tailwindcss/vite` (CSS-first config in `src/index.css`, no `tailwind.config.js`)
- **shadcn/ui** (radix-nova style) — add components with `npx shadcn@latest add <name>`; they land in `src/components/ui`
- **Zustand** for client state — stores in `src/stores/*-store.ts`
- **Vercel** static hosting — `vercel.json` has SPA fallback rewrite to `/index.html`

## Commands
- `npm run dev` — dev server
- `npm run build` — typecheck + static build to `dist/`
- `npm run preview` — serve the built output
- `npm run lint` — oxlint

## Architecture: Atomic Design
```
src/
  components/
    ui/          shadcn primitives (generated — edit sparingly)
    atoms/       smallest app-specific building blocks (wrap/compose ui/*)
    molecules/   small groups of atoms (e.g. answer input + submit)
    organisms/   self-contained sections (e.g. question card, scoreboard)
    templates/   page layouts, no data
  pages/         templates wired to stores/data
  stores/        Zustand stores
  hooks/         reusable hooks
  lib/           pure utilities (cn, game logic)
```
Rules:
- Lower levels never import higher levels (atom ↛ molecule ↛ organism ↛ template ↛ page).
- Only `pages/` and organisms may read Zustand stores; atoms/molecules are prop-driven.
- Use the `@/` import alias. File names in kebab-case, components in PascalCase.
- Select individual store slices (`useStore((s) => s.x)`), not the whole store.

## Constraints
- Must stay a static export: no SSR, no API routes, no server-only code.
- Persisted state goes to `localStorage` via Zustand `persist`.

## AI tooling
- Project skills in `.claude/skills` (locked in `skills-lock.json`, restore with `npx skills install`).
- Plugins: superpowers, vercel (see `.claude/settings.json`). MCP: Vercel (`.mcp.json`).

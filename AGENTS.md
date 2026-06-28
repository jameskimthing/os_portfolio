# AGENT.md

Entry point for contributors and tooling working on **os_portfolio** — a Windows 95-themed interactive portfolio built with SvelteKit + Svelte 5 (runes) + TypeScript + Tailwind CSS. Deployed at **portfolio.jkim.app**.

## What is this project?

A personal portfolio site that simulates a Windows 95 desktop OS experience: draggable/resizable windows, taskbar, start menu, desktop icons, and 8 launchable apps (About, Experience, Certificates, Projects, Contact, Resume, Recycle Bin easter egg, playable Minesweeper). Win95 is the visual *language*, not a hard constraint — two themeable palettes (Classic 95 + Modern) swap via CSS custom properties. Fully static build, no backend.

## Documentation map

| File | Purpose |
|---|---|
| **[CONTEXT.md](./docs/CONTEXT.md)** | Compact technical overview. Tech stack, project structure, design tokens, architecture decisions, WM API contract, app registry, conventions, non-goals, open TODOs, and key commands. **Read this first.** |
| **[DESIGN.md](./docs/DESIGN.md)** | Visual/a11y source of truth. Color tokens for both palettes, typography system, window anatomy spec, bevel technique, component inventory, iconography rules, signature wallpaper concept, motion spec, and accessibility floor. |
| **[REPO-MAP.md](./docs/REPO-MAP.md)** | Structural map. Lists every area of the repo (scaffold, theming, window manager, taskbar/start menu, apps, content data, icons, deployment) with status. Documents the WM API contract, app registry API contract, conventions, boundaries, and known dead ends. |
| **[DEPLOYMENT.md](./docs/DEPLOYMENT.md)** | Deploy guide. Covers VPS prerequisites, one-time setup, Caddy configuration, the `deploy.sh` workflow, caching/SPA behavior, and rollback steps. |

All architecture/structural docs live under `docs/`; `docs/REPO-MAP.md` is the shared structural map agents should read first.

## Quick start

```bash
pnpm install
pnpm dev      # local dev server
pnpm build    # static build → build/
pnpm check    # svelte-check type/diagnostic check
pnpm preview  # serve the built output
```

## Conventions at a glance

- Colors from `--win-*` CSS vars only; never hardcoded hex (exception: Minesweeper number colors).
- Svelte 5 runes only (`$state`/`$derived`/`$effect`/`$props`); no legacy stores, no `$:`.
- Bevels via `.win-panel-raised`/`.win-panel-sunken`/`.win-button` component classes.
- App components are presentational; content lives in `src/lib/data/*.ts`.
- WM state modules use `*.svelte.ts` suffix (required for runes in non-component TS).
- `pnpm` as package manager; static build via `@sveltejs/adapter-static`.

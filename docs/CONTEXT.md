# CONTEXT.md

Compact context for the **os_portfolio** project — a Windows 95–themed interactive portfolio. Read this first; for full visual/a11y spec see `DESIGN.md`, for structural map see `REPO-MAP.md`, for deploy steps see `DEPLOYMENT.md`.

## Overview

A SvelteKit + Svelte 5 (runes) + TypeScript + Tailwind portfolio styled as a Windows 95 desktop OS simulation: draggable/resizable windows, a top-anchored taskbar, start menu, desktop icons, and 8 launchable apps (6 content apps + Recycle Bin easter egg + playable Minesweeper). Win95 is the visual *language*, not a hard constraint — two themeable palettes via CSS custom properties. Fully static build (`adapter-static`), deployed on a Hetzner VPS behind Caddy at **portfolio.jkim.app**. **Status:** v1 built; `pnpm check` + `pnpm build` green; pending content fill-in and real icon pack import.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | SvelteKit 2, Svelte 5 (runes) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 (layout) + CSS-var component classes (chrome) |
| Build | Vite 5 + `@sveltejs/adapter-static` (prerender root, `fallback: 'index.html'` SPA) |
| Pkg mgr | pnpm (lockfile `pnpm-lock.yaml`) |
| Runtime | Node 18.13+ (Node 20+ recommended) |

## Project structure

```
src/
  app.css              # --win-* tokens (both palettes) + .win-* component classes
  app.html             # font links, data-theme="classic" default
  lib/
    theme.ts           # setTheme(name) / getInitialTheme() / initTheme() (persists to localStorage)
    stores/
      windows.svelte.ts  # WM state (runes) — the single source of truth for windows
    actions/
      draggable.ts     # use:draggable — pointer title-bar drag
      resizable.ts     # use:resizable — 8 edge/corner handles, min 280×200
    components/
      WindowFrame.svelte  # presentational window shell (title bar, controls, body)
      Taskbar.svelte      # Start btn + open-window buttons + live clock (top-anchored)
      StartMenu.svelte    # 220px menu, opens downward from top, lists apps
      DesktopIcon.svelte  # 72×84 cell, 32px icon + label, single-click open
    apps/
      types.ts          # AppDefinition, AppRegistry interfaces
      index.ts          # registry: registerApp/getApp/listApps + 8 app registrations
      AboutApp.svelte, ExperienceApp.svelte, CertificatesApp.svelte,
      ProjectsApp.svelte, ContactApp.svelte, ResumeApp.svelte,
      RecycleBinApp.svelte, MinesweeperApp.svelte  # each has a distinct era-authentic design
    data/               # typed content (placeholder, TODO-marked) — decoupled from UI
      about.ts, experience.ts, certificates.ts, projects.ts, contacts.ts, resume.ts
    icons/              # pixel-art SVG placeholders (32px + 16px variants); PNG-ready globs
  routes/
    +layout.svelte      # calls initResponsive() in $effect
    +page.svelte        # desktop shell: background, icon grid, open WindowFrames, Taskbar, StartMenu
docs/
  CONTEXT.md            # this file — compact technical overview
  DESIGN.md             # visual/a11y source of truth
  REPO-MAP.md           # structural map + WM/registry API contract
  DEPLOYMENT.md         # deploy guide
deploy.sh               # VPS deploy script (build on VPS → rsync to web root)
Caddyfile.portfolio     # Caddy site block for portfolio.jkim.app
```

## Design system (compacted from DESIGN.md)

**Palettes** — both define the same `--win-*` variable names so `[data-theme]` on `<html>` is the only selector that needs to change (`:root` = Classic 95, `[data-theme="modern"]` = Modern). Values are the source of truth in `src/app.css`.

### Base chrome tokens (Palette A/B)

| Token | Classic 95 | Modern | Role |
|---|---|---|---|
| `--win-bg` | `#c0c0c0` | `#ece6f0` | Default chrome background (taskbar, buttons, panels) |
| `--win-bg-light` | `#dfdfdf` | `#ffffff` | Highlight bevel edge |
| `--win-border-dark` | `#808080` | `#9b8fb0` | Shadow bevel edge |
| `--win-border-darker` | `#000000` | `#4a3f5c` | Outer 1px frame |
| `--win-titlebar-from` | `#000080` | `#6c4fd6` | Active title-bar gradient start |
| `--win-titlebar-to` | `#1084d0` | `#a86fe0` | Active title-bar gradient end |
| `--win-titlebar-inactive` | `#808080` | `#c8bfd9` | Inactive title-bar background |
| `--win-text` | `#000000` | `#1f1530` | Default body text |
| `--win-titlebar-text` | `#ffffff` | `#ffffff` | Text on active title bar / grid overlay |
| `--win-accent` | `#008080` | `#2dd4bf` | Accent / desktop wash (lower band) |
| `--win-highlight` | `#000080` | `#6c4fd6` | Selection / Start-menu strip |

### Typography tokens

| Token | Value | Role |
|---|---|---|
| `--font-chrome` | Pixelify Sans | Title bars, menus, buttons, chrome labels |
| `--font-body` | Inter | App body copy |
| `--font-mono` | JetBrains Mono | Timestamps, dates, clock, code |

### Era-palette tokens (app-scoped)

These are consumed by the per-app era-authentic designs. Values for both Classic and Modern are in `src/app.css`.

**Encarta 95** — encyclopedia article chrome

| Token | Role |
|---|---|
| `--win-encarta-bg` | Article background |
| `--win-encarta-sidebar` | Navigation sidebar background |
| `--win-encarta-text` | Body text |
| `--win-encarta-accent` | Muted accent / secondary text |
| `--win-encarta-gold` | Heading accents / certificate seals |
| `--win-encarta-cream` | Header band / reference box background |

**Microsoft Bob** — warm, playful room chrome

| Token | Role |
|---|---|
| `--win-bob-wall` | Wall color |
| `--win-bob-floor` | Floor color |
| `--win-bob-sky` | Sky / window color |
| `--win-bob-speech-bg` | Speech-bubble background |
| `--win-bob-accent` | Highlight accent |
| `--win-bob-guide` | Guide character accent |

**GeoCities** — web-safe high-saturation starfield

| Token | Role |
|---|---|
| `--win-gc-bg` | Starfield background |
| `--win-gc-heading` | Headings / marquee text |
| `--win-gc-link` | Links |
| `--win-gc-text` | Body text |
| `--win-gc-accent` | Borders / under-construction bars |
| `--win-gc-highlight` | Emphasis / fire rules |
| `--win-gc-secondary` | Tags / secondary borders |
| `--win-gc-visit` | Visited link color |
| `--win-gc-bg-light` | Light panels / footer counter |

**Winamp** — dark media-player chrome

| Token | Role |
|---|---|
| `--win-winamp-bg` | Player background |
| `--win-winamp-text` | Primary text |
| `--win-winamp-dim` | Dimmed text |
| `--win-winamp-highlight` | Highlight text |
| `--win-winamp-title` | Title / display accent |
| `--win-winamp-button` | Button surface |
| `--win-winamp-silver` | Metallic trim |

**ICQ** — messenger buddy-list and chat chrome

| Token | Role |
|---|---|
| `--win-icq-bg` | Chrome background |
| `--win-icq-online` | Online status dot |
| `--win-icq-dnd` | Do-not-disturb status dot |
| `--win-icq-away` | Away status dot |
| `--win-icq-offline` | Offline status dot |
| `--win-icq-uin` | UIN / link color |
| `--win-icq-msg-bg` | Message pane background |
| `--win-icq-tab` | Inactive tab |
| `--win-icq-tab-active` | Active tab / title bar |

**Windows 98 accents**

| Token | Role |
|---|---|
| `--win98-active-title` | Active title-bar teal |
| `--win98-inactive-title` | Inactive title-bar blue-gray |
| `--win98-button-face` | Button face |
| `--win98-hilight` | Selection highlight |

**WordPad / document chrome**

| Token | Role |
|---|---|
| `--win-wordpad-page` | White page background |
| `--win-wordpad-ruler` | Ruler background |
| `--win-wordpad-toolbar` | Toolbar background |
| `--win-wordpad-margin` | Margin guide lines |

**Quick View**

| Token | Role |
|---|---|
| `--win-quickview-bg` | Document preview background |
| `--win-quickview-pane` | Preview pane background |
| `--win-quickview-status` | Status-bar background |

**BSOD** — Recycle Bin easter egg parody

| Token | Role |
|---|---|
| `--win-bsod-bg` | Blue-screen background |
| `--win-bsod-text` | White body text |
| `--win-bsod-accent` | Yellow emphasis / heading |

**Trash / junk-drawer** — Recycle Bin alt palette

| Token | Role |
|---|---|
| `--win-trash-bg` | Revealed panel background |
| `--win-trash-text` | Panel text |
| `--win-trash-highlight` | Hover / table header |
| `--win-trash-border` | Panel / table borders |

**Desktop background bands**

| Token | Role |
|---|---|
| `--win-desktop-band-1` | Top band (aqua / light blue) |
| `--win-desktop-band-2` | Second band |
| `--win-desktop-band-3` | Third band |
| `--win-desktop-band-4` | Fourth band |

The desktop background in `src/routes/+page.svelte` builds a six-band hard-stepped gradient from `--win-desktop-band-1..4` plus `--win-accent` and `--win-titlebar-from`, then overlays a 4px grid using `--win-titlebar-text` at 5% opacity. `pointer-events: none; aria-hidden`.

**Bevels** — `.win-panel-raised` (top+left `--win-bg-light`, bottom+right `--win-border-dark`, outer 1px `--win-border-darker`), `.win-panel-sunken` (inverse), `.win-button` (raised → sunken on `:active`). Border-radius 0 everywhere.

**Anatomy** — title bar 28px (padding 4px 6px), window 4px double-bevel, taskbar 32px fixed top, start menu 220px top-left, desktop icon cell 72×84, window min 280×200, defaults 480×360–640×440.

**Motion** — open/close 120ms scale+fade; minimize target animation is TODO; drag 1:1 (no transition); `prefers-reduced-motion` snaps instantly.

## Architecture decisions

- **Hand-rolled window manager** — no off-the-shelf WM package (svelte-window-system etc. rejected); 98.css markup/style mismatch made packages not worth the fit problem.
- **98.css as reference only** — reimplemented chrome as Tailwind component classes + `--win-*` CSS vars (not imported wholesale) so palettes are themeable; 98.css uses hardcoded values + global selectors that'd fight Tailwind and the token system.
- **Pixel-art icons** — current SVG placeholders for all 8 apps + `default-app` at 32px (`<base>.svg`) and 16px (`<base>-16.svg`). Icon loaders glob both `$lib/icons/*.{svg,png}` and `$lib/icons/*-16.{svg,png}`, so the real "Pixel Art Generic Icons" pack by Reff Pixels (CC BY-ND 4.0, attribution in `README.md`) can drop in later as a pure asset replacement. See `src/lib/apps/index.ts` for each app's `icon` basename.
- **Svelte 5 runes only** — `$state`/`$derived`/`$effect`/`$props`; no legacy stores, no `$:`.
- **Colors from `--win-*` CSS vars only** — never hardcoded hex in components. Sole exception: Minesweeper 1–8 number colors (scoped `--ms-1..--ms-8` game semantics).
- **Content decoupled** — app components are presentational, consume typed data from `src/lib/data/*.ts`; content edits don't touch UI code.
- **One window per app** — `openWindow` dedupes: focus if open, restore first if minimized; never duplicates.
- **Top-anchored taskbar / downward start menu** — `Taskbar.svelte` is `fixed top-0 left-0 right-0 h-8 z-[99999]`; `StartMenu.svelte` is `absolute left-0 top-8` with `z-index: 100000` and `max-height: calc(100vh - TASKBAR_HEIGHT)`.
- **Locked document scroll** — `html,body { height:100%; overflow:hidden; overscroll-behavior:none }` prevents page scroll and touch bounce; in-app scroll bodies keep their own `overflow:auto`.
- **Touch handling** — window chrome (`touch-action:none`) and resize handles (`touch-action:none`) disable browser panning; the scrollable `.win-frame-body` keeps `touch-action:auto` so in-app content scrolls on touch.
- **Desktop icons: single-click open** — native `dblclick` was unreliable on trackpads/iPads; `touch-manipulation` removes the tap delay. Enter/Space still opens, empty-space click still deselects.
- **Mobile (<768px via `matchMedia`)** — windows auto-open maximized full-screen (32px reserved for the top taskbar), drag/resize disabled, desktop icon grid hidden, taskbar = app switcher, start menu stays the launcher. Restore from mobile-maximize is manual (no auto-restore on breakpoint crossing — avoids surprising jumps).
- **Static SPA build** — `adapter-static` with prerender root + `fallback: 'index.html'` for client-side WM routing.

## Window manager API (`src/lib/stores/windows.svelte.ts`)

```ts
interface WindowRecord {
  id; appId; title;
  position: {x,y}; size: {w,h}; zIndex;
  minimized; maximized;
  preMaximize: {position:{x,y}; size:{w,h}} | null;
}
interface OpenWindowOpts { title?; position?; size?; centered?; }

export const TASKBAR_HEIGHT = 32;

// Mutators
openWindow(appId, opts?): string        // dedupes; throws on unknown appId
closeWindow(id); focusWindow(id);       // bumps global zCounter
minimizeWindow(id); restoreWindow(id);  // restore = un-minimize + focus
toggleMaximize(id);                     // saves/restores preMaximize rect
moveWindow(id, x, y);                   // clamped to viewport below taskbar
resizeWindow(id, w, h);                 // direct size mutation + clamp
resizeWindowWithOrigin(id, next);       // edge/corner resize commit; delegates to clampWindowGeometry

// Pure viewport clamp — single source of truth for drag, resize, maximize, and refit.
// `base` supplies defaults for omitted fields; used by the resize action during the gesture
// and by resizeWindowWithOrigin on commit so live-DOM and $state never disagree.
clampWindowGeometry(
  next: { x?; y?; w?; h? },
  base?: { x: number; y: number; w: number; h: number }
): { x: number; y: number; w: number; h: number }

// Responsive bootstrap. Idempotent: removes any prior resize handler before re-adding.
// Wires matchMedia for desktop/motion and a debounced (~120ms) window resize listener
// that re-clamps/refits every open window (refitAllToViewport) so resizing the browser
// never leaves windows off-screen or under the bar.
initResponsive(): void

// Reactive getters (call inside components to track reactively)
getOpenWindows(): WindowRecord[]        // sorted asc by zIndex
getActiveWindowId(): string | null      // topmost non-minimized
getIsMobile(): boolean; getPrefersReducedMotion(): boolean
canDrag(win); canResize(win)            // desktop + not maximized
```

**Resize gesture details** (`src/lib/actions/resizable.ts`):
- 8 edge/corner handles.
- Computes a pure pointer delta from the captured pointerdown position (not from the window rect).
- Applies geometry directly to the DOM during the gesture; commits to `$state` once on `pointerup`.
- Calls `focusWindow` at handle `pointerdown` so resizing brings the window forward.
- `touch-action:none` on every handle.
- Preserves the opposite (anchor) edge for every corner and edge handle; viewport clamping is delegated to `clampWindowGeometry`.

**App registry** (`src/lib/apps/{types,index}.ts`):
```ts
interface AppDefinition { id; title; icon: string; defaultWidth; defaultHeight; component: () => Promise<{default: Component}> }
interface AppRegistry { registerApp(def); getApp(id): AppDefinition|undefined; listApps(): AppDefinition[] }
```
`icon` is a basename → `src/lib/icons/<icon>.svg` or `<icon>.png` (32px) + `<icon>-16.svg` or `<icon>-16.png` (16px). Icons resolved via `import.meta.glob(..., {query:'?url'})`.

## Apps (8 registered)

| id | title | icon | data file | era design | primary tokens |
|---|---|---|---|---|---|
| about | About.exe | about | about.ts | Encarta 95 encyclopedia article: sidebar + cream/gold article body | `--win-encarta-*` |
| experience | Experience.exe | experience | experience.ts | Win95/98 WordPad printed résumé: menubar, toolbar, format bar, ruler, white page | `--win-wordpad-*` |
| certificates | Certificates.exe | certificates | certificates.ts | Win95 tabbed property-sheet dialog: All / By Year / Featured tabs + OK/Cancel/Apply | chrome + `--win-encarta-gold` + `--win-wordpad-page` |
| projects | Projects.exe | projects | projects.ts | GeoCities links page: tiled starfield, marquee, under-construction bars, visitor counter | `--win-gc-*` |
| contact | Contact.exe | contact | contacts.ts | ICQ instant messenger: buddy list + message pane | `--win-icq-*` |
| resume | Resume.exe | resume | resume.ts | Win95 Quick View document preview: sparse chrome + PDF/placeholder preview | `--win-quickview-*` |
| recycle-bin | Recycle Bin | recycle-bin | — | Win98 BSOD parody → reveals fake deleted-files table | `--win-bsod-*`, `--win-trash-*` |
| minesweeper | Minesweeper | minesweeper | — | Authentic Win98 Minesweeper (beginner 9×9 / 10 mines) | `--win98-*` + scoped `--ms-1..--ms-8` |

## Conventions (must follow)

- Colors from `--win-*` vars only; never hardcoded hex (exception: Minesweeper number colors).
- Svelte 5 runes only; no legacy stores, no `$:`.
- Bevels via `.win-panel-raised`/`.win-panel-sunken`/`.win-button`; Tailwind for layout/spacing only.
- App components presentational; content in `src/lib/data/*.ts`.
- WM state modules must be `*.svelte.ts` (runes only compile in `.svelte`/`.svelte.ts`).
- Module-level `$derived` cannot be exported — export getter functions instead.
- pnpm; static build (adapter-static, prerender + `fallback: 'index.html'`).

## Non-goals (v1)

No sound · no boot screen · no CRT/scanline filter · no backend/CMS (content static, edited via data files).

## Deployment (compact — full steps in DEPLOYMENT.md)

- **Build on the VPS**: `deploy.sh` → `git pull --ff-only` → `pnpm install --frozen-lockfile` → `pnpm build` → `rsync -a --delete build/ /var/www/portfolio.jkim.app`.
- **Caddy**: import `Caddyfile.portfolio` into the main Caddyfile; site block serves `/var/www/portfolio.jkim.app` with `try_files {path} /index.html` (SPA fallback) + 1-yr immutable cache for `/_app/immutable/*`. Auto-TLS via Let's Encrypt once DNS points `portfolio.jkim.app` at the VPS.
- **Gotcha**: pnpm 11 ignores build scripts by default; if `pnpm install` fails on esbuild, run `pnpm approve-builds esbuild` once (repo has `pnpm-workspace.yaml` allowing it).

## Open items / TODOs

**Content to fill:**
- `about.ts` — real bio, role, location, background bullets, photo path.
- `experience.ts` — real Nodus Labs role/dates/bullets and prior roles.
- `projects.ts` — final project list from github.com/jameskimthing.
- `static/` + `resume.ts` `resumeUrl` — drop in the Resume PDF.
- `contacts.ts` — real email and LinkedIn URL.

**Asset / polish:**
- Import the real Reff Pixels "Pixel Art Generic Icons" PNG pack into `src/lib/icons/` (loaders already support `.png`).
- Add a runtime theme-toggle button (Classic ↔ Modern) — `setTheme()` helper already persists to `localStorage`.
- Implement the 150ms minimize shrink-to-taskbar animation.
- Manual browser click-through: start menu arrow-key nav, Minesweeper touch/flag-mode, Recycle Bin reveal/reader Esc, external links new-tab, mobile <768px flow, reduced-motion snap.

**Fixed / no longer pending:**
- Page-scroll / rubber-band fix (`html,body overflow:hidden overscroll-behavior:none`).
- Debounced browser-resize refit of all open windows.
- Taskbar moved to top; start menu opens downward.
- Desktop icons use single-click open.

## Key commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Local dev server |
| `pnpm build` | Static build → `build/` |
| `pnpm check` | `svelte-check` type/diagnostic check |
| `pnpm preview` | Serve the built `build/` |
| `./deploy.sh` | Deploy on the VPS |
| `caddy validate --config Caddyfile.portfolio` | Validate the site block |

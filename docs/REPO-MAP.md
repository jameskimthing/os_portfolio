# REPO-MAP

## Areas
- Scaffold & routes (`src/routes/+layout.svelte`, `src/routes/+page.svelte`)
- Theming & color tokens (`src/app.css`: `:root`=Classic, `[data-theme="modern"]`=Modern; original 11 color + 3 font tokens + 55 added era-palette tokens — Encarta/Bob/GeoCities/Winamp/ICQ/Win98/WordPad/QuickView/BSOD/Trash; switching via `src/lib/theme.ts` sets data-theme on <html> + localStorage)
- Window manager (`src/lib/stores/windows.svelte.ts` ~350 lines, TASKBAR_HEIGHT=32, exports openWindow/closeWindow/focusWindow/toggleMaximize/...; drag in `src/lib/actions/draggable.ts`; resize in `src/lib/actions/resizable.ts` — raw pointer events + pointer capture, 8 handles)
- Taskbar & start menu (top-anchored: `Taskbar.svelte` uses `fixed top-0` with z-[99999]; `StartMenu.svelte` opens downward with `top-8`, z=100000, and `max-height: calc(100vh - TASKBAR_HEIGHT)`; windows are clamped so `y >= TASKBAR_HEIGHT` and bottom ≤ vh)
- Desktop background (`src/routes/+page.svelte` — stepped pixel-art gradient + 4px grid, Classic aqua vs Modern blue/violet, pointer-events:none; overrides `body` bg in app.css)
- App registry (`src/lib/apps/index.ts` Map<string,AppDefinition> + `types.ts`; fields id/title/icon/defaultWidth/defaultHeight/component)
- Desktop icons & icon glob consumers (DesktopIcon 32px `*.svg`, others 16px `*-16.svg`; globs now accept `*.{svg,png}`)
- Icons (`src/lib/icons/`: pixel-art SVG placeholders for 8 apps + default, 32 & 16px; real Reff Pixels CC BY-ND 4.0 PNG pack to drop in later)
- Content data (`src/lib/data/*.ts` — typed placeholders)

## App inventory
| App | registry id | component path | current design | icon basename |
|---|---|---|---|---|
| About | `about` | `src/lib/apps/AboutApp.svelte` | Encarta 95 article | `about` |
| Experience | `experience` | `src/lib/apps/ExperienceApp.svelte` | WordPad printed résumé | `experience` |
| Certificates | `certificates` | `src/lib/apps/CertificatesApp.svelte` | Win95 property-sheet w/ tabs | `certificates` |
| Projects | `projects` | `src/lib/apps/ProjectsApp.svelte` | GeoCities starfield links page | `projects` |
| Contact | `contact` | `src/lib/apps/ContactApp.svelte` | ICQ messenger | `contact` |
| Resume | `resume` | `src/lib/apps/ResumeApp.svelte` | Win95 Quick View preview | `resume` |
| Recycle Bin | `recycle-bin` | `src/lib/apps/RecycleBinApp.svelte` | W98 BSOD parody | `recycle-bin` |
| Minesweeper | `minesweeper` | `src/lib/apps/MinesweeperApp.svelte` | unchanged authentic | `minesweeper` |

## Per-app design themes
- **About** — Encarta 95 encyclopedia article: cream sidebar, gold accents, reference "See also" box, portrait figure frame; consumes `--win-encarta-*` tokens.
- **Contact** — ICQ instant-messenger chrome: buddy list with online/away/offline status dots, UIN header, Message/Info tabs, mailto form; consumes `--win-icq-*` tokens.
- **Experience** — Win95 WordPad printed résumé: toolbar + format bar, ruler with margin guides, Times New Roman page, job bullets; consumes `--win-wordpad-*` tokens.
- **Resume** — Win95 Quick View preview: zoom toolbar, preview pane with embedded PDF or fallback document, status bar; consumes `--win-quickview-*` tokens.
- **Certificates** — Win95 property sheet with tabbed dialog: All / By Year / Featured tabs, raised sheet body, seal icon, verification row; consumes `--win-encarta-gold`, `--win-wordpad-page`, and core bevel tokens.
- **Projects** — GeoCities starfield links page: black starfield, animated marquee, under-construction bars, flaming `<hr>`, visitor counter; consumes `--win-gc-*` tokens.
- **Recycle Bin** — Windows 98 BSOD easter egg parody: fatal-exception screen, "Just kidding" trash-drawer reveal with deleted-file table; consumes `--win-bsod-*` and `--win-trash-*` tokens.
- **Minesweeper** — authentic Win95 Minesweeper (beginner 9×9/10 mines): smiley, mine counter, timer, flood-fill, chording, flag mode; hardcodes classic number colors as the documented exception to the `--win-*` rule.

## Conventions
- Svelte 5 runes only (`$state`/`$derived`/`$effect`/`$props`); no legacy stores, no `$:`.
- Colors from `--win-*` CSS variables only — Minesweeper number colors are the documented exception.
- Bevels via `.win-panel-raised` / `.win-panel-sunken` / `.win-button` component classes.
- Runes-bearing TS modules use `*.svelte.ts` suffix (e.g., `windows.svelte.ts`).
- App components are presentational; content lives in `src/lib/data/*.ts`.
- `pnpm` as package manager; static build via `@sveltejs/adapter-static`.

## Boundaries
- **Theme system owns color.** `src/app.css` is the single source of truth for `--win-*` tokens. No component should hardcode hex except the Minesweeper number colors.
- **Window manager owns window lifecycle.** Only `windows.svelte.ts` mutates window records (position, size, z-index, minimized/maximized). UI components read via exported getters.
- **App registry owns app metadata.** Apps register themselves at module load in `src/lib/apps/index.ts`; the WM and shell consume the registry, never hardcode app lists.
- **Content data owns copy.** All bios, jobs, certificates, projects, contacts, and resume data live in `src/lib/data/*.ts`, not inside components.
- **Icon ownership.** `src/lib/icons/` owns icon assets; consumers use globs and basenames from the registry. Do not add per-component icon imports.
- **Do not touch without a plan:** taskbar position, desktop background implementation, or the Minesweeper game logic. Each has broad blast radius.

## Known dead ends
- itch.io icon pack download email-gated — placeholders now, real pack swap = asset-replacement + registry rename
- CC BY-ND 4.0 forbids recoloring icon derivatives
- Taskbar relocation to the top is complete; the single `TASKBAR_HEIGHT` constant in `windows.svelte.ts` is the only value to change if the bar height changes
- Desktop bg gradient stops currently literal hex in scoped styles (minor convention bend; flagged for reviewer)

## Key commands
pnpm install / pnpm dev / pnpm build / pnpm check / pnpm preview

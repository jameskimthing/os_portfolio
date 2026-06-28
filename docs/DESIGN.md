# Design System: Win95 Portfolio

This is the visual spec the build prompt (`win95-portfolio-prompt.md`) refers to. It defines the token system so an agent can implement consistently without guessing colors, type, or spacing.

## 1. Color Tokens

Two base palettes share the same CSS variable names so swapping is a one-line theme change (the `data-theme` attribute on `<html>`). These 11 variables drive the OS chrome (taskbar, window frames, bevels, dialogs, buttons). In addition, each app consumes its own **app-scoped era-authentic palette** documented below.

### Palette A — “Classic 95” (default)

```
--win-bg:            #c0c0c0   /* raised chrome / window body */
--win-bg-light:      #dfdfdf   /* raised bevel highlight */
--win-border-dark:   #808080   /* bevel shadow */
--win-border-darker: #000000   /* outermost edge */
--win-titlebar-from: #000080   /* title bar gradient start (active) */
--win-titlebar-to:   #1084d0   /* title bar gradient end (active) */
--win-titlebar-inactive: #808080
--win-text:          #000000
--win-titlebar-text: #ffffff
--win-accent:        #008080   /* desktop key accent (teal) */
--win-highlight:     #000080   /* selection / focus highlight */

--font-chrome:       'Pixelify Sans'
--font-body:         'Inter'
--font-mono:         'JetBrains Mono'
```

### Palette B — “Modern” (toggleable alt)

```
--win-bg:            #ece6f0
--win-bg-light:      #ffffff
--win-border-dark:   #9b8fb0
--win-border-darker: #4a3f5c
--win-titlebar-from: #6c4fd6
--win-titlebar-to:   #a86fe0
--win-titlebar-inactive: #c8bfd9
--win-text:          #1f1530
--win-titlebar-text: #ffffff
--win-accent:        #2dd4bf   /* desktop key accent */
--win-highlight:     #6c4fd6

--font-chrome:       'Pixelify Sans'
--font-body:         'Inter'
--font-mono:         'JetBrains Mono'
```

Rule: chrome components read colors from the base variables — never a hardcoded hex in a component file. New palettes are just a new variable block.

### Desktop background bands

These four tokens are used by the signature desktop background gradient, plus two dynamically mapped aliases (`--win-desktop-band-5` = `--win-accent`, `--win-desktop-band-6` = `--win-titlebar-from`; the Modern palette swaps the order of bands 5 and 6).

```
Classic 95:             Modern:
--win-desktop-band-1: #a0f0e8    #d0e8ff
--win-desktop-band-2: #70e0d8    #a8c8ff
--win-desktop-band-3: #40c8c0    #8098f0
--win-desktop-band-4: #20a0a0    #6878e0
```

### App-scoped era-authentic palettes

The eight launchable apps each have a unique era-authentic visual treatment. Their colors are isolated to the app body so the OS chrome stays consistent. Each family is declared in both `:root` (Classic 95) and `[data-theme="modern"]`.

#### Encarta 95 — muted, sophisticated reference work
```
Classic 95              Modern
--win-encarta-bg:      #F0EDE8    #F2EFF6   /* article background */
--win-encarta-sidebar: #E3DFD8    #E8E3EF   /* left nav sidebar */
--win-encarta-text:    #333333    #2D223D   /* body text */
--win-encarta-accent:  #666666    #6C5A8A   /* secondary chrome */
--win-encarta-gold:    #C9A84C    #D4A84C   /* headings / dividers */
--win-encarta-cream:   #F5F0E0    #FAF6F0   /* header bands / boxes */
```

#### Microsoft Bob — warm, playful room chrome
```
Classic 95              Modern
--win-bob-wall:        #F5DEB3    #F5E4C6   /* room wall */
--win-bob-floor:       #8B7355    #9A826B   /* floor / trim */
--win-bob-sky:         #87CEEB    #A8D8E8   /* window sky */
--win-bob-speech-bg:   #FFFFF0    #FFFDF5   /* speech bubble fill */
--win-bob-accent:      #FF8C00    #FF9F43   /* guide / highlight */
--win-bob-guide:       #CD853F    #C9875F   /* character skin */
```

#### GeoCities — web-safe high-saturation starfield
```
Classic 95              Modern
--win-gc-bg:           #000000    #0A0014   /* starfield background */
--win-gc-heading:      #FF00FF    #FF33FF   /* article headings */
--win-gc-link:         #00FFFF    #33FFFF   /* hyperlinks */
--win-gc-text:         #00FF00    #39FF14   /* body text */
--win-gc-accent:       #FFFF00    #FFFF33   /* construction / borders */
--win-gc-highlight:    #FF0000    #FF3333   /* emphasis / fire */
--win-gc-secondary:    #008080    #2DD4BF   /* tag borders / dividers */
--win-gc-visit:        #800080    #A855F7   /* visited / badges */
--win-gc-bg-light:     #FFFFCC    #FFFDE0   /* marquee / counter bg */
```

#### Winamp — dark media player chrome
```
Classic 95              Modern
--win-winamp-bg:       #1A1A1A    #1F1B2E   /* player background */
--win-winamp-text:     #00FF00    #39FF14   /* primary readout */
--win-winamp-dim:      #00CC00    #2DD4BF   /* dimmed text */
--win-winamp-highlight:#FFFFFF    #FFFFFF   /* active peaks */
--win-winamp-title:    #0000FF    #6C4FD6   /* title bar accent */
--win-winamp-button:   #333333    #3A344D   /* button face */
--win-winamp-silver:   #C0C0C0    #D4CFE0   /* metallic trim */
```

#### ICQ — status and chat chrome
```
Classic 95              Modern
--win-icq-bg:          #F0F0F0    #F3F0F7   /* messenger background */
--win-icq-online:      #00CC00    #22C55E   /* online status */
--win-icq-dnd:         #FF0000    #EF4444   /* do-not-disturb */
--win-icq-away:        #FFCC00    #F59E0B   /* away */
--win-icq-offline:     #999999    #9B8FB0   /* offline */
--win-icq-uin:         #0066CC    #6C4FD6   /* UIN / accent labels */
--win-icq-msg-bg:      #FFFFF0    #FFFDF5   /* message history pane */
--win-icq-tab:         #E0E0E0    #E8E3EF   /* inactive tab */
--win-icq-tab-active:  #F0F0F0    #F3F0F7   /* active tab */
```

#### Windows 98 system accents
```
Classic 95              Modern
--win98-active-title:  #008080    #2DD4BF   /* active title bar */
--win98-inactive-title:#587AB1    #9B8FB0   /* inactive title bar */
--win98-button-face:   #B4C3DC    #E0D8EB   /* button face */
--win98-hilight:       #008080    #2DD4BF   /* highlight / checkmark */
```

#### Win95 WordPad / Quick View document chrome
```
Classic 95              Modern
--win-wordpad-page:    #FFFFFF    #FFFFFF   /* printed page */
--win-wordpad-ruler:   #E0E0E0    #E8E3EF   /* ruler background */
--win-wordpad-toolbar: #C0C0C0    #D4CFE0   /* toolbar */
--win-wordpad-margin:  #D4E8F8    #D4F5EF   /* margin guides */
--win-quickview-bg:    #FFFFFF    #FFFFFF   /* preview page */
--win-quickview-pane:  #F5F5F0    #F7F5FA   /* preview pane bg */
--win-quickview-status:#C0C0C0    #D4CFE0   /* status bar */
```

#### BSOD — Recycle Bin easter egg parody
```
Classic 95              Modern
--win-bsod-bg:         #000080    #1E1B4B   /* blue screen background */
--win-bsod-text:       #FFFFFF    #FFFFFF   /* white text */
--win-bsod-accent:     #FFFF00    #FACC15   /* yellow accent / headings */
```

#### Trash / junk-drawer — Recycle Bin alt palette
```
Classic 95              Modern
--win-trash-bg:        #8B7355    #9A826B   /* panel background */
--win-trash-text:      #4A3728    #4A3728   /* panel text */
--win-trash-highlight: #FF0000    #EF4444   /* hover / danger */
--win-trash-border:    #A0522D    #B46B4C   /* panel border */
```

## 2. Typography

- **Chrome face** (title bars, menus, taskbar, dialogs, buttons): a bitmap/pixel UI font — use `"Perfect DOS VGA 437"` or `"MS Sans Serif"`-style webfont (self-host a free alternative like W95FA or ModeSeven) at native sizes (no fractional rendering): 11px / 13px / 16px steps. `font-smooth: never; -webkit-font-smoothing: none;` to keep pixels crisp. Currently driven by `--font-chrome: 'Pixelify Sans'`.
- **Body/content face** (text inside About/Experience/Certificates windows): a clean, modern, highly readable sans — e.g. Inter or System UI — at 14–16px. This is the deliberate contrast point: chrome stays retro-pixel, content stays legible and modern. Don’t pixel-font long paragraphs.
- **Data/labels face** (timestamps on windows, taskbar clock, certificate dates): a monospace, e.g. `"JetBrains Mono"` or system monospace, 12px. Driven by `--font-mono`.

Type scale (content areas only): 12 / 14 / 16 / 20 / 28px. Chrome elements use fixed legacy sizes (11/13/16px) regardless of scale.

## 3. Layout & Window Anatomy

```
Title bar height:      28px
Title bar padding:     4px 6px
Window border width:   2px outer + 2px inner bevel (4px total double-bevel)
Border radius:         0px everywhere (Win95 has no rounded corners) — this is
                       the one rule that holds in BOTH palettes, even "Modern"
Taskbar height:        32px, fixed to top, full width, z-index 99999
Start menu width:      220px, opens downward from top:32px, z-index 100000
                       max-height: calc(100vh - TASKBAR_HEIGHT); internal list overflow-y:auto
Desktop icon grid:     72px columns x 84px rows, icon 32x32 + label below,
                       positioned below the taskbar (top: TASKBAR_HEIGHT)
Window min size:       280px x 200px
Default window size:   per app, roughly 480x360 (About/Certs) to 640x440 (Experience/Projects)
```

Bevel technique (works for both palettes): each window/button uses a 2px border where top+left = `--win-bg-light`, bottom+right = `--win-border-dark`, with an outer 1px `--win-border-darker` frame. Implement as reusable Tailwind component classes (`.win-panel-raised`, `.win-panel-sunken`) rather than repeating border declarations.

### ASCII wireframe — desktop with one open window

```
┌─ [Start] [Experience.exe ▾]                   12:45 PM ─┐  ← taskbar (top)
│                                                          │
│ Desktop (banded gradient bg, icons top-left, 2-col grid) │
│  [Icon] [Icon]      ┌─ Experience.exe ────────[_][□][X] │
│  [Icon] [Icon]      │ Nodus Labs                        │
│  [Icon] [Icon]      │ Role · Dates                      │
│                      │ - bullet                          │
│                      │ - bullet                          │
│                      └───────────────────────────────────┘
│                                                          │
└──────────────────────────────────────────────────────────┘
```

Maximized windows fill the viewport below the top taskbar: `left:0; top:32px; width:100vw; height:calc(100vh - 32px)`.

## 4. Component Inventory

Build these as reusable, palette-agnostic chrome components (read base CSS vars, no hardcoded colors):

- `WindowFrame` — title bar (icon + label + min/max/close), resizable border, content slot
- `Taskbar` — Start button, open-window buttons, live clock; fixed `top-0`, height 32px
- `StartMenu` — app list, opens downward from the Start button
- `DesktopIcon` — icon + label, single-click to open
- `Dialog` — modal-style window variant for confirmations (e.g. “Empty Recycle Bin?”)
- `Button95` — raised bevel button, pressed/sunken state on `:active`

## 5. Iconography

- 32x32px icons for the desktop, 16x16px for the taskbar/title bar.
- Source: the canonical attribution is in the project `README.md` — **Pixel Art Generic Icons** by [Reff Pixels](https://reffpixels.itch.io/), used under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/). Pack URL: https://reffpixels.itch.io/genericicons.
- Current files in `src/lib/icons/` are temporary rect-based SVG placeholders with `shape-rendering="crispEdges"`, a limited classic-Win95 palette, and transparent backgrounds. The consumers glob `*.{svg,png}` and `*-16.{svg,png}`, so dropping the Reff Pixels PNGs into `src/lib/icons/` (and removing the SVG placeholders) requires no code changes.
- A local `src/lib/icons/CREDITS.md` file also notes the future pack and placeholder status, but the canonical attribution lives in `README.md`.
- Style guidance for the eventual pack: flat-color pixel art, 1px dark outline, consistent stroke weight, not photographic or gradient-heavy. Because the pack is CC BY-ND 4.0, the PNGs must be used **as-is** — no recoloring or derivative editing.

## 6. Signature Element

The desktop background is a deliberate, memorable pixel-art **stepped gradient** (hard color bands, no smoothing) overlaid with a subtle 4px grid. It replaces the earlier tiled initials/wallpaper motif concept.

- Implementation lives in `src/routes/+page.svelte` inside `.desktop-bg-bands` and `.desktop-bg-grid`.
- Bands are rendered with a six-stop vertical `linear-gradient`: the first four stops use `--win-desktop-band-1` through `--win-desktop-band-4`; the fifth and sixth are dynamically mapped to `--win-accent` and `--win-titlebar-from` (Classic: aqua-wash into navy; Modern: the order is swapped for a blue-violet transition).
- Grid overlay uses `--win-titlebar-text` at 5% opacity with `background-size: 4px 4px`.
- Both layers are `pointer-events:none` and `aria-hidden="true"`. The shell also sets `background-image: none` on `body` so the old low-contrast tiled motif in `src/app.css` is overridden.

## 7. Per-App Design Variety

Each of the eight apps has a unique era-authentic design and consumes its own token family. The OS chrome stays the same (base 11 variables); only the app body changes palette.

| App | Era-authentic design | Token family(s) |
|---|---|---|
| About | Encarta 95 encyclopedia article: menu bar, left nav tree, gold section dividers, “See also” reference box | `--win-encarta-*` |
| Experience | WordPad printed résumé: menubar, toolbar, ruler, A4 page with Times New Roman body | `--win-wordpad-*` |
| Certificates | Win95 tabbed property sheet: tabs, seal icons, verification row, OK/Cancel/Apply buttons | `--win-bg*` (chrome) + `--win-wordpad-page` + `--win-encarta-gold` |
| Projects | GeoCities starfield links page: marquee, under-construction bars, visitor counter, 88×31 badges | `--win-gc-*` |
| Contact | ICQ messenger: buddy list with status dots, UIN bar, message/send pane | `--win-icq-*` |
| Resume | Win95 Quick View: menubar, zoom toolbar, PDF preview pane, status bar | `--win-quickview-*` |
| Recycle Bin | Win98 BSOD parody that reveals a junk-drawer table; trash palette for the recovered panel | `--win-bsod-*`, `--win-trash-*` |
| Minesweeper | Authentic Win98 Minesweeper: raised grid, smiley reset, mine counter, timer | `--win98-*` + scoped `--ms-*` number colors |

The one documented hardcoded hex exception is the Minesweeper revealed-number colors (`--ms-1` through `--ms-8`), which match the canon Win98 values.

## 8. Motion

- Window open/close: quick scale+fade (120ms), no bounce — keep it snappy like a real OS, not a marketing animation.
- Window drag: no transition (must track the pointer 1:1).
- Start menu: opens downward from the top taskbar.
- Resize: pointer-driven live feedback. The resize action mutates the DOM directly during the gesture and commits the final clamped rect to `$state` on `pointerup`; this avoids per-frame re-renders and keeps the gesture smooth.
- Minimize: currently an instant state change (window disappears and the taskbar button updates). A future 150ms shrink-to-taskbar animation is listed as optional polish; with the taskbar at the top, such an animation would shrink **upward** toward the corresponding taskbar button.
- Respect `prefers-reduced-motion`: disable open/close animations and any motion-driven chrome (marquees, blinking construction bars, fire dividers, etc.), snapping instantly.

## 9. Accessibility floor

- All window controls (min/max/close, Start, taskbar buttons) keyboard-operable and focusable with a visible focus ring (use `--win-highlight` as the focus ring color so it stays on-theme).
- Sufficient contrast for body text against `--win-bg` in both palettes (verify Palette B especially).
- Draggable windows must also be moveable via keyboard (arrow keys when title bar focused) as a baseline, even if mouse/touch is primary.

### Touch & input

- `touch-action: none` on the window frame root, title-bar drag handle, and all eight resize handles so touches drive drag/resize instead of scrolling the page.
- `touch-action: auto` on the inner scrollable `.win-frame-body` so in-app scroll and form fields still work on touch devices.
- The document root has `overscroll-behavior: none` + `overflow: hidden` + `height: 100%` to lock page scroll/rubber-banding; in-window scroll bodies keep their own `overflow:auto`.
- Desktop icons use **single-click** to open (native `dblclick` is unreliable on trackpads and iPad), plus `touch-manipulation` on the icon root to remove the ~300ms tap delay. Enter/Space still opens focused icons.

/**
 * Core window manager state — Svelte 5 runes module.
 *
 * File name MUST end in `.svelte.ts` for runes (`$state`/`$derived`) to be
 * compiled in a non-component TypeScript module.
 *
 * Behaviour decisions (documented):
 *  - openWindow(appId): if the app is already open, the existing window is
 *    focused; if it is minimized it is restored first. One window per app.
 *  - Cascade position: each new desktop window offsets 24px from the
 *    previous high-water mark, wrapping at the viewport so the title bar
 *    stays on-screen.
 *  - zIndex: a single global counter increments on every focus; the focused
 *    window gets the new max value.
 *  - Mobile (viewport < 768px): openWindow forces maximized full-screen
 *    leaving TASKBAR_HEIGHT px for the taskbar at the top. Drag/resize are
 *    disabled. Only one app is visible at a time on mobile.
 *  - Active window = open (not minimized) window with the highest zIndex.
 */

import { getApp } from '$lib/apps';

export interface WindowRecord {
	id: string;
	appId: string;
	title: string;
	position: { x: number; y: number };
	size: { w: number; h: number };
	zIndex: number;
	minimized: boolean;
	maximized: boolean;
	/** Saved desktop rect used when restoring from maximize. */
	preMaximize: { position: { x: number; y: number }; size: { w: number; h: number } } | null;
}

export interface OpenWindowOpts {
	/** Override the app's default title. */
	title?: string;
	/** Absolute desktop position (top-left of the window). */
	position?: { x: number; y: number };
	/** Override the app's default size. */
	size?: { w: number; h: number };
	/** Center the window in the viewport instead of cascading. */
	centered?: boolean;
}

export const TASKBAR_HEIGHT = 32;
const CASCADE = 24;
const MIN_W = 280;
const MIN_H = 200;

// ---- Reactive state ----------------------------------------------------

let windows = $state<WindowRecord[]>([]);
let zCounter = $state(1);
let cascadeOffset = 0;

// Reactive media flags. Mutated by initResponsive(); read by openWindow and
// by WindowFrame to disable drag/resize handles below the md breakpoint.
let desktop = $state(true); // matchMedia('(min-width: 768px)').matches
let reducedMotion = $state(false);

// Reactive media flags. Module-level $derived values are NOT exported
// (Svelte 5 forbids exporting $derived from a module); use the getter
// functions below.
const _isMobile = $derived(!desktop);
const _reducedMotion = $derived(reducedMotion);

/**
 * Open windows sorted ascending by zIndex (paint order).
 */
const _openWindows = $derived([...windows].sort((a, b) => a.zIndex - b.zIndex));

/**
 * id of the topmost non-minimized window, or null when none are visible.
 */
const _activeWindowId = $derived(
	_openWindows
		.filter((w) => !w.minimized)
		.sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null
);

// ---- Reactive getters (call these from components; reading the $derived
//      value here registers the underlying signals with the caller's effect).

export function getIsMobile(): boolean {
	return _isMobile;
}
export function getPrefersReducedMotion(): boolean {
	return _reducedMotion;
}
export function getOpenWindows(): WindowRecord[] {
	return _openWindows;
}
export function getActiveWindowId(): string | null {
	return _activeWindowId;
}

// ---- Responsive bootstrap ---------------------------------------------

let mqDesktop: MediaQueryList | null = null;
let mqMotion: MediaQueryList | null = null;
let resizeHandler: (() => void) | null = null;
let resizeTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Wire the matchMedia listeners. Call once on the client (e.g. from
 * src/routes/+layout.svelte $effect). Safe to call multiple times —
 * listeners attach only once. Also wires a debounced `resize` listener
 * that re-clamps every open window into the current viewport (so browser
 * resizing never leaves windows off-screen or under the bar).
 */
export function initResponsive(): void {
	if (typeof window === 'undefined') return;
	if (!mqDesktop) {
		mqDesktop = window.matchMedia('(min-width: 768px)');
		desktop = mqDesktop.matches;
		mqDesktop.addEventListener('change', (e) => {
			desktop = e.matches;
			// Leaving mobile: leave windows maximized-flagged but they will
			// re-render at their saved preMaximize rects only when the user
			// restore-toggles. We do not auto-restore to avoid surprising jumps.
			refitAllToViewport();
		});
	}
	if (!mqMotion) {
		mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mqMotion.matches;
		mqMotion.addEventListener('change', (e) => {
			reducedMotion = e.matches;
		});
	}
	if (resizeHandler) {
		window.removeEventListener('resize', resizeHandler);
	}
	resizeHandler = onWindowResize;
	window.addEventListener('resize', resizeHandler, { passive: true });
}

function onWindowResize(): void {
	if (resizeTimer) clearTimeout(resizeTimer);
	resizeTimer = setTimeout(refitAllToViewport, 120);
}

/**
 * Re-clamp every open window into the current viewport. Maximised windows
 * are re-fit to the new viewport below the bar; others are position+size
 * clamped. Reuses the same clamp logic as drag/resize for uniformity.
 */
function refitAllToViewport(): void {
	if (typeof window === 'undefined') return;
	for (const w of windows) {
		if (w.minimized) continue;
		if (w.maximized || !desktop) {
			const m = mobileSize();
			w.position = m.position;
			w.size = m.size;
		} else {
			const r = clampRect(w.position, w.size);
			w.position = r.position;
			w.size = r.size;
		}
	}
}

// ---- Helpers -----------------------------------------------------------

function viewport(): { vw: number; vh: number } {
	if (typeof window === 'undefined') return { vw: 1024, vh: 768 };
	return { vw: window.innerWidth, vh: window.innerHeight };
}

function clampPosition(pos: { x: number; y: number }, size: { w: number; h: number }) {
	const { vw, vh } = viewport();
	const maxX = Math.max(0, vw - size.w);
	const maxY = Math.max(TASKBAR_HEIGHT, vh - size.h);
	return {
		x: Math.min(Math.max(0, pos.x), maxX),
		y: Math.min(Math.max(TASKBAR_HEIGHT, pos.y), maxY)
	};
}

/**
 * Clamp a window's position AND size into the viewport. Size is capped to
 * the available area below the top bar before the position is clamped, so a
 * too-big window pins its top edge at the bar instead of overflowing above.
 */
function clampRect(
	pos: { x: number; y: number },
	size: { w: number; h: number }
): { position: { x: number; y: number }; size: { w: number; h: number } } {
	const { vw, vh } = viewport();
	const w = Math.min(size.w, vw);
	const h = Math.min(size.h, vh - TASKBAR_HEIGHT);
	return { size: { w, h }, position: clampPosition(pos, { w, h }) };
}

function makeId(): string {
	if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
		return crypto.randomUUID();
	}
	return `w-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ---- Public API --------------------------------------------------------

export function openWindow(appId: string, opts: OpenWindowOpts = {}): string {
	const app = getApp(appId);
	if (!app) throw new Error(`openWindow: unknown app "${appId}"`);

	const existing = windows.find((w) => w.appId === appId);
	if (existing) {
		if (existing.minimized) existing.minimized = false;
		focusWindow(existing.id);
		return existing.id;
	}

	const w = Math.max(MIN_W, opts.size?.w ?? app.defaultWidth);
	const h = Math.max(MIN_H, opts.size?.h ?? app.defaultHeight);
	let size = { w, h };

	const mobile = !desktop;
	let position: { x: number; y: number };
	let maximized: boolean;

	if (mobile) {
		maximized = true;
		const m = mobileSize();
		position = m.position;
		size = m.size;
	} else if (opts.position) {
		maximized = false;
		position = clampPosition(opts.position, size);
	} else if (opts.centered) {
		maximized = false;
		const { vw, vh } = viewport();
		position = clampPosition(
			{ x: Math.round((vw - size.w) / 2), y: Math.round((vh - size.h) / 2) },
			size
		);
	} else {
		maximized = false;
		const { vw, vh } = viewport();
		cascadeOffset = (cascadeOffset + CASCADE) % Math.min(vw, 120);
		position = clampPosition({ x: cascadeOffset, y: cascadeOffset }, size);
	}

	const id = makeId();
	const z = ++zCounter;
	const record: WindowRecord = {
		id,
		appId,
		title: opts.title ?? app.title,
		position,
		size,
		zIndex: z,
		minimized: false,
		maximized,
		preMaximize: null
	};
	windows.push(record);
	return id;
}

export function closeWindow(id: string): void {
	const idx = windows.findIndex((w) => w.id === id);
	if (idx !== -1) windows.splice(idx, 1);
}

export function focusWindow(id: string): void {
	const w = windows.find((w) => w.id === id);
	if (!w || w.minimized) return;
	if (w.zIndex === zCounter) return;
	w.zIndex = ++zCounter;
}

export function minimizeWindow(id: string): void {
	const w = windows.find((w) => w.id === id);
	if (!w) return;
	w.minimized = true;
	// Focus the next topmost visible window, if any.
	const next = windows
		.filter((o) => !o.minimized && o.id !== id)
		.sort((a, b) => b.zIndex - a.zIndex)[0];
	if (next) next.zIndex = ++zCounter;
}

export function restoreWindow(id: string): void {
	const w = windows.find((w) => w.id === id);
	if (!w) return;
	w.minimized = false;
	focusWindow(id);
}

export function toggleMaximize(id: string): void {
	const w = windows.find((w) => w.id === id);
	if (!w) return;
	if (w.maximized) {
		// Restore saved rect if we have one; otherwise keep current size.
		if (w.preMaximize) {
			w.position = w.preMaximize.position;
			w.size = w.preMaximize.size;
		}
		w.maximized = false;
		w.preMaximize = null;
	} else {
		w.preMaximize = { position: { ...w.position }, size: { ...w.size } };
		w.maximized = true;
		// Maximize to full viewport minus taskbar; position pinned to 0,0.
		if (!desktop) {
			const m = mobileSize();
			w.position = m.position;
			w.size = m.size;
		} else {
			const { vw, vh } = viewport();
			w.position = { x: 0, y: TASKBAR_HEIGHT };
			w.size = { w: vw, h: vh - TASKBAR_HEIGHT };
		}
	}
	focusWindow(id);
}

export function moveWindow(id: string, x: number, y: number): void {
	const w = windows.find((w) => w.id === id);
	if (!w || w.maximized) return;
	w.position = clampPosition({ x, y }, w.size);
}

export function resizeWindow(id: string, w: number, h: number): void {
	const win = windows.find((w) => w.id === id);
	if (!win || win.maximized) return;
	const { vw, vh } = viewport();
	const maxW = vw;
	const maxH = vh - win.position.y;
	win.size = {
		w: Math.min(Math.max(MIN_W, w), maxW),
		h: Math.min(Math.max(MIN_H, h), Math.max(MIN_H, maxH))
	};
	win.position = clampPosition(win.position, win.size);
}

/**
 * Pure viewport clamp shared by the resize action (live, during the gesture)
 * and `resizeWindowWithOrigin` (commit). SINGLE SOURCE OF TRUTH: anchor edges
 * are preserved the same way for every handle.
 *   - right edge past vw  → shrink w (anchor = left fixed)
 *   - bottom edge past vh → shrink h (anchor = top fixed)
 *   - left edge below 0    → shrink w by the overshoot, pin x = 0
 *     (anchor = right fixed)
 *   - top edge below bar    → shrink h by the overshoot, pin y = bar
 *     (anchor = bottom fixed)
 * After shrink, min size is re-enforced; at a viewport boundary that may shift
 * the anchor — the only sane outcome. `base` supplies defaults for any field
 * omitted from `next` (keeps current geometry); omit it when every field is
 * present (e.g. the resize action always sends a full rect).
 */
export function clampWindowGeometry(
	next: { x?: number; y?: number; w?: number; h?: number },
	base?: { x: number; y: number; w: number; h: number }
): { x: number; y: number; w: number; h: number } {
	const { vw, vh } = viewport();
	const b =
		base ?? {
			x: next.x ?? 0,
			y: next.y ?? TASKBAR_HEIGHT,
			w: next.w ?? MIN_W,
			h: next.h ?? MIN_H
		};
	let x = next.x ?? b.x;
	let y = next.y ?? b.y;
	let w = next.w ?? b.w;
	let h = next.h ?? b.h;

	// Enforce minimums (the action already does; be safe).
	if (w < MIN_W) w = MIN_W;
	if (h < MIN_H) h = MIN_H;

	// Right/bottom edges stop at the viewport (anchor = top-left fixed).
	if (x + w > vw) w = vw - x;
	if (y + h > vh) h = vh - y;

	// Left edge stops at 0: shrink width by the overshoot so the right
	// (anchor) edge stays where it was, then pin x.
	if (x < 0) {
		w += x; // x is negative → w shrinks
		x = 0;
	}
	// Top edge stops at the bar: shrink height by the overshoot so the
	// bottom (anchor) edge stays fixed, then pin y.
	if (y < TASKBAR_HEIGHT) {
		h += y - TASKBAR_HEIGHT; // y < bar → h shrinks
		y = TASKBAR_HEIGHT;
	}

	// Re-enforce min after the shrink. At a viewport boundary this can pin
	// the window to min size and shift the anchor — the only valid result.
	if (w < MIN_W) {
		w = MIN_W;
		x = Math.min(x, Math.max(0, vw - w));
	}
	if (h < MIN_H) {
		h = MIN_H;
		y = Math.min(y, Math.max(TASKBAR_HEIGHT, vh - h));
	}

	// Final origin safety so the whole window stays inside the viewport.
	x = Math.max(0, Math.min(x, Math.max(0, vw - w)));
	y = Math.max(TASKBAR_HEIGHT, Math.min(y, Math.max(TASKBAR_HEIGHT, vh - h)));

	return { x, y, w, h };
}

/**
 * Resize/move driven by edge or corner handles. `next` is the desired
 * absolute rect (any field may be omitted to keep the current value). Viewport
 * clamping is delegated to `clampWindowGeometry` (shared with the resize
 * action so the live-DOM and committed values never disagree).
 */
export function resizeWindowWithOrigin(
	id: string,
	next: { x?: number; y?: number; w?: number; h?: number }
): void {
	const win = windows.find((w) => w.id === id);
	if (!win || win.maximized) return;
	const c = clampWindowGeometry(next, { ...win.position, ...win.size });
	win.position = { x: c.x, y: c.y };
	win.size = { w: c.w, h: c.h };
}

function mobileSize(): { position: { x: number; y: number }; size: { w: number; h: number } } {
	const { vw, vh } = viewport();
	return {
		position: { x: 0, y: TASKBAR_HEIGHT },
		size: { w: vw, h: vh - TASKBAR_HEIGHT }
	};
}

/** True if dragging is allowed for this window right now (desktop + not maximized). */
export function canDrag(win: WindowRecord): boolean {
	return desktop && !win.maximized;
}

/** True if resizing is allowed for this window right now. */
export function canResize(win: WindowRecord): boolean {
	return desktop && !win.maximized;
}
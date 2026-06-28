/**
 * resizable — Svelte action that mounts 8 edge/corner resize handles on a
 * window. Pointer-event based with pointer capture, no external dependency.
 *
 * Handles are only mounted while `enabled` is true (desktop + not
 * maximized). Enforces the caller-provided min/max sizes; the store clamps
 * the final rect to the viewport. The dragged edge's opposite edge is held
 * fixed (the anchor), so west/north handles also move the window origin.
 *
 * Layout of handles (absolute, inside a positioned window):
 *
 *      ┌─ n ─┐
 *   nw │     │ ne
 *   w  │     │  e
 *   sw │     │ se
 *      └─ s ─┘
 */

export interface ResizableParams {
	/** When false, no handles are mounted. */
	enabled: boolean;
	/** Current absolute rect (top-left + size). */
	getRect: () => { x: number; y: number; w: number; h: number };
	/** Minimum size enforced on every handle. */
	min: { w: number; h: number };
	/** Soft maximum size (viewport cap is owned by the store). */
	max: { w: number; h: number };
	/** Pure viewport clamp owned by the store (single source of truth).
	 *  Applied during the gesture for live feedback and reused for the
	 *  committed value so the DOM and $state can never disagree. */
	clamp: (rect: { x: number; y: number; w: number; h: number }) => { x: number; y: number; w: number; h: number };
	/** Receives the final clamped rect on pointerup. */
	onResize: (rect: { x: number; y: number; w: number; h: number }) => void;
	/** Invoked on handle pointerdown so the window focuses even though the
	 *  handle stops pointerdown from bubbling to the frame's focus handler. */
	onFocus: () => void;
}

type HandleName = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const HANDLE_SIZE = 8;
const CURSORS: Record<HandleName, string> = {
	n: 'ns-resize',
	s: 'ns-resize',
	e: 'ew-resize',
	w: 'ew-resize',
	ne: 'nesw-resize',
	nw: 'nwse-resize',
	se: 'nwse-resize',
	sw: 'nesw-resize'
};

export function resizable(
	node: HTMLElement,
	params: ResizableParams
): { update: (p: ResizableParams) => void; destroy: () => void } {
	let handles: HTMLElement[] = [];

	function mountHandles() {
		destroyHandles();
		const names: HandleName[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
		for (const name of names) {
			const h = document.createElement('div');
			h.dataset.handle = name;
			h.dataset.noDrag = 'true';
			h.setAttribute('aria-hidden', 'true');
			styleHandle(h, name);
			h.addEventListener('pointerdown', (e) => onPointerDown(e, name));
			node.appendChild(h);
			handles.push(h);
		}
	}

	function destroyHandles() {
		for (const h of handles) h.remove();
		handles = [];
	}

	function styleHandle(h: HTMLElement, name: HandleName) {
		h.style.position = 'absolute';
		h.style.zIndex = '1';
		h.style.touchAction = 'none';
		h.style.cursor = CURSORS[name];
		h.style.background = 'transparent';
		const z = HANDLE_SIZE;
		const full = `left:0;right:0;`;
		const mid = `left:${z}px;right:${z}px;`;
		const leftMid = `top:${z}px;bottom:${z}px;`;
		const topBot = `left:0;top:0;bottom:0;`;
		switch (name) {
			case 'n': h.style.cssText += `${mid}top:0;height:${z}px;`; break;
			case 's': h.style.cssText += `${mid}bottom:0;height:${z}px;`; break;
			case 'w': h.style.cssText += `${leftMid}left:0;width:${z}px;`; break;
			case 'e': h.style.cssText += `${leftMid}right:0;width:${z}px;`; break;
			case 'nw': h.style.cssText += `${topBot}top:0;left:0;width:${z}px;height:${z}px;`; break;
			case 'ne': h.style.cssText += `top:0;right:0;width:${z}px;height:${z}px;`; break;
			case 'sw': h.style.cssText += `bottom:0;left:0;width:${z}px;height:${z}px;`; break;
			case 'se': h.style.cssText += `bottom:0;right:0;width:${z}px;height:${z}px;`; break;
		}
	}

	let drag: {
		ptrId: number;
		handle: HandleName;
		/** Window rect captured at pointerdown — the anchor reference. */
		rect: { x: number; y: number; w: number; h: number };
		/** Pointer position captured at pointerdown — the delta reference. */
		ptr: { x: number; y: number };
		/** Last clamped rect applied to the DOM; committed on pointerup. */
		last: { x: number; y: number; w: number; h: number };
	} | null = null;

	function onPointerDown(e: PointerEvent, handle: HandleName) {
		if (!params.enabled || e.button !== 0) return;
		params.onFocus();
		e.preventDefault();
		e.stopPropagation();
		const r = params.getRect();
		drag = {
			ptrId: e.pointerId,
			handle,
			rect: { x: r.x, y: r.y, w: r.w, h: r.h },
			ptr: { x: e.clientX, y: e.clientY },
			last: { x: r.x, y: r.y, w: r.w, h: r.h }
		};
		node.addEventListener('pointermove', onPointerMove);
		node.addEventListener('pointerup', onPointerUp);
		node.addEventListener('pointercancel', onPointerUp);
		node.setPointerCapture(e.pointerId);
	}

	function onPointerMove(e: PointerEvent) {
		if (!drag) return;
		// PURE pointer delta from the captured pointerdown position. The old
		// code measured dx/dy against the window's top-left corner. Since the
		// pointer for e/s/se/ne/sw handles starts AWAY from that corner, the
		// first frame applied the pointer's full distance from the corner as the
		// delta and the window exploded on touch (only n/w/nw worked by
		// accident). Capture the pointer separately so the delta is genuine.
		const dx = e.clientX - drag.ptr.x;
		const dy = e.clientY - drag.ptr.y;
		const s = drag.rect;
		const min = params.min;
		const max = params.max;
		let x = s.x;
		let y = s.y;
		let w = s.w;
		let h = s.h;

		const handle = drag.handle;
		// Anchor the opposite edge: e/s grow the far edge; w/n move the origin
		// and hold the far edge fixed. min/max is enforced here so the anchor is
		// preserved; the store then clamps the result to the viewport.
		if (handle.includes('e')) {
			w = clamp(s.w + dx, min.w, max.w);
		}
		if (handle.includes('s')) {
			h = clamp(s.h + dy, min.h, max.h);
		}
		if (handle.includes('w')) {
			const newW = clamp(s.w - dx, min.w, max.w);
			x = s.x + (s.w - newW);
			w = newW;
		}
		if (handle.includes('n')) {
			const newH = clamp(s.h - dy, min.h, max.h);
			y = s.y + (s.h - newH);
			h = newH;
		}

		// Clamp via the store's pure clamp (single source of truth) and apply
		// DIRECTLY to the DOM. Mutating $state here would re-render the whole
		// window subtree every frame → stutter; instead we commit once on
		// pointerup. rootStyle stays bound to the unchanged $state during the
		// gesture, so Svelte does not fight these inline style mutations.
		const c = params.clamp({ x, y, w, h });
		drag.last = c;
		node.style.left = `${c.x}px`;
		node.style.top = `${c.y}px`;
		node.style.width = `${c.w}px`;
		node.style.height = `${c.h}px`;
	}

	function onPointerUp(e: PointerEvent) {
		if (!drag) return;
		if (node.hasPointerCapture(drag.ptrId)) node.releasePointerCapture(drag.ptrId);
		// Commit the final clamped geometry to $state ONCE. rootStyle then
		// recomputes to these same inline values, so there is no visual jump.
		const last = drag.last;
		drag = null;
		node.removeEventListener('pointermove', onPointerMove);
		node.removeEventListener('pointerup', onPointerUp);
		node.removeEventListener('pointercancel', onPointerUp);
		if (last) params.onResize(last);
	}

	// Initial mount.
	if (params.enabled) mountHandles();

	return {
		update(p: ResizableParams) {
			const wasEnabled = params.enabled;
			params = p;
			if (p.enabled && !wasEnabled) mountHandles();
			else if (!p.enabled && wasEnabled) destroyHandles();
		},
		destroy() {
			destroyHandles();
			node.removeEventListener('pointermove', onPointerMove);
			node.removeEventListener('pointerup', onPointerUp);
			node.removeEventListener('pointercancel', onPointerUp);
		}
	};
}

function clamp(v: number, min: number, max: number): number {
	return Math.min(Math.max(v, min), max);
}
/**
 * draggable — Svelte action for window title bars.
 *
 * Pointer-event based, pointer capture, no external dependency, no
 * transition (tracks the pointer 1:1). The action is generic: it reports
 * absolute new positions via `onMove`; mutating the store is the caller's
 * job (keeps the action free of store knowledge).
 *
 * Disabled when `enabled` is false (maximized or below the md breakpoint).
 */

export interface DraggableParams {
	/** When false, pointerdown is ignored entirely. */
	enabled: boolean;
	/** Current window origin; read at the start of each drag. */
	getPosition: () => { x: number; y: number };
	/** Receives the new absolute top-left position during the drag. */
	onMove: (x: number, y: number) => void;
}

export function draggable(
	node: HTMLElement,
	params: DraggableParams
): { update: (p: DraggableParams) => void; destroy: () => void } {
	let active: { ptrId: number; offsetX: number; offsetY: number } | null = null;

	function onPointerDown(e: PointerEvent) {
		if (!params.enabled || e.button !== 0) return;
		// Don't start a drag from the controls.
		const target = e.target as HTMLElement;
		if (target.closest('[data-no-drag]')) return;
		e.preventDefault();
		const pos = params.getPosition();
		active = {
			ptrId: e.pointerId,
			offsetX: e.clientX - pos.x,
			offsetY: e.clientY - pos.y
		};
		node.setPointerCapture(e.pointerId);
		node.classList.add('win-dragging');
	}

	function onPointerMove(e: PointerEvent) {
		if (!active) return;
		params.onMove(e.clientX - active.offsetX, e.clientY - active.offsetY);
	}

	function onPointerUp(e: PointerEvent) {
		if (!active) return;
		if (node.hasPointerCapture(active.ptrId)) {
			node.releasePointerCapture(active.ptrId);
		}
		node.classList.remove('win-dragging');
		active = null;
	}

	node.addEventListener('pointerdown', onPointerDown);
	node.addEventListener('pointermove', onPointerMove);
	node.addEventListener('pointerup', onPointerUp);
	node.addEventListener('pointercancel', onPointerUp);

	return {
		update(p: DraggableParams) {
			params = p;
		},
		destroy() {
			node.removeEventListener('pointerdown', onPointerDown);
			node.removeEventListener('pointermove', onPointerMove);
			node.removeEventListener('pointerup', onPointerUp);
			node.removeEventListener('pointercancel', onPointerUp);
		}
	};
}
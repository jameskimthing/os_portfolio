<script lang="ts">
	import type { Component } from 'svelte';
	import { scale } from 'svelte/transition';
	import { getApp } from '$lib/apps';
	import { draggable } from '$lib/actions/draggable';
	import { resizable } from '$lib/actions/resizable';
	import {
		getActiveWindowId,
		getPrefersReducedMotion,
		canDrag,
		canResize,
		focusWindow,
		minimizeWindow,
		toggleMaximize,
		closeWindow,
		moveWindow,
		resizeWindowWithOrigin,
		clampWindowGeometry,
		TASKBAR_HEIGHT
	} from '$lib/stores/windows.svelte';
	import type { WindowRecord } from '$lib/stores/windows.svelte';

	let { window: win }: { window: WindowRecord } = $props();

	const app = $derived(getApp(win.appId));
	const isActive = $derived(getActiveWindowId() === win.id);

	// Eagerly resolve all 16px icons to URLs so the title bar can pick one
	// by basename without a per-instance dynamic import. Supports both SVG
	// placeholders and the future PNG icon pack.
	const icons16 = import.meta.glob('$lib/icons/*-16.{svg,png}', {
		eager: true,
		query: '?url',
		import: 'default'
	}) as Record<string, string>;

	const iconUrl = $derived(
		Object.entries(icons16).find(([k]) => new RegExp(`/${app?.icon ?? 'default-app'}-16\\.(svg|png)$`).test(k))?.[1] ?? ''
	);

	// Lazy-load the app component (Svelte 5 dynamic component pattern).
	let Comp = $state<Component | null>(null);
	$effect(() => {
		const def = app;
		if (!def) {
			Comp = null;
			return;
		}
		let cancelled = false;
		def.component().then((m) => {
			if (!cancelled) Comp = m.default;
		});
		return () => {
			cancelled = true;
		};
	});

	const dragEnabled = $derived(canDrag(win));
	const resizeEnabled = $derived(canResize(win));

	const rootStyle = $derived(
		win.maximized
			? `left:0;top:${TASKBAR_HEIGHT}px;width:100%;height:calc(100vh - ${TASKBAR_HEIGHT}px);z-index:${win.zIndex};`
			: `left:${win.position.x}px;top:${win.position.y}px;width:${win.size.w}px;height:${win.size.h}px;z-index:${win.zIndex};`
	);

	const titlebarStyle = $derived(
		isActive
			? 'background: linear-gradient(to right, var(--win-titlebar-from), var(--win-titlebar-to));'
			: 'background: var(--win-titlebar-inactive);'
	);

	function onRootPointerDown() {
		focusWindow(win.id);
	}

	function onDrag(x: number, y: number) {
		moveWindow(win.id, x, y);
	}

	function onResize(rect: { x: number; y: number; w: number; h: number }) {
		resizeWindowWithOrigin(win.id, rect);
	}

	// Keyboard movement: arrow keys move the window when the title bar is foc
	// (Shift = 8px, plain = 1px). Disabled when maximized.
	function onTitlebarKey(e: KeyboardEvent) {
		if (win.maximized) return;
		const step = e.shiftKey ? 8 : 1;
		switch (e.key) {
			case 'ArrowLeft': moveWindow(win.id, win.position.x - step, win.position.y); e.preventDefault(); break;
			case 'ArrowRight': moveWindow(win.id, win.position.x + step, win.position.y); e.preventDefault(); break;
			case 'ArrowUp': moveWindow(win.id, win.position.x, win.position.y - step); e.preventDefault(); break;
			case 'ArrowDown': moveWindow(win.id, win.position.x, win.position.y + step); e.preventDefault(); break;
		}
	}
</script>

{#if !win.minimized}
	<div
		class={`win-panel-raised win-frame absolute flex flex-col select-none${isActive ? ' win-active' : ''}`}
		style={rootStyle}
		role="dialog"
		aria-label={win.title}
		tabindex={-1}
		onpointerdown={onRootPointerDown}
		use:resizable={{
			enabled: resizeEnabled,
			getRect: () => ({ x: win.position.x, y: win.position.y, w: win.size.w, h: win.size.h }),
			min: { w: 280, h: 200 },
			max: { w: 4096, h: 4096 },
			clamp: clampWindowGeometry,
			onResize,
			onFocus: () => focusWindow(win.id)
		}}
		transition:scale={{ duration: getPrefersReducedMotion() ? 0 : 120, start: 0.95, opacity: 0 }}
	>
		<!-- Title bar -->
		<div
			class="flex items-center gap-1 h-7 px-1.5 win-font-chrome win-draggable"
			style={titlebarStyle}
			tabindex={0}
			role="toolbar"
			aria-label={`${win.title} title bar`}
			use:draggable={{ enabled: dragEnabled, getPosition: () => win.position, onMove: onDrag }}
			onkeydown={onTitlebarKey}
			ondblclick={() => toggleMaximize(win.id)}
		>
			{#if iconUrl}
				<img src={iconUrl} alt="" class="w-4 h-4 pointer-events-none" draggable="false" />
			{:else}
				<span class="w-4 h-4 inline-block win-panel-sunken"></span>
			{/if}
			<span class="truncate text-xs flex-1 px-1" style="color: var(--win-titlebar-text);">
				{win.title}
			</span>
			<div class="flex items-center gap-0.5" data-no-drag>
				<button
					type="button"
					class="win-button !p-0 w-4 h-3.5 flex items-center justify-center text-xs leading-none"
					aria-label="Minimize"
					title="Minimize"
					onclick={() => minimizeWindow(win.id)}
				>–</button>
				<button
					type="button"
					class="win-button !p-0 w-4 h-3.5 flex items-center justify-center text-xs leading-none"
					aria-label="Maximize"
					title="Maximize"
					onclick={() => toggleMaximize(win.id)}
				>▢</button>
				<button
					type="button"
					class="win-button !p-0 w-4 h-3.5 flex items-center justify-center text-xs leading-none"
					aria-label="Close"
					title="Close"
					onclick={() => closeWindow(win.id)}
				>✕</button>
			</div>
		</div>

		<!-- Body -->
		<div class="win-panel-sunken win-frame-body flex-1 min-h-0 overflow-auto">
			{#if Comp}
				<Comp />
			{:else if app}
				<div class="p-3 font-body text-sm">Loading {app.title}…</div>
			{:else}
				<div class="p-3 font-body text-sm">No app registered for “{win.appId}”.</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	/* Touches on window chrome drive pointer events (drag/resize) instead of
	 * panning the page. The scrollable app body keeps default touch-action so
	 * in-app scrolling still works on touch devices. */
	.win-frame {
		touch-action: none;
	}
	.win-draggable {
		touch-action: none;
	}
	.win-frame-body {
		touch-action: auto;
	}
</style>
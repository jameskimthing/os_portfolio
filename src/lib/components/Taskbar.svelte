<script lang="ts">
	import { getApp } from '$lib/apps';
	import startLogoUrl from '$lib/icons/start-logo.svg?url';
	import {
		getOpenWindows,
		getActiveWindowId,
		focusWindow,
		restoreWindow
	} from '$lib/stores/windows.svelte';

	interface Props {
		startOpen?: boolean;
		onStartClick?: () => void;
	}

	let { startOpen = false, onStartClick }: Props = $props();

	const windows = $derived(getOpenWindows());
	const activeId = $derived(getActiveWindowId());

	const icons16 = import.meta.glob('$lib/icons/*-16.{svg,png}', {
		eager: true,
		query: '?url',
		import: 'default'
	}) as Record<string, string>;

	function iconUrlFor(appId: string): string {
		const app = getApp(appId);
		const base = app?.icon ?? 'default-app';
		return Object.entries(icons16).find(([k]) => new RegExp(`/${base}-16\\.(svg|png)$`).test(k))?.[1] ?? '';
	}

	function handleWindowClick(id: string) {
		const win = windows.find((w) => w.id === id);
		if (!win) return;
		if (win.minimized) {
			restoreWindow(id);
		} else {
			focusWindow(id);
		}
	}

	let now = $state(new Date());
	$effect(() => {
		const id = setInterval(() => {
			now = new Date();
		}, 1000);
		return () => clearInterval(id);
	});

	const timeString = $derived(
		now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
	);
</script>

<div class="fixed top-0 left-0 right-0 h-8 win-panel-raised flex items-center px-1 gap-1 z-[99999]">
	<button
		type="button"
		class="win-button flex items-center gap-1 h-6 px-2"
		aria-pressed={startOpen}
		onclick={onStartClick}
	>
		{#if startLogoUrl}
			<img src={startLogoUrl} alt="" class="w-4 h-4 pointer-events-none" draggable="false" />
		{:else}
			<span class="w-4 h-4 win-panel-sunken inline-block"></span>
		{/if}
		<span class="win-font-chrome text-sm">Start</span>
	</button>

	<div class="flex-1 flex items-center gap-1 overflow-hidden min-w-0">
		{#each windows as win (win.id)}
			{@const isActive = activeId === win.id}
			{@const icon = iconUrlFor(win.appId)}
			<button
				type="button"
				class="win-button flex items-center gap-1 h-6 px-1 min-w-0 flex-1 md:flex-none md:min-w-[120px] md:max-w-[200px] justify-start"
				aria-pressed={isActive}
				onclick={() => handleWindowClick(win.id)}
			>
				{#if icon}
					<img
						src={icon}
						alt=""
						class="w-4 h-4 pointer-events-none flex-shrink-0"
						draggable="false"
					/>
				{:else}
					<span class="w-4 h-4 win-panel-sunken inline-block flex-shrink-0"></span>
				{/if}
				<span class="win-font-chrome text-xs truncate">{win.title}</span>
			</button>
		{/each}
	</div>

	<div
		class="h-6 win-panel-sunken flex items-center justify-center px-2 min-w-[4.5rem]"
		aria-live="off"
	>
		<span class="win-font-mono text-xs">{timeString}</span>
	</div>
</div>

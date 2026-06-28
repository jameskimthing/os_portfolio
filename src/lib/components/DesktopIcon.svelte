<script lang="ts">
	import type { AppDefinition } from '$lib/apps/types';
	import { openWindow } from '$lib/stores/windows.svelte';

	interface Props {
		app: AppDefinition;
		selected?: boolean;
		onSelect?: () => void;
	}

	let { app, selected = false, onSelect }: Props = $props();

	// Resolve the 32px app icon from src/lib/icons/<icon>.svg or <icon>.png.
	// The glob matches both 32px and -16 variants; the regex anchors on the
	// basename so `<icon>-16` is not picked for the 32px slot.
	const icons32 = import.meta.glob('$lib/icons/*.{svg,png}', {
		eager: true,
		query: '?url',
		import: 'default'
	}) as Record<string, string>;

	const appIconUrl = $derived(
		Object.entries(icons32).find(([k]) => new RegExp(`/${app.icon}\\.(svg|png)$`).test(k))?.[1] ?? ''
	);
	const defaultIconUrl = $derived(
		Object.entries(icons32).find(([k]) => new RegExp('/default-app\\.(svg|png)$').test(k))?.[1] ?? ''
	);
	const iconUrl = $derived(appIconUrl || defaultIconUrl);

	function openApp() {
		openWindow(app.id);
	}

	function onClick(e: MouseEvent) {
		e.stopPropagation();
		openApp();
	}

	function onKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			openApp();
		}
	}
</script>

<div
	class="w-[72px] h-[84px] flex flex-col items-center justify-start p-1 gap-1 text-center cursor-default select-none outline-none touch-manipulation"
	tabindex="0"
	role="button"
	aria-label={app.title}
	onclick={onClick}
	onkeydown={onKeyDown}
>
	{#if iconUrl}
		<img src={iconUrl} alt="" class="w-8 h-8 pointer-events-none" draggable="false" />
	{:else}
		<span class="w-8 h-8 win-panel-sunken inline-block"></span>
	{/if}
	<span
		class="text-xs win-font-chrome leading-tight line-clamp-2 px-0.5"
		class:selected-label={selected}
	>
		{app.title}
	</span>
</div>

<style>
	.selected-label {
		background-color: var(--win-highlight);
		color: var(--win-titlebar-text);
	}
</style>

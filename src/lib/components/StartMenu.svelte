<script lang="ts">
	import { listApps } from '$lib/apps';
	import { openWindow, TASKBAR_HEIGHT } from '$lib/stores/windows.svelte';

	interface Props {
		open: boolean;
		onClose: () => void;
	}

	let { open, onClose }: Props = $props();

	const apps = $derived(listApps());

	const icons16 = import.meta.glob('$lib/icons/*-16.{svg,png}', {
		eager: true,
		query: '?url',
		import: 'default'
	}) as Record<string, string>;

	function iconUrlFor(icon: string): string {
		return Object.entries(icons16).find(([k]) => new RegExp(`/${icon}-16\\.(svg|png)$`).test(k))?.[1] ?? '';
	}

	function launch(appId: string) {
		openWindow(appId);
		onClose();
	}

	let menuEl = $state<HTMLDivElement | null>(null);

	// Close on outside click. Ignore the first click to avoid closing
	// immediately when the Start button is clicked to open the menu.
	$effect(() => {
		if (!open || typeof document === 'undefined') return;
		let ignore = true;
		const timer = setTimeout(() => {
			ignore = false;
		}, 0);
		function onDocClick(e: MouseEvent) {
			if (ignore) return;
			if (menuEl && !menuEl.contains(e.target as Node)) {
				onClose();
			}
		}
		document.addEventListener('click', onDocClick);
		return () => {
			clearTimeout(timer);
			document.removeEventListener('click', onDocClick);
		};
	});

	// Focus the menu when it opens so keyboard users can navigate immediately.
	$effect(() => {
		if (open && menuEl) {
			menuEl.focus();
		}
	});

	function onKeyDown(e: KeyboardEvent) {
		const buttons = menuEl?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
		if (!buttons || buttons.length === 0) return;
		const items = Array.from(buttons);
		const idx = items.findIndex((b) => b === document.activeElement);

		if (e.key === 'ArrowDown') {
			e.preventDefault();
			const next = idx + 1 < items.length ? idx + 1 : 0;
			items[next].focus();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			const prev = idx - 1 >= 0 ? idx - 1 : items.length - 1;
			items[prev].focus();
		} else if (e.key === 'Home') {
			e.preventDefault();
			items[0].focus();
		} else if (e.key === 'End') {
			e.preventDefault();
			items[items.length - 1].focus();
		} else if (e.key === 'Escape') {
			e.preventDefault();
			onClose();
		}
	}
</script>

{#if open}
	<div
		bind:this={menuEl}
		class="win-panel-raised absolute left-0 top-8 w-[220px] flex flex-row outline-none"
		style={`z-index: 100000; max-height: calc(100vh - ${TASKBAR_HEIGHT}px);`}
		tabindex="-1"
		role="menu"
		aria-label="Start menu"
		onkeydown={onKeyDown}
	>
		<!-- Windows 95-style side strip -->
		<div
			class="w-8 flex-shrink-0 flex items-end justify-center pb-2"
			style="background-color: var(--win-highlight);"
		>
			<span
				class="text-xs win-font-chrome whitespace-nowrap"
				style="color: var(--win-titlebar-text); writing-mode: vertical-rl; transform: rotate(180deg);"
			>
				Portfolio
			</span>
		</div>

		<!-- App list -->
		<div class="flex-1 flex flex-col p-1 gap-0.5 overflow-y-auto">
			{#each apps as app (app.id)}
				<button
					type="button"
					class="w-full flex items-center gap-2 px-2 py-1 text-left outline-none app-item"
					role="menuitem"
					onclick={() => launch(app.id)}
				>
					{#if iconUrlFor(app.icon)}
						<img
							src={iconUrlFor(app.icon)}
							alt=""
							class="w-4 h-4 pointer-events-none flex-shrink-0"
							draggable="false"
						/>
					{:else}
						<span class="w-4 h-4 win-panel-sunken inline-block flex-shrink-0"></span>
					{/if}
					<span class="win-font-chrome text-sm truncate">{app.title}</span>
				</button>
			{/each}
		</div>
	</div>
{/if}

<style>
	.app-item:hover,
	.app-item:focus {
		background-color: var(--win-highlight);
		color: var(--win-titlebar-text);
	}
</style>

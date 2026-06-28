<script lang="ts">
	import { listApps } from '$lib/apps';
	import { getOpenWindows, getIsMobile, TASKBAR_HEIGHT } from '$lib/stores/windows.svelte';
	import DesktopIcon from '$lib/components/DesktopIcon.svelte';
	import Taskbar from '$lib/components/Taskbar.svelte';
	import StartMenu from '$lib/components/StartMenu.svelte';
	import WindowFrame from '$lib/components/WindowFrame.svelte';

	const apps = $derived(listApps());
	const windows = $derived(getOpenWindows());
	const isMobile = $derived(getIsMobile());

	let startMenuOpen = $state(false);
	let selectedAppId = $state<string | null>(null);

	function toggleStartMenu() {
		startMenuOpen = !startMenuOpen;
	}

	function closeStartMenu() {
		startMenuOpen = false;
	}
</script>

<div class="relative w-full h-screen overflow-hidden">
	<!-- Pixel-art desktop background: banded gradient + subtle pixel grid. -->
	<div class="desktop-bg absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
		<div class="desktop-bg-bands absolute inset-0"></div>
		<div class="desktop-bg-grid absolute inset-0"></div>
	</div>

	<!-- Desktop icon grid: top-left origin, flows down then across like Win95. -->
	{#if !isMobile}
		<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
		<div
			class="absolute inset-x-0 p-2 grid grid-flow-col grid-rows-[repeat(auto-fill,84px)] auto-cols-[72px] gap-1 content-start"
			style={`top:${TASKBAR_HEIGHT}px;height:calc(100vh - ${TASKBAR_HEIGHT}px);`}
			role="none"
			onclick={() => (selectedAppId = null)}
		>
			{#each apps as app (app.id)}
				<DesktopIcon
					{app}
					selected={selectedAppId === app.id}
					onSelect={() => (selectedAppId = app.id)}
				/>
			{/each}
		</div>
	{/if}

	<!-- Open windows, rendered in z-index order by getOpenWindows(). -->
	{#each windows as win (win.id)}
		<WindowFrame window={win} />
	{/each}

	<!-- Start menu opens downward from the taskbar Start button. -->
	<StartMenu open={startMenuOpen} onClose={closeStartMenu} />

	<!-- Taskbar is fixed to the top of the viewport. -->
	<Taskbar startOpen={startMenuOpen} onStartClick={toggleStartMenu} />
</div>

<style>
	:global(body) {
		background-color: var(--win-accent);
		background-image: none;
	}

	.desktop-bg-bands {
		--win-desktop-band-5: var(--win-accent);
		--win-desktop-band-6: var(--win-titlebar-from);

		background: linear-gradient(
			180deg,
			var(--win-desktop-band-1) 0% 16.66%,
			var(--win-desktop-band-2) 16.66% 33.33%,
			var(--win-desktop-band-3) 33.33% 50%,
			var(--win-desktop-band-4) 50% 66.66%,
			var(--win-desktop-band-5) 66.66% 83.33%,
			var(--win-desktop-band-6) 83.33% 100%
		);
	}

	:global([data-theme='modern']) .desktop-bg-bands {
		--win-desktop-band-5: var(--win-titlebar-from);
		--win-desktop-band-6: var(--win-accent);
	}

	.desktop-bg-grid {
		opacity: 0.05;
		background-image:
			linear-gradient(to bottom, var(--win-titlebar-text) 0 1px, transparent 1px),
			linear-gradient(to right, var(--win-titlebar-text) 0 1px, transparent 1px);
		background-size: 4px 4px;
	}
</style>

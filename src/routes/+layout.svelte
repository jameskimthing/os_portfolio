<script lang="ts">
	import '../app.css';
	import { initTheme } from '$lib/theme';
	import { initResponsive } from '$lib/stores/windows.svelte';

	let { children } = $props();

	// Hydrate the saved/default theme on the client.
	$effect(() => {
		initTheme();
		initResponsive();
	});
</script>

{@render children()}

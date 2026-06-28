<script lang="ts">
	import { aboutData } from '$lib/data/about';
</script>

<div
	class="h-full overflow-auto"
	style="background-color: var(--win-encarta-bg); color: var(--win-encarta-text);"
>
	<!-- Encarta 95-style menu bar chrome -->
	<div
		class="win-font-chrome text-xs px-2 py-1 border-b"
		style="background-color: var(--win-encarta-cream); border-color: var(--win-encarta-accent);"
	>
		<span class="mr-3">File</span>
		<span class="mr-3">Edit</span>
		<span class="mr-3">View</span>
		<span class="mr-3">Insert</span>
		<span class="mr-3">Format</span>
		<span>Help</span>
	</div>

	<div class="flex min-h-full">
		<!-- Left sidebar: Encarta navigation tree -->
		<aside
			class="hidden sm:block w-36 shrink-0 p-2 border-r"
			style="background-color: var(--win-encarta-sidebar); border-color: var(--win-encarta-accent);"
		>
			<div class="win-font-chrome text-sm font-bold mb-3" style="color: var(--win-encarta-gold);">
				ENCARTA
			</div>
			<nav class="space-y-0.5 text-xs">
				<div
					class="px-1 py-0.5"
					style="background-color: var(--win-encarta-cream); color: var(--win-encarta-text);"
				>
					Article
				</div>
				<div class="px-1 py-0.5 opacity-80">A-Z Index</div>
				<div class="px-1 py-0.5 opacity-80">Categories</div>
				<div class="px-1 py-0.5 opacity-80">Media</div>
				<div class="px-1 py-0.5 opacity-80">Timeline</div>
				<div class="px-1 py-0.5 opacity-80">Atlas</div>
			</nav>
		</aside>

		<!-- Main encyclopedia article -->
		<main class="flex-1 min-w-0 p-4">
			<!-- Article header band -->
			<div
				class="p-3 mb-4 border-l-4"
				style="background-color: var(--win-encarta-cream); border-color: var(--win-encarta-gold);"
			>
				<h1 class="win-font-chrome text-xl font-bold mb-1">{aboutData.name}</h1>
				<p class="text-sm" style="color: var(--win-encarta-accent);">
					{aboutData.role} · {aboutData.location}
				</p>
			</div>

			<!-- Lead photo and bio -->
			<div class="flex flex-col sm:flex-row gap-4 mb-4">
				<figure class="win-panel-raised p-1 shrink-0">
					{#if aboutData.photoUrl}
						<img
							src={aboutData.photoUrl}
							alt={`Photo of ${aboutData.name}`}
							class="w-32 h-32 object-cover block"
						/>
					{:else}
						<div
							class="w-32 h-32 flex items-center justify-center text-xs text-center px-2"
							style="background-color: var(--win-encarta-cream);"
						>
							Photo<br />placeholder
						</div>
					{/if}
					<figcaption class="text-[10px] text-center mt-1" style="color: var(--win-encarta-accent);">
						Portrait
					</figcaption>
				</figure>

				<div class="flex-1 min-w-0">
					<p class="text-sm leading-relaxed">{aboutData.bio}</p>
				</div>
			</div>

			<!-- Gold section divider -->
			<div class="h-px mb-4" style="background-color: var(--win-encarta-gold);"></div>

			<section class="mb-4">
				<h2
					class="win-font-chrome text-base font-bold mb-2"
					style="color: var(--win-encarta-accent);"
				>
					Background
				</h2>
				<ul class="list-disc list-inside text-sm leading-relaxed space-y-1">
					{#each aboutData.background as bullet}
						<li>{bullet}</li>
					{/each}
				</ul>
			</section>

			<!-- "See also" reference box -->
			<div
				class="win-panel-raised p-2 text-xs"
				style="background-color: var(--win-encarta-cream);"
			>
				<span class="font-bold" style="color: var(--win-encarta-gold);">See also:</span>
				<span class="opacity-80">Experience, Projects, Resume</span>
			</div>
		</main>
	</div>
</div>

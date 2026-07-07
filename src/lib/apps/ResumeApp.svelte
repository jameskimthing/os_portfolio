<script lang="ts">
	import { resumeData } from '$lib/data/resume';
	import { aboutData } from '$lib/data/about';
	import { contactInfo } from '$lib/data/contacts';
	import { jobs } from '$lib/data/experience';
</script>

<div
	class="h-full flex flex-col win-font-chrome text-xs select-none"
	style="background-color: var(--win-bg); color: var(--win-text);"
>
	<!-- Quick View menubar -->
	<div
		class="flex items-center gap-4 px-2 py-1 border-b"
		style="border-color: var(--win-border-dark);"
	>
		<span class="px-1">File</span>
		<span class="px-1">View</span>
		<span class="px-1">Help</span>
	</div>

	<!-- Quick View toolbar: zoom only -->
	<div
		class="flex items-center gap-1 px-2 py-1 border-b"
		style="background-color: var(--win-bg); border-color: var(--win-border-dark);"
	>
		<button type="button" class="win-button !px-2 h-6 flex items-center gap-1" title="Zoom Out">
			<svg viewBox="0 0 10 10" class="w-3 h-3" aria-hidden="true">
				<path d="M1 4h4M6 6l3 3" stroke="currentColor" stroke-width="1" />
			</svg>
			Out
		</button>
		<button type="button" class="win-button !px-2 h-6 flex items-center justify-center" title="Zoom">
			100%
		</button>
		<button type="button" class="win-button !px-2 h-6 flex items-center gap-1" title="Zoom In">
			<svg viewBox="0 0 10 10" class="w-3 h-3" aria-hidden="true">
				<path d="M1 4h4M3 2v4M6 6l3 3" stroke="currentColor" stroke-width="1" />
			</svg>
			In
		</button>

		{#if resumeData.resumeUrl}
			<div class="ml-auto">
				<a
					href={resumeData.resumeUrl}
					target="_blank"
					rel="noopener noreferrer"
					download
					class="win-button inline-flex items-center gap-1 no-underline"
				>
					<svg viewBox="0 0 10 10" class="w-3 h-3" aria-hidden="true">
						<path d="M5 1v5M3 5l2 2 2-2M1 9h8" stroke="currentColor" stroke-width="1" fill="none" />
					</svg>
					Download
				</a>
			</div>
		{/if}
	</div>

	<!-- Preview pane -->
	<div class="flex-1 overflow-auto p-4" style="background-color: var(--win-quickview-pane);">
		<div class="max-w-2xl mx-auto">
			<div class="mb-2 text-sm" style="color: var(--win-text);">Resume.pdf — preview</div>

			{#if resumeData.resumeUrl}
				<div class="win-panel-sunken h-[560px]">
					<iframe src={resumeData.resumeUrl} title="Resume PDF" class="w-full h-full block"></iframe>
				</div>
			{:else}
				<div
					class="p-8 min-h-[560px] shadow-sm"
					style="background-color: var(--win-quickview-bg); font-family: 'Times New Roman', Times, serif;"
				>
					<h1 class="text-center text-3xl font-bold mb-1">{aboutData.name}</h1>
					<p class="text-center text-sm mb-6">
						{aboutData.role} · {aboutData.location} · {contactInfo.email}
					</p>

					<section class="mb-5">
						<h2
							class="text-sm font-bold border-b mb-2 uppercase tracking-wide"
							style="border-color: var(--win-text);"
						>
							Summary
						</h2>
						<p class="text-xs leading-relaxed">{aboutData.bio}</p>
					</section>

					<section class="mb-5">
						<h2
							class="text-sm font-bold border-b mb-2 uppercase tracking-wide"
							style="border-color: var(--win-text);"
						>
							Experience
						</h2>
						{#each jobs as job}
							<div class="mb-3">
								<div class="flex justify-between items-baseline">
									<span class="font-bold text-sm">{job.company}</span>
									<span class="text-xs font-mono">{job.startDate} — {job.endDate}</span>
								</div>
								<div class="text-sm italic mb-1">{job.role}</div>
								<ul class="list-disc pl-5 text-xs space-y-0.5">
									{#each job.bullets as bullet}
										<li>{bullet}</li>
									{/each}
								</ul>
							</div>
						{/each}
					</section>

					<section class="mb-5">
						<h2
							class="text-sm font-bold border-b mb-2 uppercase tracking-wide"
							style="border-color: var(--win-text);"
						>
							Education
						</h2>
Bachelor in Information Science + Data Science, University of Illinois Urbana-Champaign — Freshman.
					</section>

					<section>
						<h2
							class="text-sm font-bold border-b mb-2 uppercase tracking-wide"
							style="border-color: var(--win-text);"
						>
							Skills
						</h2>
<p class="text-xs leading-relaxed">
	Web (Intermediate–Advanced): JavaScript, TypeScript, React, Svelte, SvelteKit, HTML, CSS, Tailwind CSS.<br />
	Backend (Intermediate–Advanced): AWS, GCP, Firebase, Supabase, Docker, Node.js, Express, REST API, SEO.<br />
	AI/ML (Novice–Intermediate): TensorFlow, Python (NumPy, Matplotlib, Pandas), NLP, LSTMs, time series, text embedding, vector search.<br />
	Mobile (Intermediate): Flutter, Dart, React Native.<br />
	Other: Web scraping, caching, proxies, custom auth, Swagger, Linux, Godot, Unity, Three.js, browser extension development.
</p>
					</section>
				</div>
			{/if}
		</div>
	</div>

	<!-- Status bar -->
	<div
		class="flex items-center justify-between px-2 py-0.5 border-t"
		style="background-color: var(--win-quickview-status); border-color: var(--win-border-dark);"
	>
		<span>24 KB</span>
		<span>Page 1 of 1</span>
	</div>
</div>

<script lang="ts">
	import { jobs } from '$lib/data/experience';
	import { aboutData } from '$lib/data/about';
	import { contactInfo } from '$lib/data/contacts';

	const rulerInches = [0, 1, 2, 3, 4, 5, 6];
	const halfInches = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5];
</script>

<div
	class="h-full flex flex-col win-font-chrome text-xs select-none"
	style="background-color: var(--win-bg); color: var(--win-text);"
>
	<!-- WordPad menubar -->
	<div
		class="flex items-center gap-4 px-2 py-1 border-b"
		style="border-color: var(--win-border-dark);"
	>
		<span class="px-1">File</span>
		<span class="px-1">Edit</span>
		<span class="px-1">View</span>
		<span class="px-1">Insert</span>
		<span class="px-1">Format</span>
		<span class="px-1">Help</span>
	</div>

	<!-- Toolbar: New / Open / Save / Print / Print Preview / Find -->
	<div
		class="flex items-center gap-1 px-2 py-1 border-b"
		style="background-color: var(--win-wordpad-toolbar); border-color: var(--win-border-dark);"
	>
		<button type="button" class="win-button !p-0 w-7 h-6 flex items-center justify-center" title="New">
			<svg viewBox="0 0 10 10" class="w-3 h-3" aria-hidden="true">
				<rect x="1" y="1" width="6" height="8" fill="none" stroke="currentColor" stroke-width="1" />
				<path d="M7 1 L7 3 L9 3" fill="none" stroke="currentColor" stroke-width="1" />
			</svg>
		</button>
		<button type="button" class="win-button !p-0 w-7 h-6 flex items-center justify-center" title="Open">
			<svg viewBox="0 0 12 10" class="w-3 h-3" aria-hidden="true">
				<path d="M1 2h3l1 1h6v6H1V2z" fill="none" stroke="currentColor" stroke-width="1" />
			</svg>
		</button>
		<button type="button" class="win-button !p-0 w-7 h-6 flex items-center justify-center" title="Save">
			<svg viewBox="0 0 10 10" class="w-3 h-3" aria-hidden="true">
				<rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1" />
				<rect x="3" y="5" width="4" height="3" fill="none" stroke="currentColor" stroke-width="1" />
				<path d="M2 1h6v2H2z" fill="currentColor" />
			</svg>
		</button>
		<div class="w-px h-5 mx-0.5" style="background-color: var(--win-border-dark);"></div>
		<button type="button" class="win-button !p-0 w-7 h-6 flex items-center justify-center" title="Print">
			<svg viewBox="0 0 12 10" class="w-3 h-3" aria-hidden="true">
				<rect x="2" y="4" width="8" height="5" fill="none" stroke="currentColor" stroke-width="1" />
				<rect x="3" y="1" width="6" height="4" fill="none" stroke="currentColor" stroke-width="1" />
				<path d="M4 7h4" stroke="currentColor" stroke-width="1" />
			</svg>
		</button>
		<button type="button" class="win-button !p-0 w-7 h-6 flex items-center justify-center" title="Print Preview">
			<svg viewBox="0 0 12 10" class="w-3 h-3" aria-hidden="true">
				<rect x="1" y="2" width="6" height="7" fill="none" stroke="currentColor" stroke-width="1" />
				<circle cx="8" cy="4" r="3" fill="none" stroke="currentColor" stroke-width="1" />
				<path d="M10 6l1 1" stroke="currentColor" stroke-width="1" />
			</svg>
		</button>
		<button type="button" class="win-button !p-0 w-7 h-6 flex items-center justify-center" title="Find">
			<svg viewBox="0 0 10 10" class="w-3 h-3" aria-hidden="true">
				<circle cx="4" cy="4" r="3" fill="none" stroke="currentColor" stroke-width="1" />
				<path d="M6 6l3 3" stroke="currentColor" stroke-width="1" />
			</svg>
		</button>
	</div>

	<!-- Format bar -->
	<div
		class="flex items-center gap-2 px-2 py-1 border-b"
		style="background-color: var(--win-wordpad-toolbar); border-color: var(--win-border-dark);"
	>
		<div class="win-panel-sunken px-1 py-0.5 w-24">Arial</div>
		<div class="win-panel-sunken px-1 py-0.5 w-10 text-right">10</div>
		<div class="w-px h-5 mx-0.5" style="background-color: var(--win-border-dark);"></div>
		<div class="flex gap-0.5">
			<button type="button" class="win-button !p-0 w-6 h-5 flex items-center justify-center font-bold" title="Bold">
				B
			</button>
			<button type="button" class="win-button !p-0 w-6 h-5 flex items-center justify-center italic" title="Italic">
				I
			</button>
			<button type="button" class="win-button !p-0 w-6 h-5 flex items-center justify-center underline" title="Underline">
				U
			</button>
		</div>
		<div class="w-px h-5 mx-0.5" style="background-color: var(--win-border-dark);"></div>
		<div class="flex gap-0.5">
			<button type="button" class="win-button !p-0 w-6 h-5 flex items-center justify-center" title="Align Left">
				<svg viewBox="0 0 12 10" class="w-3 h-3" aria-hidden="true">
					<path d="M1 1h10M1 4h7M1 7h9" stroke="currentColor" stroke-width="1" />
				</svg>
			</button>
			<button type="button" class="win-button !p-0 w-6 h-5 flex items-center justify-center" title="Center">
				<svg viewBox="0 0 12 10" class="w-3 h-3" aria-hidden="true">
					<path d="M1 1h10M2.5 4h7M2 7h8" stroke="currentColor" stroke-width="1" />
				</svg>
			</button>
			<button type="button" class="win-button !p-0 w-6 h-5 flex items-center justify-center" title="Align Right">
				<svg viewBox="0 0 12 10" class="w-3 h-3" aria-hidden="true">
					<path d="M1 1h10M4 4h7M3 7h9" stroke="currentColor" stroke-width="1" />
				</svg>
			</button>
		</div>
	</div>

	<!-- Workspace -->
	<div class="flex-1 overflow-auto p-4" style="background-color: var(--win-bg);">
		<div class="mx-auto" style="width: 600px;">
			<!-- Ruler -->
			<div
				class="relative h-6 mb-1"
				style="background-color: var(--win-wordpad-ruler);"
			>
				<!-- Margin guides -->
				<div
					class="absolute top-0 bottom-0"
					style="left: 72px; width: 2px; background-color: var(--win-wordpad-margin);"
				></div>
				<div
					class="absolute top-0 bottom-0"
					style="right: 72px; width: 2px; background-color: var(--win-wordpad-margin);"
				></div>

				<!-- Inch marks -->
				{#each rulerInches as inch}
					<div
						class="absolute bottom-0"
						style="left: {inch * 96}px; height: 10px; width: 1px; background-color: var(--win-text);"
					></div>
					<div class="absolute bottom-2 text-[9px]" style="left: {inch * 96 + 2}px;">
						{inch}"
					</div>
				{/each}

				<!-- Half-inch marks -->
				{#each halfInches as inch}
					<div
						class="absolute bottom-0"
						style="left: {inch * 96}px; height: 6px; width: 1px; background-color: var(--win-text);"
					></div>
				{/each}
			</div>

			<!-- Page -->
			<div
				class="min-h-[700px]"
				style="background-color: var(--win-wordpad-page);"
			>
				<!-- Margin guides + content -->
				<div
					class="mx-[72px] min-h-[700px] border-l border-r py-8"
					style="border-color: var(--win-wordpad-margin); font-family: 'Times New Roman', Times, serif;"
				>
					<h1 class="text-center text-2xl font-bold mb-1">{aboutData.name}</h1>
					<p class="text-center text-sm mb-1">{aboutData.role}</p>
					<p class="text-center text-sm mb-6">
						{aboutData.location} · {contactInfo.email}
					</p>

					<h2 class="text-sm font-bold border-b mb-2" style="border-color: var(--win-text);">
						Experience
					</h2>

					{#each jobs as job}
						<div class="mb-4">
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
				</div>
			</div>
		</div>
	</div>

	<!-- Status bar -->
	<div
		class="flex items-center justify-between px-2 py-0.5 border-t"
		style="background-color: var(--win-bg); border-color: var(--win-border-dark);"
	>
		<span>Ready</span>
		<span>100%</span>
	</div>
</div>

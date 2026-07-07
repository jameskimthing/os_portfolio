<script lang="ts">
	import { certificates, type Certificate } from '$lib/data/certificates';

	type TabId = 'all' | 'year' | 'featured';

	let activeTab = $state<TabId>('all');

	const tabs = [
		{ id: 'all' as const, label: 'All' },
		{ id: 'year' as const, label: 'By Year' },
		{ id: 'featured' as const, label: 'Featured' }
	];

	const professionalCerts = $derived(certificates.filter((cert) => cert.kind === 'professional'));
	const courseCerts = $derived(certificates.filter((cert) => cert.kind === 'course'));

	const yearGroups = $derived(
		Object.entries(
			certificates.reduce<Record<string, Certificate[]>>((acc, cert) => {
				if (!cert.date) return acc;
				const year = cert.date.slice(0, 4);
				(acc[year] ??= []).push(cert);
				return acc;
			}, {})
		)
			.map(([year, certs]) => ({ year, certs }))
			.sort((a, b) => Number(b.year) - Number(a.year))
	);

	const featured = $derived(professionalCerts);

	function setTab(id: TabId) {
		activeTab = id;
	}
</script>

{#snippet certificateRow(cert: Certificate)}
	<li class="cert-row">
		<div class="seal" aria-hidden="true">
			<svg viewBox="0 0 24 24" width="40" height="40" class="seal-svg">
				<rect x="8" y="1" width="8" height="13" fill="var(--win-encarta-gold)" />
				<circle cx="12" cy="8" r="5" fill="var(--win-encarta-gold)" />
				<rect x="11" y="4" width="2" height="5" fill="var(--win-titlebar-text)" />
				<path
					d="M6 14 L12 22 L18 14 H14 L12 18 L10 14 Z"
					fill="var(--win-encarta-gold)"
				/>
			</svg>
		</div>
		<div class="cert-info">
			<p class="cert-name">{cert.name}</p>
			<p class="cert-issuer">{cert.issuer}</p>
			{#if cert.date}
				<p class="cert-date">{cert.date}</p>
			{/if}
			<div class="verify-row">
				<span class="verify-label">Verification:</span>
				<input
					type="text"
					readonly
					value={cert.verifyUrl || 'Not available'}
					class="verify-field"
				/>
				{#if cert.verifyUrl}
					<a
						href={cert.verifyUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="win-button verify-button"
					>
						Verify
					</a>
				{/if}
			</div>
		</div>
	</li>
{/snippet}

<div class="h-full overflow-auto p-4 flex items-start justify-center">
	<div class="property-sheet win-panel-raised">
		<div class="tab-strip" role="tablist" aria-label="Certificate categories">
			{#each tabs as tab}
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === tab.id}
					class="tab"
					class:active={activeTab === tab.id}
					onclick={() => setTab(tab.id)}
				>
					{tab.label}
				</button>
			{/each}
		</div>

		<div class="sheet-body win-panel-sunken">
			{#if activeTab === 'all'}
				<ul class="cert-list">
					<li class="year-header">Professional Certifications</li>
					{#each professionalCerts as cert}
						{@render certificateRow(cert)}
					{/each}
					<li class="year-header">Other Certifications</li>
					{#each courseCerts as cert}
						{@render certificateRow(cert)}
					{/each}
				</ul>
			{:else if activeTab === 'year'}
				<ul class="cert-list">
					{#each yearGroups as group}
						<li class="year-header">{group.year}</li>
						{#each group.certs as cert}
							{@render certificateRow(cert)}
						{/each}
					{/each}
				</ul>
			{:else}
				<p class="featured-note">Featured credentials — post-exam professional certifications.</p>
				<ul class="cert-list">
					{#each featured as cert}
						{@render certificateRow(cert)}
					{/each}
				</ul>
			{/if}
		</div>

		<div class="button-row">
			<button type="button" class="win-button">OK</button>
			<button type="button" class="win-button">Cancel</button>
			<button type="button" class="win-button">Apply</button>
		</div>
	</div>
</div>

<style>
	.property-sheet {
		width: 460px;
		height: 340px;
		max-width: 100%;
		display: flex;
		flex-direction: column;
		background-color: var(--win-bg);
	}

	.tab-strip {
		display: flex;
		gap: 2px;
		padding: 4px 8px 0;
		background-color: var(--win-bg);
	}

	.tab {
		appearance: none;
		border: 2px solid;
		border-color: var(--win-bg-light) var(--win-border-dark) var(--win-border-dark) var(--win-bg-light);
		background-color: var(--win-bg);
		color: var(--win-text);
		font-family: var(--font-chrome), monospace;
		font-size: 12px;
		padding: 2px 12px;
		cursor: default;
		user-select: none;
	}

	.tab.active {
		background-color: var(--win-wordpad-page);
		border-bottom-color: var(--win-wordpad-page);
		color: var(--win-highlight);
		position: relative;
		z-index: 1;
	}

	.sheet-body {
		flex: 1 1 auto;
		overflow: auto;
		background-color: var(--win-wordpad-page);
		margin: 0 8px;
		padding: 4px;
	}

	.cert-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.cert-row {
		display: flex;
		gap: 12px;
		padding: 8px;
		border-bottom: 1px solid var(--win-border-dark);
	}

	.cert-row:last-child {
		border-bottom: none;
	}

	.seal {
		flex-shrink: 0;
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.seal-svg {
		display: block;
		image-rendering: pixelated;
	}

	.cert-info {
		flex: 1;
		min-width: 0;
	}

	.cert-name {
		margin: 0;
		font-weight: 700;
		font-size: 13px;
		color: var(--win-text);
	}

	.cert-issuer {
		margin: 0;
		font-size: 12px;
		color: var(--win-text);
	}

	.cert-date {
		margin: 2px 0 0;
		font-family: var(--font-mono), monospace;
		font-size: 11px;
		color: var(--win-border-dark);
	}

	.verify-row {
		display: flex;
		align-items: center;
		gap: 4px;
		margin-top: 4px;
	}

	.verify-label {
		font-family: var(--font-mono), monospace;
		font-size: 10px;
		color: var(--win-text);
	}

	.verify-field {
		flex: 1;
		min-width: 0;
		font-family: var(--font-mono), monospace;
		font-size: 10px;
		color: var(--win-text);
		background-color: var(--win-wordpad-page);
		padding: 2px 4px;
		border: none;
		outline: none;
	}

	.verify-button {
		font-size: 11px;
		padding: 2px 8px;
		text-decoration: none;
		color: var(--win-text);
	}

	.year-header {
		font-family: var(--font-chrome), monospace;
		font-size: 12px;
		font-weight: 700;
		padding: 6px 8px 2px;
		color: var(--win-highlight);
		border-bottom: 1px solid var(--win-border-dark);
	}

	.featured-note {
		margin: 0;
		padding: 6px 8px;
		font-size: 11px;
		color: var(--win-text);
	}

	.button-row {
		display: flex;
		justify-content: flex-end;
		gap: 8px;
		padding: 8px;
		background-color: var(--win-bg);
	}
</style>

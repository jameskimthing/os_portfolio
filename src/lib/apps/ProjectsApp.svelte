<script lang="ts">
	import { projects } from '$lib/data/projects';

	const bannerText = '✦ Welcome to my projects corner ✦';
	const bannerColors = [
		'--win-gc-heading',
		'--win-gc-link',
		'--win-gc-text',
		'--win-gc-accent',
		'--win-gc-visit'
	];
</script>

<div class="starfield h-full overflow-auto p-4">
	<div class="gc-page">
		<header class="marquee-box" aria-hidden="true">
			<div class="marquee-track win-font-chrome">
				{#each bannerText.split('') as char, i}
					<span
						class="marquee-char"
						style="color: var({bannerColors[i % bannerColors.length]});"
					>
						{char === ' ' ? '\u00A0' : char}
					</span>
				{/each}
			</div>
		</header>

		{#each projects as project, i}
			<article class="gc-row">
				<div class="gc-construction" aria-hidden="true">
					<span class="gc-construction-label">🚧 Under Construction</span>
				</div>

				<h2 class="gc-title win-font-chrome">{project.name}</h2>
				<p class="gc-desc">{project.description}</p>

				<div class="gc-tags">
					{#each project.tech as tag}
						<span class="gc-tag">{tag}</span>
					{/each}
				</div>

				<a
					href={project.url}
					target="_blank"
					rel="noopener noreferrer"
					class="gc-link"
				>
					Visit »
				</a>
			</article>

			{#if i < projects.length - 1}
				<hr class="gc-fire" aria-hidden="true" />
			{/if}
		{/each}

		<footer class="gc-footer">
			<div class="gc-counter win-font-mono">visitor counter 00000042</div>
			<div class="gc-badges">
				<div class="gc-badge">Best viewed in Netscape Navigator 4.0</div>
				<div class="gc-badge">Made with Notepad</div>
			</div>
		</footer>
	</div>
</div>

<style>
	.starfield {
		background-color: var(--win-gc-bg);
		background-image:
			radial-gradient(circle, var(--win-titlebar-text) 1px, transparent 1px),
			radial-gradient(circle, var(--win-titlebar-text) 1px, transparent 1px);
		background-size: 32px 32px, 16px 16px;
		background-position: 0 0, 8px 8px;
		image-rendering: pixelated;
	}

	.gc-page {
		max-width: 640px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.marquee-box {
		overflow: hidden;
		background-color: var(--win-gc-bg-light);
		border: 2px solid var(--win-gc-accent);
		padding: 4px 0;
	}

	.marquee-track {
		display: inline-block;
		white-space: nowrap;
		font-size: 18px;
		animation: marquee 12s linear infinite;
	}

	.marquee-char {
		display: inline-block;
		white-space: pre;
	}

	.gc-row {
		position: relative;
		padding: 12px;
		border: 2px solid var(--win-gc-secondary);
		background-color: var(--win-gc-bg);
	}

	.gc-construction {
		position: relative;
		height: 18px;
		margin-bottom: 10px;
		background: repeating-linear-gradient(
			45deg,
			var(--win-gc-accent) 0 8px,
			var(--win-gc-bg) 8px 16px
		);
		animation: barberpole 0.8s linear infinite;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.gc-construction-label {
		font-family: var(--font-chrome), monospace;
		font-size: 11px;
		color: var(--win-gc-highlight);
		animation: blink 1s step-end infinite;
		text-shadow: none;
	}

	.gc-title {
		margin: 0 0 6px;
		font-size: 20px;
		color: var(--win-gc-heading);
	}

	.gc-desc {
		margin: 0 0 10px;
		font-size: 14px;
		line-height: 1.4;
		color: var(--win-gc-text);
	}

	.gc-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-bottom: 10px;
	}

	.gc-tag {
		font-family: var(--font-mono), monospace;
		font-size: 10px;
		padding: 1px 5px;
		border: 1px solid var(--win-gc-secondary);
		color: var(--win-gc-secondary);
	}

	.gc-link {
		font-family: var(--font-chrome), monospace;
		font-size: 14px;
		color: var(--win-gc-link);
		text-decoration: underline;
	}

	.gc-link:hover {
		color: var(--win-gc-accent);
	}

	.gc-fire {
		border: 0;
		height: 8px;
		margin: 0;
		background-image: linear-gradient(
			90deg,
			var(--win-gc-accent) 0 20%,
			var(--win-gc-highlight) 20% 40%,
			var(--win-gc-heading) 40% 60%,
			var(--win-gc-link) 60% 80%,
			var(--win-gc-visit) 80% 100%
		);
		background-size: 200% 100%;
		animation: fire-marquee 1s linear infinite;
	}

	.gc-footer {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding-bottom: 16px;
	}

	.gc-counter {
		background-color: var(--win-gc-bg-light);
		color: var(--win-gc-text);
		border: 2px inset var(--win-gc-secondary);
		padding: 4px 10px;
		font-size: 13px;
	}

	.gc-badges {
		display: flex;
		gap: 10px;
	}

	.gc-badge {
		width: 88px;
		height: 31px;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		background-color: var(--win-gc-bg-light);
		color: var(--win-gc-secondary);
		border: 2px solid var(--win-gc-accent);
		font-family: var(--font-mono), monospace;
		font-size: 8px;
		line-height: 1.1;
		padding: 2px;
	}

	@keyframes marquee {
		from {
			transform: translateX(100%);
		}
		to {
			transform: translateX(-100%);
		}
	}

	@keyframes barberpole {
		from {
			background-position: 0 0;
		}
		to {
			background-position: 11.31px 11.31px;
		}
	}

	@keyframes blink {
		0%, 100% {
			opacity: 1;
		}
		50% {
			opacity: 0;
		}
	}

	@keyframes fire-marquee {
		from {
			background-position: 0 0;
		}
		to {
			background-position: 200% 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee-track,
		.gc-construction,
		.gc-construction-label,
		.gc-fire {
			animation: none !important;
		}

		.marquee-track {
			transform: none;
		}
	}
</style>

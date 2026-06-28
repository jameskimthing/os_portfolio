<script lang="ts">
	/**
	 * RecycleBinApp — Windows 98 "Blue Screen of Death" easter egg parody.
	 *
	 * Body content only (the window manager provides the window frame).
	 * The app opens on a nostalgic fatal-exception BSOD, then reveals a
	 * junk-drawer list of fake "deleted" files as the actual punchline.
	 */

	interface TrashItem {
		name: string;
		originalLocation: string;
		dateDeleted: string;
		size: string;
	}

	const trashItems: TrashItem[] = [
		{ name: 'Discarded_IDEAS.TXT', originalLocation: 'C:\\My Documents\\Ideas', dateDeleted: '1999-04-14', size: '0 KB' },
		{ name: 'Old_resume.doc', originalLocation: 'C:\\My Documents\\Work', dateDeleted: '2001-11-02', size: '44 KB' },
		{ name: 'Mysterious.bat', originalLocation: 'C:\\WINDOWS\\TEMP', dateDeleted: '1998-07-22', size: '2 KB' },
		{ name: 'Boring_meeting_notes.txt', originalLocation: 'C:\\My Documents\\Notes', dateDeleted: '2002-03-08', size: '1 KB' },
		{ name: 'Embarrassing_photo.bmp', originalLocation: 'C:\\My Pictures\\Scanned', dateDeleted: '2000-12-31', size: '666 KB' }
	];

	let bsodCleared = $state(false);

	function continueButton(): void {
		bsodCleared = true;
	}

	function anyKey(e: KeyboardEvent): void {
		if (!bsodCleared && e.key !== 'Tab' && !e.metaKey && !e.ctrlKey && !e.altKey) {
			e.preventDefault();
			bsodCleared = true;
		}
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="bsod-root flex h-full flex-col"
	tabindex="-1"
	onkeydown={anyKey}
>
	<!-- BSOD body -->
	<div class="bsod-screen flex flex-col gap-4 overflow-auto p-6">
		<p class="bsod-head">Windows</p>
		<p class="bsod-body">
			A fatal exception 0E has occurred at 0028:C0011E36 in VXD VMM(01) + 00010E36.
			The current application will be terminated.
		</p>
		<ul class="bsod-list list-disc pl-6">
			<li>Press any key to terminate the current application.</li>
			<li>
				Press CTRL+ALT+DEL to restart your computer. You will lose any unsaved information in all
				applications.
			</li>
		</ul>

		<!-- Reveal / easter egg -->
		<div class="trash-panel mt-4 flex flex-col gap-3 p-3">
			<h2 class="trash-heading text-2xl">Just kidding 🙂</h2>
			<p class="trash-intro text-sm">
				Your files are safe. Here is what is actually taking up space in the Recycle Bin:
			</p>

			<div class="win-panel-sunken trash-table-wrap overflow-auto">
				<table class="trash-table w-full text-left text-xs">
					<thead>
						<tr>
							<th class="trash-th">Name</th>
							<th class="trash-th">Original location</th>
							<th class="trash-th">Date deleted</th>
							<th class="trash-th text-right">Size</th>
						</tr>
					</thead>
					<tbody>
						{#each trashItems as item, i (item.name)}
							<tr class="trash-row" class:trash-row-alt={i % 2 === 1}>
								<td class="trash-td">{item.name}</td>
								<td class="trash-td">{item.originalLocation}</td>
								<td class="trash-td">{item.dateDeleted}</td>
								<td class="trash-td text-right">{item.size}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>

	<!-- BSOD-style action line -->
	<div class="bsod-footer flex items-center justify-between gap-3 p-3">
		<span class="bsod-footer-text text-sm">
			{bsodCleared ? 'Press any key to continue... just kidding again.' : 'Press any key to continue'}
		</span>
		<button
			type="button"
			class="win-button bsod-button text-sm"
			onclick={continueButton}
			disabled={bsodCleared}
		>
			{bsodCleared ? 'System recovered' : 'Close'}
		</button>
	</div>
</div>

<style>
	.bsod-root {
		background-color: var(--win-bsod-bg);
		color: var(--win-bsod-text);
		font-family: ui-monospace, 'Courier New', monospace;
	}

	.bsod-screen {
		flex: 1 1 auto;
	}

	.bsod-head {
		font-size: 1.25rem;
		font-weight: bold;
	}

	.bsod-body,
	.bsod-list {
		font-size: 0.95rem;
		line-height: 1.5;
	}

	.bsod-list li {
		margin-bottom: 0.25rem;
	}

	.trash-panel {
		background-color: var(--win-trash-bg);
		color: var(--win-trash-text);
		border: 2px solid var(--win-trash-border);
	}

	.trash-heading {
		color: var(--win-bsod-accent);
		font-weight: bold;
	}

	.trash-table-wrap {
		background-color: var(--win-bg);
	}

	.trash-table {
		border-collapse: collapse;
		width: 100%;
	}

	.trash-th {
		background-color: var(--win-trash-border);
		color: var(--win-bsod-text);
		font-weight: bold;
		padding: 4px 8px;
		border-bottom: 2px solid var(--win-trash-highlight);
		white-space: nowrap;
	}

	.trash-td {
		padding: 4px 8px;
		border-bottom: 1px solid var(--win-trash-border);
		white-space: nowrap;
	}

	.trash-row:hover {
		background-color: var(--win-trash-highlight);
		color: var(--win-bsod-text);
	}

	.trash-row-alt {
		background-color: color-mix(in srgb, var(--win-trash-border) 20%, transparent);
	}

	.bsod-footer {
		border-top: 2px solid var(--win-bsod-text);
	}

	.bsod-footer-text {
		opacity: 0.9;
	}

	.bsod-button {
		min-width: 90px;
	}

	.bsod-button:disabled {
		opacity: 0.7;
		cursor: default;
	}
</style>

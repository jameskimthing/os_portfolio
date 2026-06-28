<script lang="ts">
	import { contactInfo } from '$lib/data/contacts';

	let subject = $state('');
	let body = $state('');
	let selectedTab = $state<'message' | 'info'>('message');

	const mailtoHref = $derived(
		`mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
	);

	const statusColors = {
		online: 'var(--win-icq-online)',
		away: 'var(--win-icq-away)',
		offline: 'var(--win-icq-offline)'
	} as const;

	type Status = keyof typeof statusColors;

	interface Buddy {
		name: string;
		status: Status;
		detail: string;
		type: 'email' | 'link';
	}

	const buddies: Buddy[] = [
		{ name: 'James Kim', status: 'online', detail: contactInfo.email, type: 'email' },
		{ name: 'GitHub', status: 'online', detail: contactInfo.github, type: 'link' },
		{ name: 'LinkedIn', status: 'away', detail: contactInfo.linkedin, type: 'link' },
		{ name: 'Personal Site', status: 'offline', detail: contactInfo.links[0]?.url ?? '#', type: 'link' },
		{ name: 'Blog', status: 'offline', detail: contactInfo.links[1]?.url ?? '#', type: 'link' }
	];
</script>

<div class="h-full flex flex-col" style="background-color: var(--win-icq-bg); color: var(--win-text);">
	<!-- ICQ title / status bar -->
	<div
		class="flex items-center gap-2 px-2 py-1 border-b text-xs"
		style="background-color: var(--win-icq-tab-active); border-color: var(--win-border-dark);"
	>
		<span class="win-font-chrome font-bold" style="color: var(--win-icq-uin);">ICQ</span>
		<span class="win-font-mono" style="color: var(--win-icq-uin);">UIN: 123-456-789</span>
		<span class="ml-auto flex items-center gap-1">
			<span class="w-2 h-2 rounded-full" style="background-color: var(--win-icq-online);"></span>
			Online
		</span>
	</div>

	<!-- Menu bar chrome -->
	<div
		class="win-font-chrome text-xs px-2 py-1 border-b"
		style="background-color: var(--win-icq-bg); border-color: var(--win-border-dark);"
	>
		<span class="mr-3">ICQ</span>
		<span class="mr-3">User</span>
		<span class="mr-3">Services</span>
		<span class="mr-3">Contacts</span>
		<span class="mr-3">Security</span>
		<span>Help</span>
	</div>

	<div class="flex-1 min-h-0 flex flex-col sm:flex-row overflow-auto">
		<!-- Buddy list -->
		<aside
			class="w-full sm:w-40 shrink-0 border-b sm:border-b-0 sm:border-r"
			style="background-color: var(--win-icq-bg); border-color: var(--win-border-dark);"
		>
			<div class="px-2 py-1 text-xs font-bold" style="background-color: var(--win-icq-tab);">
				Online ({buddies.filter((b) => b.status !== 'offline').length})
			</div>
			<ul class="text-xs">
				{#each buddies.filter((b) => b.status !== 'offline') as buddy}
					<li>
						<a
							href={buddy.type === 'email' ? `mailto:${buddy.detail}` : buddy.detail}
							target={buddy.type === 'link' ? '_blank' : undefined}
							rel={buddy.type === 'link' ? 'noopener noreferrer' : undefined}
							class="flex items-center gap-1 px-2 py-0.5 no-underline hover:bg-[var(--win-highlight)] hover:text-[var(--win-titlebar-text)] focus:bg-[var(--win-highlight)] focus:text-[var(--win-titlebar-text)]"
							style="color: var(--win-text);"
						>
							<span
								class="w-2 h-2 rounded-full shrink-0"
								style="background-color: {statusColors[buddy.status]};"
							></span>
							<span class="truncate">{buddy.name}</span>
						</a>
					</li>
				{/each}
			</ul>

			<div class="px-2 py-1 text-xs font-bold" style="background-color: var(--win-icq-tab);">
				Offline ({buddies.filter((b) => b.status === 'offline').length})
			</div>
			<ul class="text-xs">
				{#each buddies.filter((b) => b.status === 'offline') as buddy}
					<li>
						<a
							href={buddy.type === 'email' ? `mailto:${buddy.detail}` : buddy.detail}
							target={buddy.type === 'link' ? '_blank' : undefined}
							rel={buddy.type === 'link' ? 'noopener noreferrer' : undefined}
							class="flex items-center gap-1 px-2 py-0.5 no-underline opacity-70 hover:bg-[var(--win-highlight)] hover:text-[var(--win-titlebar-text)] focus:bg-[var(--win-highlight)] focus:text-[var(--win-titlebar-text)]"
							style="color: var(--win-text);"
						>
							<span
								class="w-2 h-2 rounded-full shrink-0"
								style="background-color: {statusColors[buddy.status]};"
							></span>
							<span class="truncate">{buddy.name}</span>
						</a>
					</li>
				{/each}
			</ul>
		</aside>

		<!-- Chat / message pane -->
		<div class="flex-1 min-w-0 flex flex-col" style="background-color: var(--win-icq-msg-bg);">
			<!-- Tabs -->
			<div class="flex text-xs border-b" style="border-color: var(--win-border-dark);">
				<button
					type="button"
					class="px-3 py-1"
					class:font-bold={selectedTab === 'message'}
					style={selectedTab === 'message'
						? 'background-color: var(--win-icq-tab-active);'
						: 'background-color: var(--win-icq-tab);'}
					onclick={() => (selectedTab = 'message')}
				>
					Message
				</button>
				<button
					type="button"
					class="px-3 py-1"
					class:font-bold={selectedTab === 'info'}
					style={selectedTab === 'info'
						? 'background-color: var(--win-icq-tab-active);'
						: 'background-color: var(--win-icq-tab);'}
					onclick={() => (selectedTab = 'info')}
				>
					Info
				</button>
			</div>

			{#if selectedTab === 'message'}
				<div class="flex-1 p-2 overflow-auto text-sm">
					<div class="mb-2">
						<span class="win-font-mono text-xs" style="color: var(--win-icq-uin);">System:</span>
						<span class="text-xs">
							Send a message to James. Your email client will open when you click Send.
						</span>
					</div>
				</div>

				<form
					class="p-2 border-t flex flex-col gap-2"
					style="background-color: var(--win-icq-bg); border-color: var(--win-border-dark);"
					onsubmit={(e) => e.preventDefault()}
				>
					<label class="flex flex-col gap-1 text-xs">
						Subject
						<input type="text" bind:value={subject} class="win-panel-sunken p-1 text-xs" />
					</label>
					<label class="flex flex-col gap-1 text-xs">
						Message
						<textarea
							bind:value={body}
							rows={3}
							class="win-panel-sunken p-1 text-xs resize-none"
						></textarea>
					</label>
					<a href={mailtoHref} class="win-button inline-block self-start no-underline text-xs">
						Send
					</a>
				</form>
			{:else}
				<div class="flex-1 p-2 overflow-auto text-sm space-y-2">
					<div class="win-panel-raised p-2" style="background-color: var(--win-icq-bg);">
						<div class="text-xs font-bold mb-1" style="color: var(--win-icq-uin);">Email</div>
						<a
							href={`mailto:${contactInfo.email}`}
							class="text-xs hover:underline no-underline"
							style="color: var(--win-icq-uin);"
						>
							{contactInfo.email}
						</a>
					</div>
					<div class="win-panel-raised p-2" style="background-color: var(--win-icq-bg);">
						<div class="text-xs font-bold mb-1" style="color: var(--win-icq-uin);">Links</div>
						<div class="flex flex-col gap-1">
							<a
								href={contactInfo.github}
								target="_blank"
								rel="noopener noreferrer"
								class="text-xs hover:underline no-underline"
								style="color: var(--win-icq-uin);"
							>
								GitHub
							</a>
							<a
								href={contactInfo.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								class="text-xs hover:underline no-underline"
								style="color: var(--win-icq-uin);"
							>
								LinkedIn
							</a>
							{#each contactInfo.links as link}
								<a
									href={link.url}
									target="_blank"
									rel="noopener noreferrer"
									class="text-xs hover:underline no-underline"
									style="color: var(--win-icq-uin);"
								>
									{link.label}
								</a>
							{/each}
						</div>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>

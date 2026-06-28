<script lang="ts">
	/**
	 * MinesweeperApp — classic Win95 Minesweeper (beginner 9x9 / 10 mines).
	 *
	 * Body content only (the window manager provides the window frame).
	 *
	 * Correctness notes:
	 *  - Mines are placed AFTER the first reveal, never on the first-clicked
	 *    cell or any of its 8 neighbors (classic fair-start rule).
	 *  - Revealing an empty (adjacentMines===0) cell flood-fills the
	 *    connected empty region and its numbered border via an explicit
	 *    stack (iterative, no recursion blowup).
	 *  - Win = every non-mine cell revealed (flags not required). On win,
	 *    all mines are auto-flagged and the timer stops.
	 *  - Lose = a mine was revealed. All mines are revealed, the hit mine
	 *    gets a red background, the timer stops.
	 *  - Chord: left-clicking a revealed NUMBER cell whose flagged-neighbor
	 *    count equals its number reveals all unflagged neighbors (can lose).
	 *  - Touch: a "Flag mode" toggle and long-press both flag, since
	 *    right-click is unavailable on touch.
	 */

	interface Cell {
		isMine: boolean;
		isRevealed: boolean;
		isFlagged: boolean;
		adjacentMines: number;
		/** The mine that ended the game (red background). */
		isHit: boolean;
	}

	type GameState = 'idle' | 'playing' | 'won' | 'lost';

	let { rows = 9, cols = 9, mineCount = 10 }: { rows?: number; cols?: number; mineCount?: number } = $props();

	function makeGrid(r: number, c: number): Cell[][] {
		return Array.from({ length: r }, () =>
			Array.from({ length: c }, () => ({
				isMine: false,
				isRevealed: false,
				isFlagged: false,
				adjacentMines: 0,
				isHit: false
			}))
		);
	}

	// svelte-ignore state_referenced_locally
	let grid = $state<Cell[][]>(makeGrid(rows, cols));
	let gameState = $state<GameState>('idle');
	let firstClickDone = $state(false);
	let seconds = $state(0);
	let flagMode = $state(false);
	/** Mouse is held down on a cell — drives the "oh no" smiley. */
	let pressing = $state(false);

	// ---- derived counts -------------------------------------------------

	const flagCount = $derived(
		grid.reduce((acc, r) => acc + r.reduce((a, c) => a + (c.isFlagged ? 1 : 0), 0), 0)
	);
	/** Mine counter: mines minus flags, floored at 0 (classic display). */
	const minesLeft = $derived(Math.max(0, mineCount - flagCount));

	const smiley = $derived(
		gameState === 'won' ? '😎' : gameState === 'lost' ? '😵' : pressing ? '😮' : '🙂'
	);

	// ---- timer via $effect ----------------------------------------------

	let timerId: ReturnType<typeof setInterval> | null = null;
	$effect(() => {
		// re-runs only when gameState transitions
		if (gameState === 'playing') {
			timerId = setInterval(() => {
				seconds += 1;
			}, 1000);
			return () => {
				if (timerId) clearInterval(timerId);
				timerId = null;
			};
		}
	});

	// ---- helpers --------------------------------------------------------

	function inBounds(r: number, c: number): boolean {
		return r >= 0 && r < rows && c >= 0 && c < cols;
	}

	function neighbors(r: number, c: number): Array<[number, number]> {
		const out: Array<[number, number]> = [];
		for (let dr = -1; dr <= 1; dr++) {
			for (let dc = -1; dc <= 1; dc++) {
				if (dr === 0 && dc === 0) continue;
				if (inBounds(r + dr, c + dc)) out.push([r + dr, c + dc]);
			}
		}
		return out;
	}

	/** Place mines avoiding the first-clicked cell and its neighbors. */
	function placeMines(safeR: number, safeC: number): void {
		const safe = new Set<string>();
		safe.add(`${safeR},${safeC}`);
		for (const [r, c] of neighbors(safeR, safeC)) safe.add(`${r},${c}`);

		// Candidate cells eligible to hold a mine.
		const eligible: Array<[number, number]> = [];
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (!safe.has(`${r},${c}`)) eligible.push([r, c]);
			}
		}

		// Shuffle (Fisher–Yates) then take the first mineCount.
		for (let i = eligible.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[eligible[i], eligible[j]] = [eligible[j], eligible[i]];
		}

		const placed = eligible.slice(0, Math.min(mineCount, eligible.length));
		for (const [r, c] of placed) grid[r][c].isMine = true;

		// Compute adjacency counts.
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (grid[r][c].isMine) continue;
				let n = 0;
				for (const [nr, nc] of neighbors(r, c)) if (grid[nr][nc].isMine) n += 1;
				grid[r][c].adjacentMines = n;
			}
		}
	}

	/** Flood-fill reveal of the empty region + numbered border. */
	function floodReveal(startR: number, startC: number): void {
		const stack: Array<[number, number]> = [[startR, startC]];
		while (stack.length) {
			const [r, c] = stack.pop()!;
			const cell = grid[r][c];
			if (cell.isRevealed || cell.isFlagged || cell.isMine) continue;
			cell.isRevealed = true;
			if (cell.adjacentMines === 0) {
				for (const [nr, nc] of neighbors(r, c)) {
					const nb = grid[nr][nc];
					if (!nb.isRevealed && !nb.isFlagged && !nb.isMine) stack.push([nr, nc]);
				}
			}
		}
	}

	function checkWin(): void {
		let revealedSafe = 0;
		const totalSafe = rows * cols - mineCount;
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (grid[r][c].isRevealed && !grid[r][c].isMine) revealedSafe += 1;
			}
		}
		if (revealedSafe === totalSafe) {
			// Auto-flag remaining mines for the satisfying finish.
			for (let r = 0; r < rows; r++) {
				for (let c = 0; c < cols; c++) {
					if (grid[r][c].isMine) grid[r][c].isFlagged = true;
				}
			}
			gameState = 'won';
		}
	}

	function gameOver(hitR: number, hitC: number): void {
		// Reveal every mine; mark the one that was hit.
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (grid[r][c].isMine) grid[r][c].isRevealed = true;
			}
		}
		grid[hitR][hitC].isHit = true;
		gameState = 'lost';
	}

	// ---- actions --------------------------------------------------------

	function reveal(r: number, c: number): void {
		if (gameState === 'won' || gameState === 'lost') return;
		const cell = grid[r][c];
		if (cell.isRevealed || cell.isFlagged) return;

		if (!firstClickDone) {
			placeMines(r, c);
			firstClickDone = true;
			gameState = 'playing';
		}

		if (cell.isMine) {
			cell.isRevealed = true;
			gameOver(r, c);
			return;
		}

		floodReveal(r, c);
		checkWin();
	}

	/** Chord: reveal neighbors of a number cell if flag count matches. */
	function chord(r: number, c: number): void {
		if (gameState !== 'playing') return;
		const cell = grid[r][c];
		if (!cell.isRevealed || cell.adjacentMines === 0) return;
		let flagged = 0;
		for (const [nr, nc] of neighbors(r, c)) if (grid[nr][nc].isFlagged) flagged += 1;
		if (flagged !== cell.adjacentMines) return;
		// Reveal every unflagged neighbor — may hit a mine and lose.
		for (const [nr, nc] of neighbors(r, c)) {
			const nb = grid[nr][nc];
			if (!nb.isFlagged && !nb.isRevealed) {
				if (nb.isMine) {
					nb.isRevealed = true;
					gameOver(nr, nc);
					return;
				}
				floodReveal(nr, nc);
			}
		}
		checkWin();
	}

	function toggleFlag(r: number, c: number): void {
		if (gameState === 'won' || gameState === 'lost') return;
		const cell = grid[r][c];
		if (cell.isRevealed) return;
		cell.isFlagged = !cell.isFlagged;
	}

	/** Primary cell click — handles reveal, chord, and flag-mode. */
	function onCellActivate(r: number, c: number): void {
		const cell = grid[r][c];
		if (flagMode) {
			toggleFlag(r, c);
			return;
		}
		if (cell.isRevealed) {
			chord(r, c);
			return;
		}
		reveal(r, c);
	}

	function onContextMenu(e: MouseEvent, r: number, c: number): void {
		e.preventDefault();
		toggleFlag(r, c);
	}

	// Keyboard handler per focused cell button.
	function onCellKey(e: KeyboardEvent, r: number, c: number): void {
		if (e.key === 'f' || e.key === 'F') {
			e.preventDefault();
			toggleFlag(r, c);
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			onCellActivate(r, c);
		}
	}

	// ---- long-press (touch flagging) ------------------------------------

	let pressTimer: ReturnType<typeof setTimeout> | null = null;
	let longPressed = false;
	/** Suppresses the synthetic click that follows a touch tap/long-press. */
	let suppressClick = false;

	function onTouchStart(r: number, c: number): void {
		longPressed = false;
		suppressClick = false;
		pressTimer = setTimeout(() => {
			longPressed = true;
			suppressClick = true;
			toggleFlag(r, c);
		}, 450);
	}
	function clearPress(): void {
		if (pressTimer) {
			clearTimeout(pressTimer);
			pressTimer = null;
		}
	}
	function onTouchEnd(e: TouchEvent, r: number, c: number): void {
		clearPress();
		// We handle activation here; swallow the trailing synthetic click.
		suppressClick = true;
		e.preventDefault();
		if (longPressed) {
			longPressed = false;
			return;
		}
		onCellActivate(r, c);
	}

	/** Click handler — guarded so touch taps don't double-activate. */
	function handleClick(r: number, c: number): void {
		if (suppressClick) {
			suppressClick = false;
			return;
		}
		onCellActivate(r, c);
	}

	// ---- reset ----------------------------------------------------------

	function reset(): void {
		if (timerId) clearInterval(timerId);
		timerId = null;
		grid = makeGrid(rows, cols);
		gameState = 'idle';
		firstClickDone = false;
		seconds = 0;
		pressing = false;
	}

	// ---- view helpers ---------------------------------------------------

	const NUMBER_COLORS: Record<number, string> = {
		1: 'var(--ms-1)',
		2: 'var(--ms-2)',
		3: 'var(--ms-3)',
		4: 'var(--ms-4)',
		5: 'var(--ms-5)',
		6: 'var(--ms-6)',
		7: 'var(--ms-7)',
		8: 'var(--ms-8)'
	};
</script>

<!-- Classic Minesweeper number colors as scoped CSS vars (game semantics). -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="ms-root inline-block select-none p-2 win-font-body"
	style="color: var(--win-text);"
	oncontextmenu={(e) => e.preventDefault()}
>
	<!-- Header: mine counter | smiley reset | timer -->
	<div class="win-panel-sunken flex items-center justify-between gap-2 p-1 mb-2">
		<div class="win-panel-raised px-1.5 py-0.5 win-font-mono text-base tabular-nums" style="color: var(--ms-3); background: var(--win-bg);">
			{minesLeft.toString().padStart(3, '0')}
		</div>
		<button
			type="button"
			class="win-button flex items-center justify-center text-lg leading-none px-2 py-0.5"
			onclick={reset}
			aria-label="Reset game"
		>
			{smiley}
		</button>
		<div class="win-panel-raised px-1.5 py-0.5 win-font-mono text-base tabular-nums" style="color: var(--ms-3); background: var(--win-bg);">
			{Math.min(seconds, 999).toString().padStart(3, '0')}
		</div>
	</div>

	<!-- Flag-mode toggle (touch users) -->
	<div class="mb-2 flex items-center gap-2">
		<button
			type="button"
			class="win-button px-2 py-0.5 text-xs"
			aria-pressed={flagMode}
			onclick={() => (flagMode = !flagMode)}
		>
			🚩 Flag mode: {flagMode ? 'ON' : 'OFF'}
		</button>
		<span class="text-xs opacity-70">Right-click or long-press also flags.</span>
	</div>

	<!-- Grid -->
	<div
		class="win-panel-sunken p-1 inline-grid gap-0"
		style="grid-template-columns: repeat({cols}, var(--ms-cell));"
	>
		{#each grid as row, r}
			{#each row as cell, c}
				{#if cell.isRevealed}
					<div
						class="ms-cell ms-revealed flex items-center justify-center text-sm font-bold win-font-mono"
						class:ms-mine-hit={cell.isHit}
						style={cell.adjacentMines > 0 ? `color: ${NUMBER_COLORS[cell.adjacentMines]};` : ''}
					>
						{#if cell.isMine}
							<span aria-hidden="true">💣</span>
						{:else if cell.adjacentMines > 0}
							{cell.adjacentMines}
						{/if}
					</div>
				{:else}
					<button
						type="button"
						class="ms-cell ms-button win-button flex items-center justify-center text-sm leading-none"
						class:ms-flagged={cell.isFlagged}
						aria-label="Row {r + 1}, column {c + 1}{cell.isFlagged ? ', flagged' : ''}"
						ondragstart={(e) => e.preventDefault()}
						onmousedown={() => (pressing = true)}
						onmouseup={() => (pressing = false)}
						onmouseleave={() => (pressing = false)}
						onclick={() => handleClick(r, c)}
						oncontextmenu={(e) => onContextMenu(e, r, c)}
						onkeydown={(e) => onCellKey(e, r, c)}
						ontouchstart={() => onTouchStart(r, c)}
						ontouchend={(e) => onTouchEnd(e, r, c)}
						ontouchcancel={clearPress}
					>
						{#if cell.isFlagged}
							<span aria-hidden="true">🚩</span>
						{/if}
					</button>
				{/if}
			{/each}
		{/each}
	</div>

	{#if gameState === 'won'}
		<p class="mt-2 text-sm">You win! Time: {seconds}s 🎉</p>
	{:else if gameState === 'lost'}
		<p class="mt-2 text-sm">Boom. Click the smiley to try again.</p>
	{/if}
</div>

<style>
	.ms-root {
		/* Classic Minesweeper number colors (fixed game semantics). */
		--ms-1: #0000ff; /* blue   */
		--ms-2: #008000; /* green  */
		--ms-3: #ff0000; /* red    */
		--ms-4: #000080; /* dk blue*/
		--ms-5: #800000; /* dk red */
		--ms-6: #008080; /* teal   */
		--ms-7: #000000; /* black  */
		--ms-8: #808080; /* gray   */
		--ms-hit: #ff0000; /* red    */
		--ms-cell: 22px;
	}

	.ms-cell {
		width: var(--ms-cell);
		height: var(--ms-cell);
	}

	/* Override .win-button's default padding so cells stay square. */
	.ms-button {
		padding: 0;
		line-height: 1;
	}

	.ms-revealed {
		border: 1px solid var(--win-border-dark);
		background-color: var(--win-bg);
	}

	.ms-flagged {
		font-size: 13px;
	}

	.ms-mine-hit {
		background-color: var(--ms-hit);
	}
</style>

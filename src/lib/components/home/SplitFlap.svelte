<script>
	import { onMount, untrack } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { inview } from '$lib/utils/inview.js';

	/**
	 * A departures board: one tile per character. When the text changes, each
	 * tile flips forward through the alphabet until it reaches its letter, so
	 * tiles land at different moments, like the real thing.
	 *
	 * The server renders the finished text. On the client the board goes blank
	 * and flips in when it scrolls into view (or straight away, with `now`).
	 * Reduced motion gets the finished text and no flipping.
	 *
	 * @type {{text: string, cells?: number, now?: boolean, tick?: number, onsettle?: () => void}}
	 */
	let { text, cells = 0, now = false, tick = 34, onsettle } = $props();

	const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.$%+×→-';
	const width = $derived(Math.max(cells, text.length));
	/** @param {string} t */
	const pad = (t) => t.toUpperCase().padEnd(width, ' ').split('');

	/** What the tiles show while flipping; null means "the finished text". */
	let shown = $state(/** @type {string[] | null} */ (null));
	let armed = $state(false);
	const tiles = $derived(shown ?? pad(text));
	/** @type {ReturnType<typeof setInterval> | undefined} */
	let timer;

	/** @param {string[]} target */
	function flipTo(target) {
		let current = shown ?? target.map(() => ' ');
		timer = setInterval(() => {
			let done = true;
			current = current.map((c, i) => {
				const goal = target[i];
				if (c === goal) return c;
				done = false;
				const at = CHARS.indexOf(c);
				if (at < 0 || !CHARS.includes(goal)) return goal;
				return CHARS[(at + 1) % CHARS.length];
			});
			shown = current;
			if (done) {
				clearInterval(timer);
				onsettle?.();
			}
		}, tick);
	}

	// Whenever the text changes (and the board is live), flip to it.
	$effect(() => {
		if (prefersReducedMotion.current) {
			shown = null;
			return;
		}
		const target = pad(text);
		// flipTo reads `shown`; untracked, so each step doesn't restart the flip.
		if (armed) untrack(() => flipTo(target));
		return () => clearInterval(timer);
	});

	onMount(() => {
		if (!prefersReducedMotion.current) shown = pad('');
		if (now) armed = true;
	});
</script>

<span class="board" use:inview={() => (armed = true)}>
	<span class="tiles" aria-hidden="true">
		{#each tiles as c, i (i)}
			<span class="tile" class:gap={c === ' '}>
				{#key c}<span class="face">{c}</span>{/key}
			</span>
		{/each}
	</span>
	<span class="sr-only">{text}</span>
</span>

<style>
	.board {
		display: inline-block;
		max-width: 100%;
	}
	.tiles {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.08em;
	}
	.tile {
		position: relative;
		display: inline-grid;
		place-items: center;
		width: 0.78em;
		height: 1.2em;
		overflow: hidden;
		border-radius: 0.12em;
		background: var(--flap-bg, var(--color-code-bg));
		color: var(--flap-ink, var(--color-code-ink));
		font-family: var(--font-mono);
		font-weight: var(--weight-medium);
		line-height: 1;
		perspective: 4em;
	}
	/* The hinge across the middle of every tile. */
	.tile::after {
		content: '';
		position: absolute;
		inset: calc(50% - 0.5px) 0 auto;
		height: 1px;
		background: rgb(0 0 0 / 0.45);
	}
	.tile.gap {
		opacity: 0.55;
	}
	.face {
		display: block;
		animation: flap 90ms ease-out;
		transform-origin: 50% 50%;
	}
	@keyframes flap {
		from {
			transform: rotateX(-80deg);
			opacity: 0.4;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.face {
			animation: none;
		}
	}
</style>

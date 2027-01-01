<script>
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import Icon from '$lib/components/Icon.svelte';

	/**
	 * The doorway to the game on Home: a slow walk through its first level,
	 * and a button. The game's code is fetched only when this scrolls into
	 * view, so Home stays light. With reduced motion it is one still frame;
	 * without JavaScript it is a plain link.
	 */

	/** @type {HTMLCanvasElement | undefined} */
	let canvas = $state();
	/** @type {typeof import('$lib/game/preview.js').startPreview | undefined} */
	let startPreview = $state();

	$effect(() => {
		if (canvas && startPreview)
			return startPreview(canvas, { still: prefersReducedMotion.current });
	});

	onMount(() => {
		if (!canvas) return;
		const watcher = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				watcher.disconnect();
				void import('$lib/game/preview.js').then((preview) => {
					startPreview = preview.startPreview;
				});
			},
			{ rootMargin: '200px' }
		);
		watcher.observe(canvas);
		return () => watcher.disconnect();
	});
</script>

<a class="door" href="/play">
	<canvas
		bind:this={canvas}
		class:showing={!!startPreview}
		width="420"
		height="140"
		aria-hidden="true"
	></canvas>
	<span class="button">Play <Icon name="arrow-right" size={18} /></span>
</a>

<style>
	.door {
		position: relative;
		display: block;
		overflow: hidden;
		border-radius: var(--radius-md);
		/* Shown until the picture arrives: the game's own night-black. */
		background: var(--color-code-bg);
		aspect-ratio: 3 / 1;
	}
	canvas {
		display: block;
		width: 100%;
		height: 100%;
		opacity: 0;
		image-rendering: pixelated;
		image-rendering: crisp-edges;
		transition: opacity var(--motion-slow) var(--ease);
	}
	canvas.showing {
		opacity: 1;
	}
	.button {
		position: absolute;
		bottom: var(--space-4);
		left: var(--space-4);
	}
	.door:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 3px;
	}
	@media (max-width: 820px) {
		.door {
			aspect-ratio: 2 / 1;
		}
	}
</style>

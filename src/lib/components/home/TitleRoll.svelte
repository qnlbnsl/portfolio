<script>
	import { onMount } from 'svelte';
	import { reducedMotion } from '$lib/utils/inview.js';

	/**
	 * A job title that spins through every title I've held, like a slot
	 * machine, and lands on the last one. It runs once on load and again on
	 * hover. The box is as wide as the longest title and nothing follows it on
	 * the line, so the box never grows or shrinks while it rolls. The server
	 * renders only the final title, so without JavaScript (or with reduced
	 * motion) the sentence just reads normally.
	 * @type {{titles: string[]}}
	 */
	let { titles } = $props();

	/** How long each title stays, in milliseconds. */
	const HOLD = 1500;
	const last = $derived(titles.length - 1);
	let live = $state(false);
	let index = $state(0);
	let rolling = $state(false);

	function roll() {
		if (rolling) return;
		rolling = true;
		index = 0;
		let step = 0;
		const next = () => {
			step += 1;
			index = step;
			// Each title holds long enough to be read.
			if (step < last) setTimeout(next, HOLD);
			else rolling = false;
		};
		setTimeout(next, HOLD);
	}

	onMount(() => {
		if (reducedMotion()) return;
		live = true;
		// Start once the headline has landed.
		setTimeout(roll, 600);
	});
</script>

{#if live}
	<span class="roll" class:rolling style="--i: {index}" onpointerenter={roll} role="presentation">
		<span class="stack" aria-hidden="true">
			{#each titles as title (title)}
				<span class="item">{title}</span>
			{/each}
		</span>
		<span class="sr-only">{titles[last]}</span>
	</span>
{:else}
	<span class="final">{titles[last]}</span>
{/if}

<style>
	.roll {
		display: inline-block;
		height: 1lh;
		overflow: hidden;
		vertical-align: bottom;
		cursor: default;
	}
	.stack {
		display: block;
		transform: translateY(calc(var(--i) * -1lh));
		transition: transform 500ms cubic-bezier(0.3, 1.45, 0.5, 1);
	}
	.item {
		display: block;
		width: max-content;
		height: 1lh;
		white-space: nowrap;
	}
	.rolling .item {
		color: var(--color-accent);
	}
	.item,
	.final {
		font-weight: var(--weight-medium);
	}
</style>

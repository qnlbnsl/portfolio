<script>
	import { onMount } from 'svelte';
	import { reducedMotion } from '$lib/utils/inview.js';

	/**
	 * The old site's trick, brought back: a field of random characters that
	 * only shows inside a soft spotlight under the pointer, and reshuffles as
	 * it moves. It sits behind the content and never takes a click.
	 * @type {{children: import('svelte').Snippet}}
	 */
	let { children } = $props();

	const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789{}[]<>/=+*#$%&';
	let field = $state('');
	let width = $state(0);
	let height = $state(0);
	let x = $state(-999);
	let y = $state(-999);
	let still = false;
	let last = 0;

	function shuffle() {
		// One monospace character is about 0.6em wide and one line 1.25em tall, at 14px.
		const length = Math.ceil((width / 8.4) * (height / 17.5) * 1.1);
		let text = '';
		for (let i = 0; i < length; i++) text += CHARS[Math.floor(Math.random() * CHARS.length)];
		field = text;
	}

	/** @param {PointerEvent} event */
	function move(event) {
		const box = /** @type {HTMLElement} */ (event.currentTarget).getBoundingClientRect();
		x = event.clientX - box.left;
		y = event.clientY - box.top;
		const now = performance.now();
		if (!still && now - last > 70) {
			last = now;
			shuffle();
		}
	}

	onMount(() => {
		still = reducedMotion();
		shuffle();
	});
</script>

<div
	class="cipher"
	bind:clientWidth={width}
	bind:clientHeight={height}
	style="--x: {x}px; --y: {y}px"
	onpointermove={move}
	onpointerleave={() => ((x = -999), (y = -999))}
	role="presentation"
>
	<div class="glow" aria-hidden="true"></div>
	<div class="field" aria-hidden="true">{field}</div>
	<div class="content">{@render children()}</div>
</div>

<style>
	.cipher {
		position: relative;
		overflow: hidden;
		isolation: isolate;
	}
	.glow,
	.field {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.glow {
		background: radial-gradient(
			420px circle at var(--x) var(--y),
			var(--color-panel-raised),
			transparent 70%
		);
	}
	.field {
		overflow: hidden;
		font-family: var(--font-mono);
		font-size: 14px;
		line-height: 1.25;
		color: var(--color-panel-accent);
		word-break: break-all;
		opacity: 0.55;
		-webkit-mask-image: radial-gradient(240px circle at var(--x) var(--y), #000, transparent 75%);
		mask-image: radial-gradient(240px circle at var(--x) var(--y), #000, transparent 75%);
		user-select: none;
	}
	.content {
		position: relative;
	}
</style>

<script>
	import { inview } from '$lib/utils/inview.js';

	/**
	 * A figure that counts up from zero the first time it scrolls into view.
	 * The server renders the final value, and screen readers only ever get that.
	 * @type {{to: number, decimals?: number, prefix?: string, suffix?: string, duration?: number}}
	 */
	let { to, decimals = 0, prefix = '', suffix = '', duration = 1400 } = $props();

	let value = $state(to);
	const text = $derived(`${prefix}${value.toFixed(decimals)}${suffix}`);

	function run() {
		const start = performance.now();
		/** @param {number} now */
		const tick = (now) => {
			const t = Math.min(1, (now - start) / duration);
			// Fast at first, settling slowly onto the number.
			value = to * (1 - Math.pow(2, -10 * t));
			if (t < 1) requestAnimationFrame(tick);
			else value = to;
		};
		value = 0;
		requestAnimationFrame(tick);
	}
</script>

<span class="count" use:inview={run}
	><span aria-hidden="true">{text}</span><span class="sr-only"
		>{prefix}{to.toFixed(decimals)}{suffix}</span
	></span
>

<style>
	.count {
		font-variant-numeric: tabular-nums;
	}
</style>

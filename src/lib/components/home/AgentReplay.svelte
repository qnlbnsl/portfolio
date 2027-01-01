<script>
	import { inview } from '$lib/utils/inview.js';

	const chunks = ['P', 'INE', 'APPLE'];
	let fixed = $state(false);
</script>

<div use:inview class="replay">
	<p class="meta">133 review items → 80 agents → 1 merge</p>
	<svg class="workers" viewBox="0 0 420 90" aria-hidden="true">
		{#each Array(4).keys() as row (row)}
			<path
				d={'M10 45 C45 45 36 ' +
					(15 + 20 * row) +
					' 72 ' +
					(15 + 20 * row) +
					' H348 C384 ' +
					(15 + 20 * row) +
					' 375 45 410 45'}
			/>
			{#each Array(20).keys() as column (column)}
				<circle cx={77 + column * 14} cy={15 + row * 20} r="4.5" style:--order={column} />
			{/each}
		{/each}
		<rect x="4" y="39" width="12" height="12" />
		<path class="merge" d="M410 37l8 8-8 8-8-8Z" />
	</svg>
	<p>130 fixed · 3 open · 5,762 tests passed</p>
	<div class="sample">
		<p class="meta">First real reply · replay</p>
		<div class="messages" aria-live="polite">
			{#key fixed}
				{#each fixed ? [chunks.join('')] : chunks as chunk, i (chunk)}
					<span style:--order={i}>{chunk}</span>
				{/each}
			{/key}
		</div>
		<p>
			{fixed
				? 'With the same ID on all three pieces, the page puts them back together. The test now requires exactly one new box with the whole reply.'
				: 'The code that passed the reply from the agent to the engine dropped the message ID. The engine gave each piece a new one.'}
		</p>
		<button onclick={() => (fixed = !fixed)}
			>{fixed ? 'Replay the bug' : 'Keep the message ID'}</button
		>
	</div>
</div>

<style>
	.workers {
		display: block;
		width: 100%;
		margin-block: var(--space-3);
		fill: var(--color-panel-accent);
	}
	.workers path:not(.merge) {
		fill: none;
		stroke: var(--color-panel-border);
		stroke-width: 1.5;
	}
	.replay:global(.armed.in) .workers :is(circle, .merge) {
		animation: resolve var(--motion-slow) var(--ease)
			calc(var(--motion-fast) * var(--order, 21) / 3) backwards;
		transform-box: fill-box;
		transform-origin: center;
	}
	@keyframes resolve {
		from {
			opacity: 0.25;
			transform: translateX(-50%) scale(0.6);
		}
	}
	.sample {
		border-top: 1px solid var(--color-panel-border);
		margin-top: var(--space-5);
		padding-top: var(--space-5);
	}
	.messages {
		display: flex;
		gap: var(--space-2);
		margin-block: var(--space-4);
	}
	.messages span {
		background: var(--color-on-panel);
		color: var(--color-panel);
		border-radius: var(--radius-sm) var(--radius-sm) var(--radius-sm) 0;
		font: var(--weight-medium) var(--text-lg) / 1.5 var(--font-mono);
		padding: var(--space-2) var(--space-3);
	}
	.replay:global(.armed.in) .messages span {
		animation: resolve var(--motion-slow) var(--ease) calc(var(--motion-fast) * var(--order))
			backwards;
	}
	button {
		margin-top: var(--space-3);
		color: var(--color-panel-accent);
	}
	:global(html:not([data-js])) button {
		display: none;
	}
</style>

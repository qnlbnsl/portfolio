<script>
	import { sampleFrames } from '$lib/utils/frame-timing.js';

	let tick = $state(3);
	let delayed = $state(false);
	const frame = $derived(sampleFrames(tick, delayed));
	const lag = $derived(frame.time - frame.sources[0].captured);
</script>

<div class="clock-demo">
	<div class="caption meta"><span>Simulated feeds</span><span>30 fps output</span></div>
	<div class="feeds">
		{#each frame.sources as source (source.rate)}
			<div class:late={source.delay > 0}>
				<span>{source.rate} fps</span>
				<svg viewBox="-50 -50 100 100" aria-hidden="true">
					<circle
						r="43"
						pathLength={source.rate * 4}
						stroke-dasharray="1 3"
						stroke-width="5"
						transform="rotate(-90)"
					/>
					<circle r="35" class="face" />
					<g transform={'rotate(' + frame.time * 0.36 + ')'}>
						<path d="M0 -38V-6" class="target" />
					</g>
					<g transform={'rotate(' + source.captured * 0.36 + ')'}>
						<path d="M0 0V-30" stroke-width="2.5" />
						<circle class="tip" cy="-30" r="3.5" />
					</g>
					<circle r="3" class="tip" />
				</svg>
				<span class="meta">{source.captured.toFixed(1)} ms</span>
			</div>
		{/each}
	</div>
	<label for="output-tick">Output frame {tick} <strong>{frame.time.toFixed(1)} ms</strong></label>
	<input
		id="output-tick"
		type="range"
		bind:value={tick}
		min="1"
		max="30"
		step="1"
		aria-label="Output frame"
		aria-valuetext={'Frame ' + tick + ' at ' + frame.time.toFixed(1) + ' milliseconds'}
	/>
	<div class="actions">
		<button onclick={() => (tick = (tick % 30) + 1)}
			>{tick === 30 ? 'Start over' : 'Next frame'}</button
		>
		<button aria-pressed={delayed} onclick={() => (delayed = !delayed)}
			>Delay 60 fps by 25 ms</button
		>
	</div>
	<p aria-live="polite">
		{#if delayed}
			The fastest camera is now <strong
				>{(frame.time - frame.sources[2].captured).toFixed(1)} ms behind</strong
			>. Its newer pictures are still on their way.
		{:else if lag > 0.01}
			The 24 fps camera is <strong>{lag.toFixed(1)} ms behind</strong>. The other two have a picture
			for this exact instant.
		{:else}
			All three cameras have a picture for this instant. That happens every fifth output frame.
		{/if}
	</p>
</div>

<style>
	.caption,
	label,
	.actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-2);
		flex-wrap: wrap;
	}
	.feeds {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		margin-block: var(--space-5);
		border-block: 1px solid var(--color-panel-border);
	}
	.feeds div {
		display: grid;
		justify-items: center;
		padding-block: var(--space-3);
		font-variant-numeric: tabular-nums;
	}
	.feeds div + div {
		border-left: 1px solid var(--color-panel-border);
	}
	.late {
		background: var(--color-panel-raised);
	}
	strong,
	.late span:first-child {
		color: var(--color-panel-accent);
	}
	.feeds :global(.meta) {
		letter-spacing: -0.05em;
	}
	svg {
		width: 100%;
		max-width: 8rem;
		fill: none;
		stroke: var(--color-panel-muted);
	}
	.face {
		stroke: var(--color-panel-border);
	}
	.tip {
		fill: var(--color-panel-accent);
		stroke: none;
	}
	g path {
		stroke: var(--color-panel-accent);
	}
	.target {
		stroke: var(--color-on-panel);
		stroke-dasharray: 2 2;
		stroke-width: 2;
	}
	input {
		width: 100%;
		margin: 0;
		min-height: var(--row);
		accent-color: var(--color-panel-accent);
		cursor: pointer;
	}
	.actions {
		flex-wrap: nowrap;
	}
	button {
		flex: auto;
		padding: var(--space-1);
	}
	p {
		margin-top: var(--space-4);
	}
	:global(html:not([data-js])) :is(input, .actions) {
		display: none;
	}
</style>

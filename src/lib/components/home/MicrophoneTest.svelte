<script>
	import { results } from '$lib/data/microphones.js';

	let angle = $state(-35);
	let condition = $state(0);
	const labels = ['Talking over me', 'Quiet', 'All 18'];
	const mics = [
		[-22, 0],
		[0, -22],
		[22, 0],
		[0, 22]
	];
	// Project each microphone onto the source axis. The nearest one lights up first.
	const radians = $derived((angle * Math.PI) / 180);
	const wave = $derived(mics.map(([x, y]) => (x * Math.sin(radians) - y * Math.cos(radians)) / 22));
</script>

<div class="aim">
	<svg viewBox="-92 -90 184 134" aria-hidden="true">
		<circle r="35" />
		<circle class="ring" r="30" pathLength="96" stroke-dasharray="1 3" />
		<g transform={'rotate(' + angle + ')'}>
			<path class="beam" d="M0 0L-22 -65Q0 -81 22 -65Z" />
			<circle class="voice" cy="-82" r="5" />
			{#each [0, 1, 2] as arc (arc)}
				<path transform={'translate(0 ' + arc * 10 + ')'} d="M-11 -66Q0 -59 11 -66" />
			{/each}
		</g>
		{#each mics as [x, y], i (i)}
			<circle cx={x} cy={y} r="4" class="mic" style:fill-opacity={0.52 + wave[i] * 0.48} />
		{/each}
	</svg>
	<label
		>Voice direction
		<input
			type="range"
			min="-90"
			max="90"
			step="5"
			bind:value={angle}
			aria-valuetext={angle + ' degrees'}
		/>
		<span class="meta">{angle}° · illustration</span>
	</label>
</div>
<div class="choices" role="group" aria-label="Compare recorded conditions">
	{#each results as group, i (group.title)}
		<button aria-label={group.title} aria-pressed={condition === i} onclick={() => (condition = i)}
			>{labels[i]}</button
		>
	{/each}
</div>
<div class="plot" aria-live="polite" aria-atomic="true">
	<p class="meta">{results[condition].title} · errors per 100 words</p>
	{#each results[condition].rows as row (row.label)}
		<div class="row">
			<span>{row.label}</span>
			<span class="track" aria-hidden="true"><span style:width={row.value * 2 + '%'}></span></span>
			<span>{row.value.toFixed(1)}</span>
		</div>
	{/each}
</div>
<p class="meta">
	One voice, one room. I aimed four takes by hand. The single mic had echo cancellation.
</p>

<style>
	.aim {
		display: flex;
		justify-content: space-evenly;
		gap: var(--space-2);
		align-items: center;
	}
	svg {
		width: 48%;
		max-width: 12rem;
		fill: none;
		stroke: var(--color-panel-muted);
		stroke-width: 1.4;
	}
	.ring {
		stroke-width: 3;
	}
	.beam,
	.voice,
	.mic {
		fill: var(--color-panel-accent);
		stroke: var(--color-panel-accent);
	}
	.beam {
		fill-opacity: 0.18;
	}
	label {
		display: grid;
		min-width: 0;
	}
	input {
		width: 100%;
		min-width: 0;
		height: var(--row);
		margin: 0;
		accent-color: var(--color-panel-accent);
		cursor: pointer;
	}
	.choices {
		display: flex;
		margin-top: var(--space-3);
	}
	button {
		flex: auto;
		padding: var(--space-1);
	}
	.plot {
		display: grid;
		row-gap: var(--space-2);
		margin-block: var(--space-4);
	}
	.row {
		display: grid;
		grid-template-columns: 8rem 1fr 2.25rem;
		gap: var(--space-2);
		font-size: var(--text-sm);
		font-variant-numeric: tabular-nums;
		align-items: center;
	}
	.row span:last-child {
		text-align: right;
	}
	.track {
		background: var(--color-panel-raised);
	}
	.track span {
		display: block;
		height: var(--space-2);
		background: var(--color-panel-accent);
		transition: width var(--motion-slow) var(--ease);
	}
	:global(html:not([data-js])) :is(.choices, input) {
		display: none;
	}
</style>

<script>
	// One encoder interval at 30000/1001 frames per second.
	const interval = 1001 / 30;
	let late = $state(5);
</script>

<label>
	How late do I start?
	<input
		type="range"
		min="0"
		max={Math.floor(interval)}
		bind:value={late}
		style:--elapsed={`${(late / Math.floor(interval)) * 100}%`}
		aria-valuetext={late ? `${late} milliseconds late` : 'On time'}
	/>
</label>
<div class="ticks meta"><span>0 ms</span><span>Frame due · {interval.toFixed(2)} ms</span></div>
<output>
	<span>{late ? `I’m ${late} ms late.` : 'I’m on time.'}</span>
	<strong>{(interval - late).toFixed(2)} ms left</strong>
</output>
<p>
	At 29.97 frames a second, the encoder ticks every 33.37 milliseconds. Move my start time. The
	deadline stays put.
</p>

<style>
	label {
		display: grid;
		gap: var(--space-3);
		font-weight: var(--weight-medium);
	}
	input {
		width: 100%;
		min-width: 0;
		height: var(--control);
		margin: 0;
		cursor: pointer;
	}
	@media (forced-colors: none) {
		input {
			appearance: none;
			background: linear-gradient(
					to right,
					var(--color-panel-border) var(--elapsed),
					var(--color-panel-accent) var(--elapsed)
				)
				center / 100% var(--space-3) no-repeat;
		}
		input::-webkit-slider-thumb {
			appearance: none;
			height: var(--space-6);
			width: var(--space-4);
			background: var(--color-on-panel);
			border: 2px solid var(--color-panel);
			border-radius: var(--radius-sm);
		}
		input::-moz-range-thumb {
			height: var(--space-6);
			width: var(--space-4);
			background: var(--color-on-panel);
			border: 2px solid var(--color-panel);
			border-radius: var(--radius-sm);
		}
	}
	:global(html:not([data-js])) :is(label, p, .ticks) {
		display: none;
	}
	.ticks {
		display: flex;
		justify-content: space-between;
		gap: var(--space-2);
		flex-wrap: wrap;
		margin-bottom: var(--space-5);
	}
	output {
		display: grid;
		font-variant-numeric: tabular-nums;
	}
	strong {
		font-size: var(--text-3xl);
		color: var(--color-panel-accent);
	}
	p {
		margin-top: var(--space-3);
	}
</style>

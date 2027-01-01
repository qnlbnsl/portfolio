<script>
	let paused = $state(false);
	let stopAds = $state(false);
</script>

<p class="meta">Business Studio · prototype example</p>
<div class="states" aria-live="polite">
	<p>Marketing agent <strong class:paused>{paused ? 'Paused' : 'Working'}</strong></p>
	<p>
		Ad campaign <strong class:paused={paused && stopAds}
			>{paused && stopAds ? 'Paused' : 'Spending'}</strong
		>
	</p>
</div>
<div class="actions">
	<label
		><input type="checkbox" bind:checked={stopAds} disabled={paused} />Pause the campaign too</label
	>
	<button
		onclick={() => {
			if (paused) stopAds = false;
			paused = !paused;
		}}>{paused ? 'Reset example' : 'Pause all agents'}</button
	>
</div>
<p>
	{paused
		? stopAds
			? 'Both stopped. That took two decisions.'
			: 'The agent stopped working. The ad is still running.'
		: 'Try pausing the agents with the box unchecked.'}
</p>

<style>
	.states {
		margin-block: var(--space-5);
	}
	.states p {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		justify-content: space-between;
		border-bottom: 1px solid var(--color-panel-border);
		padding-block: var(--space-3);
	}
	strong {
		color: var(--color-panel-accent);
	}
	.paused {
		color: var(--color-panel-muted);
	}
	label {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		min-height: var(--row);
	}
	input {
		accent-color: var(--color-panel-accent);
		width: var(--space-4);
		height: var(--space-4);
	}
	button {
		margin-bottom: var(--space-4);
	}
	:global(html:not([data-js])) :is(.actions, .actions + p) {
		display: none;
	}
</style>

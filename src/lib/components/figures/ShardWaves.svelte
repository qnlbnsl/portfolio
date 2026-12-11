<script>
	import Figure from './Figure.svelte';

	/**
	 * Shards queued on runners. Each runner takes one shard at a time, so
	 * more shards than runners run in waves, and every wave starts with
	 * checkout and setup again. A schematic: block widths are not timings.
	 * @type {{plans: {title: string, shards: number, runners: number, span?: number}[], caption: string}}
	 */
	let { plans, caption } = $props();

	const widest = $derived(
		Math.max(...plans.map((p) => Math.ceil(p.shards / p.runners) * (p.span ?? 1)))
	);

	/** @param {{shards: number, runners: number}} plan */
	function lanes(plan) {
		return Array.from({ length: plan.runners }, (_, lane) =>
			Array.from({ length: Math.ceil(plan.shards / plan.runners) }, (_, wave) => {
				const shard = wave * plan.runners + lane + 1;
				return shard <= plan.shards ? shard : null;
			})
		);
	}
</script>

<Figure {caption}>
	{#each plans as plan (plan.title)}
		{@const waves = Math.ceil(plan.shards / plan.runners)}
		<div class="plan">
			<span class="title">
				{plan.title}
				<span class="count">{waves} {waves === 1 ? 'wave' : 'waves'}</span>
			</span>
			<div class="lanes" style:--cols={widest} aria-hidden="true">
				{#each lanes(plan) as lane, r (r)}
					<span class="lane">
						<span class="who">R{r + 1}</span>
						{#each lane as shard, w (w)}
							{#if shard}
								<span class="shard" style:grid-column="span {plan.span ?? 1}">
									<span class="setup"></span>
									<span class="label">S{shard}</span>
								</span>
							{/if}
						{/each}
					</span>
				{/each}
			</div>
		</div>
	{/each}
	<span class="legend">
		<span class="setup key"></span>
		Checkout and setup, paid again at the start of every wave
	</span>
</Figure>

<style>
	.plan {
		display: grid;
		gap: var(--space-2);
	}
	.title {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-2);
		font-size: var(--text-sm);
		font-weight: 700;
	}
	.count {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 400;
		color: var(--color-accent);
	}
	.lanes {
		display: grid;
		gap: 4px;
	}
	.lane {
		display: grid;
		grid-template-columns: 2rem repeat(var(--cols), minmax(0, 1fr));
		gap: 4px;
		align-items: stretch;
	}
	.who {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-muted);
		align-self: center;
	}
	.shard {
		display: flex;
		min-width: 0;
		height: 1.75rem;
		border-radius: 4px;
		background: var(--color-wash);
		overflow: hidden;
	}
	.setup {
		flex: none;
		width: 0.5rem;
		background: var(--color-text);
	}
	.label {
		align-self: center;
		padding-inline: 6px;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}
	.legend {
		display: flex;
		gap: var(--space-2);
		align-items: center;
		font-size: var(--text-xs);
		color: var(--color-muted);
	}
	.key {
		display: inline-block;
		height: 1rem;
		border-radius: 2px;
	}
</style>

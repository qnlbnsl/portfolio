<script>
	/**
	 * Horizontal bars in titled groups, all on one scale that starts at zero.
	 * Every value is printed beside its bar, so the picture needs no legend
	 * and nothing is hidden behind a hover.
	 *
	 * @type {{
	 *   groups: {title: string, rows: {label: string, value: number, note?: string}[]}[],
	 *   caption: string,
	 *   max?: number
	 * }}
	 */
	let { groups, caption, max } = $props();

	const top = $derived(
		max ?? Math.max(...groups.flatMap((group) => group.rows.map((row) => row.value)))
	);
</script>

<figure class="bars">
	{#each groups as group (group.title)}
		<div class="group" role="group" aria-label={group.title}>
			<div class="title">{group.title}</div>
			{#each group.rows as row (row.label)}
				<div class="row">
					<span class="label">{row.label}</span>
					<span class="track" aria-hidden="true">
						<span class="bar" style:width="{(row.value / top) * 100}%"></span>
					</span>
					<span class="value">{row.value.toFixed(1)}</span>
				</div>
			{/each}
		</div>
	{/each}
	<figcaption>{caption}</figcaption>
</figure>

<style>
	.bars {
		display: grid;
		gap: var(--space-5);
		padding: var(--space-5);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}
	.group {
		display: grid;
		gap: var(--space-2);
	}
	.title {
		margin-bottom: var(--space-1);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-muted);
	}
	.row {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr) 3.5rem;
		gap: var(--space-3);
		align-items: center;
		font-size: var(--text-sm);
		line-height: 1.3;
	}
	.track {
		display: block;
		height: 14px;
		border-left: 1px solid var(--color-border-strong);
	}
	.bar {
		display: block;
		min-width: 2px;
		height: 100%;
		border-radius: 0 4px 4px 0;
		background: var(--color-text);
	}
	.value {
		font-variant-numeric: tabular-nums;
		text-align: right;
	}
	figcaption {
		font-size: var(--text-xs);
		line-height: 1.5;
		color: var(--color-muted);
	}

	/* On a phone the name sits above its bar, so the bar keeps its length. */
	@media (max-width: 560px) {
		.row {
			grid-template-columns: minmax(0, 1fr) 3.5rem;
			row-gap: var(--space-1);
		}
		.label {
			grid-column: 1 / -1;
		}
	}
</style>

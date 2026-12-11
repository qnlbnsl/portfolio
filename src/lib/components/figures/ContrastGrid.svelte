<script>
	import { contrast } from '$lib/utils/contrast.js';
	import Figure from './Figure.svelte';

	/**
	 * Text colours drawn on the backgrounds they sit on, each with its
	 * contrast ratio worked out from the two colours. The colours are the
	 * subject of the picture, so they come in as data, not as tokens.
	 * @type {{
	 *   grounds: {label: string, bg: string}[],
	 *   rows: {label: string, fg: string}[],
	 *   caption: string,
	 *   sample?: string,
	 *   need?: number
	 * }}
	 */
	let { grounds, rows, caption, sample = '$42.10', need = 4.5 } = $props();
</script>

<Figure {caption}>
	<div class="grid" style:--grounds={grounds.length} role="table" aria-label="Contrast ratios">
		<div class="row head" role="row">
			<span class="corner" role="columnheader">Text colour</span>
			{#each grounds as ground (ground.bg)}
				<span class="ground" role="columnheader">
					<span class="chip" style:background={ground.bg} aria-hidden="true"></span>
					{ground.label}
				</span>
			{/each}
		</div>
		{#each rows as row (row.fg)}
			<div class="row" role="row">
				<span class="name" role="rowheader">
					{row.label}
					<span class="mono">{row.fg}</span>
				</span>
				{#each grounds as ground (ground.bg)}
					{@const ratio = contrast(row.fg, ground.bg)}
					{@const pass = ratio >= need}
					<span class="cell" role="cell">
						<span class="swatch" style:background={ground.bg} style:color={row.fg}>{sample}</span>
						<span class="ratio" class:pass>
							{ratio.toFixed(2)}
							<span class="verdict">{pass ? 'passes' : 'fails'}</span>
						</span>
					</span>
				{/each}
			</div>
		{/each}
	</div>
</Figure>

<style>
	.grid {
		display: grid;
		gap: var(--space-4);
	}
	.row {
		display: grid;
		grid-template-columns: 10rem repeat(var(--grounds), minmax(0, 1fr));
		gap: var(--space-3);
		align-items: start;
	}
	.head {
		align-items: end;
		padding-bottom: var(--space-2);
		border-bottom: 1px solid var(--color-border);
	}
	.corner,
	.ground {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.3;
		color: var(--color-muted);
	}
	.chip {
		display: block;
		width: 1.25rem;
		height: 1.25rem;
		margin-bottom: var(--space-1);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
	}
	.name {
		display: grid;
		gap: 2px;
		font-size: var(--text-sm);
		line-height: 1.3;
	}
	.mono {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-muted);
		background: none;
		padding: 0;
	}
	.cell {
		display: grid;
		gap: var(--space-1);
		min-width: 0;
	}
	.swatch {
		display: grid;
		place-items: center;
		height: 3.25rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		font-size: var(--text-md);
		font-weight: 600;
		overflow: hidden;
	}
	.ratio {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.3;
		font-variant-numeric: tabular-nums;
		color: var(--color-accent);
	}
	.ratio.pass {
		color: var(--color-success);
	}
	.verdict {
		display: block;
	}
	/* On a phone the colour's name sits above its row of swatches. */
	@media (max-width: 560px) {
		.row {
			grid-template-columns: repeat(var(--grounds), minmax(0, 1fr));
			gap: var(--space-2);
		}
		.corner {
			display: none;
		}
		.name {
			grid-column: 1 / -1;
		}
		.swatch {
			font-size: var(--text-xs);
		}
	}
</style>

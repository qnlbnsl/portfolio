<script>
	import { channels, solveLayer } from '$lib/utils/contrast.js';
	import Figure from './Figure.svelte';

	/**
	 * A colour seen in a screenshot, explained as a colour from the code under
	 * an even translucent layer. The layer's opacity is solved once per
	 * channel; if the three answers agree, the explanation holds.
	 * @type {{base: string, seen: string, layer?: string, layerLabel?: string, caption: string}}
	 */
	let { base, seen, layer = '#FFFFFF', layerLabel = 'White layer', caption } = $props();

	const names = ['Red', 'Green', 'Blue'];
	const b = $derived(channels(base));
	const s = $derived(channels(seen));
	const l = $derived(channels(layer));
	const alpha = $derived(solveLayer(base, seen, layer));
	const mean = $derived(alpha.reduce((sum, a) => sum + a, 0) / alpha.length);
</script>

<Figure {caption}>
	<div class="sum">
		<span class="part">
			<span class="swatch" style:background={base}></span>
			<span class="label">In the code</span>
			<span class="mono">{base}</span>
		</span>
		<span class="op" aria-hidden="true">+</span>
		<span class="part">
			<span class="swatch layered" style:background={base}>
				<span class="veil" style:background={layer} style:opacity={mean}></span>
			</span>
			<span class="label">{layerLabel}</span>
			<span class="mono">about {Math.round(mean * 100)}%</span>
		</span>
		<span class="op" aria-hidden="true">=</span>
		<span class="part">
			<span class="swatch" style:background={seen}></span>
			<span class="label">In the screenshot</span>
			<span class="mono">{seen}</span>
		</span>
	</div>

	<div class="solve" role="table" aria-label="The layer's opacity, solved per channel">
		<span class="row head" role="row">
			<span role="columnheader">Channel</span>
			<span role="columnheader">Code</span>
			<span role="columnheader">Seen</span>
			<span role="columnheader">Opacity</span>
		</span>
		{#each names as name, i (name)}
			<span class="row" role="row">
				<span role="cell">{name}</span>
				<span role="cell">{b[i]}</span>
				<span role="cell">{s[i]}</span>
				<span role="cell" class="answer">{alpha[i].toFixed(3)}</span>
			</span>
		{/each}
		<span class="formula">opacity = (seen − code) ÷ ({l[0]} − code)</span>
	</div>
</Figure>

<style>
	.sum {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		gap: var(--space-3);
	}
	.part {
		display: grid;
		gap: 2px;
		width: 7.5rem;
	}
	.swatch {
		position: relative;
		display: block;
		height: 4rem;
		margin-bottom: var(--space-1);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		overflow: hidden;
	}
	.veil {
		position: absolute;
		inset: 0 0 0 50%;
	}
	.label {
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
	.op {
		font-family: var(--font-mono);
		font-size: var(--text-lg);
		line-height: 1.5rem;
		color: var(--color-muted);
		margin-top: 1.25rem;
	}
	.solve {
		display: grid;
		gap: var(--space-1);
		max-width: 26rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-variant-numeric: tabular-nums;
	}
	.row {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-3);
		padding-block: 2px;
	}
	.head {
		color: var(--color-muted);
		border-bottom: 1px solid var(--color-border);
		padding-bottom: var(--space-1);
	}
	.answer {
		color: var(--color-accent);
		font-weight: 700;
	}
	.formula {
		margin-top: var(--space-2);
		color: var(--color-muted);
	}
	@media (max-width: 560px) {
		.sum {
			gap: var(--space-2);
		}
		.part {
			width: 5rem;
		}
	}
</style>

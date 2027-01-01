<script>
	/** @type {{label:string, children:import('svelte').Snippet}} */
	let { label, children } = $props();
</script>

<figure class="demo" aria-label={label}>{@render children()}</figure>

<style>
	.demo {
		--color-focus: var(--color-panel-accent);
		margin: 0;
		min-width: 0;
		color: var(--color-on-panel);
		background-color: var(--color-panel);
		background-image: radial-gradient(
			color-mix(in srgb, var(--color-panel-border) 50%, transparent) 0.8px,
			transparent 1px
		);
		background-size: var(--space-4) var(--space-4);
		padding: clamp(var(--space-4), 3vw, var(--space-6));
		border-radius: var(--radius-md);
	}
	.demo :global(.meta) {
		color: var(--color-panel-muted);
	}
	.demo :global(button) {
		background: transparent;
		border: none;
		min-height: var(--row);
		border-bottom: 2px solid var(--color-panel-border);
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
	}
	.demo :global(button:is(:hover, [aria-pressed='true'])) {
		color: var(--color-panel-accent);
		border-color: currentColor;
		background: var(--color-panel-raised);
	}
</style>

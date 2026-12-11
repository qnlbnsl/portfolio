<script>
	/**
	 * The frame every picture in a post sits in: a hairline box on the
	 * surface colour, with its caption underneath. Same look as `Bars`.
	 * @type {{caption: string, children: import('svelte').Snippet}}
	 */
	let { caption, children } = $props();
</script>

<figure class="figure">
	{@render children()}
	<figcaption>{caption}</figcaption>
</figure>

<style>
	.figure {
		display: grid;
		gap: var(--space-5);
		margin-inline: 0;
		padding: var(--space-5);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-text);
	}
	figcaption {
		font-size: var(--text-xs);
		line-height: 1.5;
		color: var(--color-muted);
	}
	@media (max-width: 560px) {
		.figure {
			padding: var(--space-4);
		}
	}
</style>

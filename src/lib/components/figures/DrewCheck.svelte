<script>
	import Figure from './Figure.svelte';

	/**
	 * Two phone screens, one that never drew and one that drew with no data,
	 * and what two kinds of check say about each. A wireframe, not a real app.
	 * @type {{caption: string}}
	 */
	let { caption } = $props();

	const screens = [
		{ title: 'Never drew', drew: false, nav: true, content: false },
		{ title: 'Drew, and empty', drew: true, nav: true, content: true }
	];
</script>

<Figure {caption}>
	<div class="pair">
		{#each screens as screen (screen.title)}
			<div class="screen">
				<div class="phone" aria-hidden="true">
					<div class="body">
						{#if screen.drew}
							<span class="search">Search</span>
							<span class="line wide"></span>
							<span class="empty">No transactions yet</span>
						{/if}
					</div>
					<div class="tabs">
						<span class="tab"></span>
						<span class="tab on"></span>
						<span class="tab"></span>
						<span class="tab"></span>
					</div>
				</div>
				<div class="checks">
					<span class="title">{screen.title}</span>
					<span class="check" class:pass={screen.nav}>
						<span class="mark">{screen.nav ? 'Pass' : 'Fail'}</span>
						Tab bar is on Transactions
					</span>
					<span class="check" class:pass={screen.content}>
						<span class="mark">{screen.content ? 'Pass' : 'Fail'}</span>
						Search field is on screen
					</span>
				</div>
			</div>
		{/each}
	</div>
</Figure>

<style>
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-5);
	}
	.screen {
		display: grid;
		grid-template-columns: 7.5rem minmax(0, 1fr);
		gap: var(--space-4);
		align-items: start;
	}
	.phone {
		display: grid;
		grid-template-rows: 1fr auto;
		height: 13rem;
		padding: var(--space-2);
		border: 2px solid var(--color-text);
		border-radius: 1.1rem;
		background: var(--color-bg);
	}
	.body {
		display: grid;
		align-content: start;
		gap: var(--space-2);
		padding-top: var(--space-3);
	}
	.search {
		padding: 4px var(--space-2);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		background: var(--color-surface);
		font-size: var(--text-xs);
		color: var(--color-muted);
		outline: 2px dashed var(--color-muted);
		outline-offset: 2px;
	}
	.line {
		height: 6px;
		border-radius: 3px;
		background: var(--color-wash);
	}
	.empty {
		margin-top: var(--space-3);
		font-size: var(--text-xs);
		line-height: 1.3;
		color: var(--color-muted);
		text-align: center;
	}
	.tabs {
		display: flex;
		justify-content: space-around;
		padding-top: var(--space-2);
		border-top: 1px solid var(--color-border);
	}
	.tab {
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 50%;
		background: var(--color-wash);
	}
	.tab.on {
		background: var(--color-text);
		outline: 2px dashed var(--color-muted);
		outline-offset: 2px;
	}
	.checks {
		display: grid;
		gap: var(--space-3);
		font-size: var(--text-sm);
		line-height: 1.35;
	}
	.title {
		font-weight: 700;
	}
	.check {
		display: grid;
		gap: 2px;
	}
	.mark {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 700;
		color: var(--color-accent);
	}
	.check.pass .mark {
		color: var(--color-success);
	}
	@media (max-width: 820px) {
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>

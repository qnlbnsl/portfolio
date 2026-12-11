<script>
	import { page } from '$app/state';

	/**
	 * A strip at the top of each Home design variant, for hopping between
	 * them and back to the real Home. Variants are for review, not for visitors.
	 */
	const links = [
		{ href: '/', name: 'Current' },
		{ href: '/variants/instrument', name: 'Instrument panel' },
		{ href: '/variants/editorial', name: 'Editorial' },
		{ href: '/variants/playful', name: 'Playful story' },
		{ href: '/variants/mix', name: 'Mix' }
	];
</script>

<nav class="variant-bar" aria-label="Design variants">
	<div class="container inner">
		<span class="meta label">Home variants</span>
		<ul>
			{#each links as link (link.href)}
				<li>
					<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}
						>{link.name}</a
					>
				</li>
			{/each}
		</ul>
	</div>
</nav>

<style>
	.variant-bar {
		border-bottom: 1px solid var(--color-border);
		background: var(--color-surface);
	}
	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2) var(--space-5);
		padding-block: var(--space-3);
	}
	.label {
		color: var(--color-muted);
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		list-style: none;
	}
	a {
		display: block;
		padding: 0.3rem var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		font-size: var(--text-xs);
		font-weight: var(--weight-medium);
		text-decoration: none;
	}
	a:hover {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}
	a[aria-current='page'] {
		border-color: var(--color-accent);
		background: var(--color-accent);
		color: var(--color-primary-contrast);
	}
</style>

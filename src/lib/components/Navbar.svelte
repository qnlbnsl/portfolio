<script>
	import { page } from '$app/state';
	import { theme, toggleTheme } from '$lib/stores/theme';
	import Icon from './Icon.svelte';

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/experience', label: 'Experience' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/blog', label: 'Blog' },
		{ href: '/about', label: 'About' }
	];
	/** @param {string} href */
	const current = (href) => {
		const path = page.url.pathname;
		return (href === '/' ? path === '/' : path.startsWith(href)) ? 'page' : undefined;
	};
</script>

<header class="site-header container">
	<a class="brand" href="/">Kunal Bansal</a>
	<nav aria-label="Main">
		{#each links as link (link.href)}
			<a class="nav-link" href={link.href} aria-current={current(link.href)}>{link.label}</a>
		{/each}
		<a class="nav-contact" href="/contact" aria-current={current('/contact')}>Contact</a>
	</nav>
	<button
		type="button"
		class="theme-toggle"
		onclick={toggleTheme}
		aria-label={$theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
	>
		<Icon name={$theme === 'dark' ? 'sun' : 'moon'} size={20} />
	</button>
</header>

<style>
	.site-header {
		display: flex;
		align-items: center;
		gap: var(--space-5);
		min-height: 88px;
	}
	.brand {
		margin-right: auto;
		font-size: var(--text-lg);
		font-weight: 600;
		letter-spacing: var(--tracking-heading);
		text-decoration: none;
		white-space: nowrap;
	}
	nav {
		display: flex;
		align-items: center;
		gap: var(--space-5);
	}
	.nav-link {
		display: inline-flex;
		align-items: center;
		min-height: var(--row);
		font-size: var(--text-sm);
		text-decoration: none;
		color: var(--color-muted);
	}
	.nav-link:hover,
	.nav-link[aria-current='page'] {
		color: var(--color-text);
	}
	.nav-link[aria-current='page'] {
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.5em;
	}
	.nav-contact {
		display: inline-flex;
		align-items: center;
		min-height: var(--row);
		padding: 0 var(--space-4);
		border: 1px solid var(--color-border-strong);
		border-radius: var(--radius-pill);
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
		text-decoration: none;
	}
	.nav-contact:hover,
	.nav-contact[aria-current='page'] {
		color: var(--color-primary-contrast);
		background: var(--color-primary);
	}
	.theme-toggle {
		display: none;
		place-items: center;
		width: var(--row);
		height: var(--row);
		margin-left: calc(-1 * var(--space-3));
		border: 0;
		border-radius: var(--radius-pill);
		color: var(--color-muted);
		background: transparent;
	}
	:global(html[data-js='true']) .theme-toggle {
		display: grid;
	}
	.theme-toggle:hover {
		color: var(--color-text);
		background: var(--color-wash);
	}
	@media (max-width: 820px) {
		.site-header {
			display: grid;
			grid-template-columns: 1fr auto;
			gap: 0;
			padding-top: var(--space-3);
		}
		.theme-toggle {
			grid-column: 2;
			grid-row: 1;
			margin-left: 0;
		}
		/* Six tabs fit one row on a 360px phone. Narrower than that, they wrap. */
		nav {
			grid-column: 1 / -1;
			grid-row: 2;
			flex-wrap: wrap;
			justify-content: space-between;
			gap: 0 var(--space-2);
			border-bottom: 1px solid var(--color-border);
		}
		.nav-link,
		.nav-contact {
			font-size: var(--text-xs);
		}
		.nav-contact {
			padding: 0;
			border: 0;
			border-radius: 0;
			font-weight: var(--weight-body);
			color: var(--color-muted);
		}
		.nav-contact:hover,
		.nav-contact[aria-current='page'] {
			color: var(--color-text);
			background: transparent;
		}
		.nav-contact[aria-current='page'] {
			text-decoration: underline;
			text-decoration-color: var(--color-accent);
			text-decoration-thickness: 2px;
			text-underline-offset: 0.5em;
		}
	}
	@media (max-width: 350px) {
		nav {
			justify-content: flex-start;
			column-gap: var(--space-4);
		}
	}
	@media print {
		.site-header {
			display: none;
		}
	}
</style>

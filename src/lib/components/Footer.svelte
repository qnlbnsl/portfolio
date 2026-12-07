<script>
	import { site } from '$lib/site.js';

	const year = new Date().getFullYear();
</script>

<footer class="rule-top">
	<div class="footer-inner container">
		<p class="footer-name">Kunal Bansal</p>
		<nav aria-label="Pages">
			<a href="/experience">Experience</a>
			<a href="/projects">Projects</a>
			<a href="/blog">Blog</a>
			<a href="/about">About</a>
			<a href="/contact">Contact</a>
		</nav>
		<nav aria-label="Elsewhere">
			<a href={site.github} rel="me noopener">GitHub</a>
			<a href={site.linkedin} rel="me noopener">LinkedIn</a>
			<a href="mailto:{site.email}">Email</a>
			<a href="/rss.xml">RSS feed</a>
		</nav>
		<p class="meta">&copy; {year} Kunal Bansal</p>
	</div>
</footer>

<style>
	footer {
		margin-top: var(--section-y);
	}
	.footer-inner {
		display: grid;
		grid-template-columns: 1fr auto auto;
		gap: var(--space-5) var(--space-8);
		padding-block: var(--space-7) var(--space-6);
	}
	.footer-name {
		font-size: var(--text-xl);
		font-weight: 600;
		letter-spacing: var(--tracking-heading);
	}
	nav {
		display: grid;
		align-content: start;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: var(--row);
		font-size: var(--text-sm);
		text-decoration: none;
		color: var(--color-muted);
	}
	nav a:hover {
		color: var(--color-accent);
	}
	.meta {
		grid-column: 1 / -1;
	}
	@media (max-width: 820px) {
		.footer-inner {
			grid-template-columns: 1fr 1fr;
		}
		.footer-name {
			grid-column: 1 / -1;
		}
	}
	@media print {
		footer {
			display: none;
		}
	}
</style>

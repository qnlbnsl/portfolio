<script>
	import { site } from '$lib/site.js';

	const year = new Date().getFullYear();
</script>

<footer class="rule-top">
	<div class="footer-inner container">
		<p class="footer-name">Kunal Bansal</p>
		<div class="links">
			<nav aria-label="Pages">
				<a href="/experience">Experience</a>
				<a href="/projects">Projects</a>
				<a href="/blog">Blog</a>
				<a href="/story">Story</a>
				<a href="/contact">Contact</a>
			</nav>
			<nav aria-label="Elsewhere">
				<a href={site.github} rel="me noopener">GitHub</a>
				<a href={site.linkedin} rel="me noopener">LinkedIn</a>
				<a href="mailto:{site.email}">Email</a>
				<a href="/rss.xml">RSS feed</a>
			</nav>
		</div>
		<p class="meta">&copy; {year} Kunal Bansal</p>
	</div>
</footer>

<style>
	footer {
		margin-top: var(--section-y);
	}
	/* One band: the name on the left, every link in a row on the right. */
	.footer-inner {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: var(--space-2) var(--space-6);
		padding-block: var(--space-6) var(--space-5);
	}
	.footer-name {
		font-size: var(--text-xl);
		font-weight: 600;
		letter-spacing: var(--tracking-heading);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0 var(--space-6);
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--space-5);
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
			grid-template-columns: minmax(0, 1fr);
		}
		.links {
			justify-content: flex-start;
			flex-direction: column;
		}
	}
	@media print {
		footer {
			display: none;
		}
	}
</style>

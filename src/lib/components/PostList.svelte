<script>
	import { getProject } from '$lib/data/projects.js';
	import { formatDate, labelOf } from '$lib/utils/posts.js';

	/**
	 * Articles as rows: when, what, and either what kind it is or which project
	 * it belongs to. A list that already sits under "Builds" names the project.
	 * @type {{posts: import('$lib/utils/posts.js').Post[], headingLevel?: 2 | 3, tag?: 'kind' | 'project'}}
	 */
	let { posts, headingLevel = 3, tag = 'kind' } = $props();
</script>

<ul class="rows">
	{#each posts as post (post.id)}
		<li class="post">
			<p class="meta post-date">
				{#if post.date}<time datetime={post.date}>{formatDate(post.date)}</time>{/if}
			</p>
			<div class="post-main">
				<svelte:element this={`h${headingLevel}`} class="post-title">
					<a href="/blog/{post.id}">{post.title}</a>
				</svelte:element>
				<p class="muted">{post.description}</p>
			</div>
			<p class="meta post-kind">
				{tag === 'project' ? (getProject(post.project)?.name ?? '') : labelOf(post)}
			</p>
		</li>
	{/each}
</ul>

<style>
	.post {
		position: relative;
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr) auto;
		gap: var(--space-2) var(--space-6);
		align-items: baseline;
		padding-block: var(--space-5);
	}
	.post-title {
		font-size: var(--text-xl);
		font-weight: var(--weight-medium);
		line-height: 1.25;
	}
	.post-title a {
		text-decoration: none;
	}
	/* The whole row is the target; the link's name stays the title alone. */
	.post-title a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	.post:hover .post-title a {
		color: var(--color-accent);
	}
	.post-main p {
		max-width: 62ch;
		margin-top: var(--space-2);
		font-size: var(--text-sm);
		line-height: 1.55;
	}
	@media (max-width: 820px) {
		.post {
			grid-template-columns: 1fr auto;
		}
		.post-main {
			grid-column: 1 / -1;
			grid-row: 2;
		}
	}
</style>

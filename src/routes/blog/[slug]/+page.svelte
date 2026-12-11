<script>
	import Icon from '$lib/components/Icon.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { formatDate, labelOf } from '$lib/utils/posts.js';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();
	let post = $derived(data.post);
	let Content = $derived(data.content);
	let contents = $derived(post.headings.length >= 3 ? post.headings : []);
</script>

<Seo title={post.title} description={post.description} type="article" published={post.date} />

<article class="container">
	<header class="post-head">
		<a class="link-arrow back" href="/blog"><Icon name="arrow-left" /> Blog</a>
		<p class="meta">
			{#if post.date}<time datetime={post.date}>{formatDate(post.date)}</time> ·{/if}
			{labelOf(post)} · {post.readingMinutes} min read
		</p>
		<h1>{post.title}</h1>
		<p class="lede">{post.description}</p>
		{#if data.project}
			<p class="about-project">
				Part of <a href="/projects/{data.project.id}">{data.project.name}</a>
			</p>
		{/if}
	</header>

	<div class="post-body" class:with-contents={contents.length}>
		{#if contents.length}
			<nav class="contents" aria-labelledby="contents-title">
				<h2 class="meta" id="contents-title">In this post</h2>
				<ol>
					{#each contents as heading (heading.id)}
						<li><a href="#{heading.id}">{heading.title}</a></li>
					{/each}
				</ol>
			</nav>
		{/if}
		<div class="prose"><Content /></div>
	</div>

	{#if data.related.length}
		<section class="related" aria-labelledby="related-title">
			<h2 id="related-title">Keep reading</h2>
			<PostList posts={data.related} />
		</section>
	{/if}
</article>

<style>
	.post-head {
		max-width: 52rem;
		padding-block: var(--space-5) var(--space-7);
	}
	.back {
		margin-bottom: var(--space-5);
		color: var(--color-muted);
	}
	h1 {
		margin-block: var(--space-3) var(--space-5);
		font-size: var(--text-4xl);
		line-height: var(--leading-tight);
		letter-spacing: var(--tracking-display);
	}
	.lede {
		max-width: 56ch;
	}
	.about-project {
		margin-top: var(--space-5);
		font-size: var(--text-sm);
		color: var(--color-muted);
	}
	.about-project a {
		color: var(--color-text);
		font-weight: var(--weight-medium);
	}
	.about-project a:hover {
		color: var(--color-accent);
	}

	.post-body {
		padding-block: var(--space-7) var(--space-8);
		border-top: 1px solid var(--color-border-strong);
	}
	.post-body.with-contents {
		display: grid;
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: var(--space-7) var(--space-8);
		align-items: start;
	}
	.contents {
		position: sticky;
		top: var(--space-6);
	}
	.contents ol {
		margin-top: var(--space-3);
		list-style: none;
		border-left: 1px solid var(--color-border);
	}
	.contents a {
		display: block;
		padding: var(--space-2) 0 var(--space-2) var(--space-4);
		margin-left: -1px;
		border-left: 1px solid transparent;
		font-size: var(--text-xs);
		line-height: 1.4;
		text-decoration: none;
		color: var(--color-muted);
	}
	.contents a:hover {
		border-left-color: var(--color-accent);
		color: var(--color-text);
	}

	.related {
		padding-top: var(--space-7);
		border-top: 1px solid var(--color-border-strong);
	}
	.related h2 {
		margin-bottom: var(--space-5);
		font-size: var(--text-xl);
	}

	@media (max-width: 820px) {
		.post-body.with-contents {
			grid-template-columns: minmax(0, 1fr);
		}
		.contents {
			position: static;
		}
	}
	@media print {
		.contents,
		.related,
		.back {
			display: none;
		}
	}
</style>

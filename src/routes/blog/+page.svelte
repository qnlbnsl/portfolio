<script>
	import Icon from '$lib/components/Icon.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import Seo from '$lib/components/Seo.svelte';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();

	let groups = $derived(
		[
			{
				id: 'builds',
				title: 'Builds',
				intro: 'What happened when I actually used the thing.',
				posts: data.builds
			},
			{
				id: 'guides',
				title: 'Guides',
				intro: 'A few things I’d have liked to know going in.',
				posts: data.guides
			}
		].filter((group) => group.posts.length)
	);
</script>

<Seo
	title="Blog"
	description="Notes from building a voice assistant, running teams of AI agents and finding the bugs that made it past my tests."
/>

<header class="container page-head">
	<p class="meta kicker">Blog</p>
	<h1 class="display">Well... that was supposed to work.</h1>
	<p class="lede">
		I’d love to tell you I knew what I was doing the whole time. Unfortunately, I took notes.
	</p>
</header>

{#each groups as group (group.id)}
	<section class="container group" aria-labelledby="group-{group.id}">
		<div class="group-head">
			<h2 id="group-{group.id}">{group.title}</h2>
			<p class="muted">{group.intro}</p>
		</div>
		<PostList posts={group.posts} tag="project" />
	</section>
{/each}

{#if data.earlier.length}
	<section class="container earlier" aria-label="Earlier writing">
		<details>
			<summary>
				<Icon name="chevron-right" size={20} />
				<span>Earlier writing ({data.earlier.length})</span>
			</summary>
			<p class="muted">A few earlier experiments, including my first attempt at Alice.</p>
			<PostList posts={data.earlier} tag="project" />
		</details>
	</section>
{/if}

<style>
	.kicker {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.page-head {
		padding-block: var(--space-7) var(--space-8);
	}
	.page-head .lede {
		margin-top: var(--space-5);
	}
	.group {
		padding-bottom: var(--space-8);
	}
	.group-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-2) var(--space-5);
		margin-bottom: var(--space-4);
	}
	.group-head h2 {
		font-size: var(--text-2xl);
	}
	.earlier {
		border-top: 1px solid var(--color-border);
	}
	summary {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-height: var(--control);
		margin-block: var(--space-3);
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
		color: var(--color-muted);
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary:hover {
		color: var(--color-accent);
	}
	summary :global(svg) {
		transition: transform var(--motion-fast) var(--ease);
	}
	details[open] summary :global(svg) {
		transform: rotate(90deg);
	}
	details > p {
		max-width: 62ch;
		margin-bottom: var(--space-5);
	}
</style>

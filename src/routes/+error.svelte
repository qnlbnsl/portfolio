<script>
	import { page } from '$app/state';
	import Icon from '$lib/components/Icon.svelte';

	let missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} — Kunal Bansal</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="container section">
	<p class="meta">{page.status}</p>
	<h1 class="display">{missing ? 'This page isn’t here.' : 'Something went wrong.'}</h1>
	<p class="lede">
		{missing
			? 'The link may have changed. The projects and the blog are the two places most things live.'
			: 'Please try again, or go back to the home page.'}
	</p>
	<div class="actions">
		<a class="button" href="/blog">Read the blog <Icon name="arrow-right" /></a>
		<a class="link-arrow" href="/projects">See the projects <Icon name="arrow-right" /></a>
		<a class="link-arrow" href="/">Home <Icon name="arrow-right" /></a>
	</div>
</section>

<style>
	h1 {
		margin-top: var(--space-3);
	}
	.lede {
		margin-top: var(--space-5);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3) var(--space-5);
		margin-top: var(--space-6);
	}
</style>

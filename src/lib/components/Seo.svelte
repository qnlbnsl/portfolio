<script>
	import { page } from '$app/state';
	import { site } from '$lib/site.js';

	/**
	 * Title, description, canonical address and share-card tags for one page.
	 * @type {{title?: string, description: string, type?: 'website' | 'article', published?: string, noindex?: boolean}}
	 */
	let { title = '', description, type = 'website', published = '', noindex = false } = $props();

	let fullTitle = $derived(title ? `${title} — ${site.name}` : site.title);
	let canonical = $derived(site.origin + (page.url.pathname === '/' ? '' : page.url.pathname));
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={canonical} />
	{/if}
	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title || site.title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={site.origin + site.ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	{#if published}<meta property="article:published_time" content={published} />{/if}
</svelte:head>

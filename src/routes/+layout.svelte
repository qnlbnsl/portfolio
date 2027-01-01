<script>
	import { onMount } from 'svelte';
	import { initializeTheme } from '$lib/stores/theme';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import '../app.css';

	let { children } = $props();

	onMount(initializeTheme);
</script>

<svelte:head>
	<link
		rel="preload"
		href="/fonts/overpass-100-900.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link rel="alternate" type="application/rss+xml" title="Kunal Bansal — Blog" href="/rss.xml" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<div class="app">
	<Navbar />
	<main id="main" tabindex="-1">{@render children()}</main>
	<Footer />
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
	}
	main {
		flex: 1;
		min-width: 0;
		/* A stamp lands oversized. Clip it here so a phone can't slide sideways. */
		overflow-x: clip;
	}
	main:focus {
		outline: none;
	}
	.skip-link {
		position: absolute;
		top: -8rem;
		left: var(--space-4);
		z-index: 100;
		padding: var(--space-4);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
	}
	.skip-link:focus {
		top: var(--space-4);
	}
</style>

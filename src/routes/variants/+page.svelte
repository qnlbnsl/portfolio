<script>
	import Seo from '$lib/components/Seo.svelte';
	import VariantBar from '$lib/components/variants/VariantBar.svelte';
</script>

<Seo title="Home variants" description="Three design directions for the home page." noindex />

<VariantBar />
<section class="container section">
	<h1 class="heading">Home variants</h1>
	<p class="lede">
		Three directions for the home page, all with the same words. Pick one from the bar above.
	</p>
</section>

<style>
	.lede {
		max-width: var(--measure);
		margin-top: var(--space-4);
		font-size: var(--text-read);
	}
</style>

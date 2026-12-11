<script>
	import media from '$lib/data/media.json';

	/**
	 * One picture from `static/images/projects/`, in the size the screen needs.
	 * `id` is `<project>/<name>`, as listed in `src/lib/data/media.json`.
	 * `sizes` tells the browser how wide the picture is drawn. With `link`,
	 * the picture opens at full size, which a dense screenshot needs. `crop`
	 * is a width-to-height ratio such as `16 / 10`; the picture fills that
	 * shape and loses its edges, so a row of small pictures lines up.
	 * @type {{id: string, alt: string, sizes?: string, eager?: boolean, link?: boolean, crop?: string}}
	 */
	let { id, alt, sizes = '100vw', eager = false, link = false, crop } = $props();

	/** @type {Record<string, {width: number, height: number, widths: number[]}>} */
	const entries = media;
	let entry = $derived(entries[id]);
	/** @param {number} width */
	const file = (width) => `/images/projects/${id}-${width}.webp`;
	let largest = $derived(entry ? entry.widths[entry.widths.length - 1] : 0);
</script>

{#snippet image()}
	<img
		src={file(entry.widths[Math.min(1, entry.widths.length - 1)])}
		srcset={entry.widths.map((width) => `${file(width)} ${width}w`).join(', ')}
		{sizes}
		width={entry.width}
		height={entry.height}
		{alt}
		loading={eager ? 'eager' : 'lazy'}
		decoding="async"
		class:crop
		style:aspect-ratio={crop}
	/>
{/snippet}

{#if entry}
	{#if link}
		<a href={file(largest)} aria-label="{alt} Open the picture at full size.">
			{@render image()}
		</a>
	{:else}
		{@render image()}
	{/if}
{/if}

<style>
	a {
		display: block;
		border-radius: var(--radius-md);
	}
	img {
		display: block;
		width: 100%;
		height: auto;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}
	img.crop {
		object-fit: cover;
	}
	a:hover img {
		border-color: var(--color-border-strong);
	}
</style>

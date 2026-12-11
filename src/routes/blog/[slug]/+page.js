import { error } from '@sveltejs/kit';

// Eager imports put each article's own component styles into the server
// render, so a visit without JavaScript is still fully styled.
const articles = /** @type {Record<string, {default: import('svelte').Component}>} */ ({
	...import.meta.glob('$lib/posts/*.svx', { eager: true }),
	// Drafts are read only while developing; a production build leaves them out.
	...(import.meta.env.DEV ? import.meta.glob('$lib/posts/drafts/*.svx', { eager: true }) : {})
});

/** @type {import('./$types').PageLoad} */
export function load({ data }) {
	const entry = Object.entries(articles).find(([path]) => path.endsWith(`/${data.post.id}.svx`));
	if (!entry) error(404, 'This post could not be found.');
	return { ...data, content: entry[1].default };
}

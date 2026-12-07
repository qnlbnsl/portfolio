import { getPosts } from '$lib/server/posts.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	const posts = getPosts();
	const current = posts.filter((post) => !post.archive);
	return {
		builds: current.filter((post) => post.kind === 'build'),
		guides: current.filter((post) => post.kind === 'guide'),
		earlier: posts.filter((post) => post.archive)
	};
}

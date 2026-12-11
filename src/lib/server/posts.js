import { collectPosts } from '$lib/utils/posts.js';

// The .svx files are the single source for every listing, feed and article.
const modules = import.meta.glob('$lib/posts/*.svx', { eager: true });
const sources = /** @type {Record<string, string>} */ (
	import.meta.glob('$lib/posts/*.svx', { eager: true, query: '?raw', import: 'default' })
);

// Drafts live in their own folder. They are read only while developing, so a
// production build does not contain them at all, not even in its scripts.
const draftModules = import.meta.env.DEV
	? import.meta.glob('$lib/posts/drafts/*.svx', { eager: true })
	: {};
const draftSources = /** @type {Record<string, string>} */ (
	import.meta.env.DEV
		? import.meta.glob('$lib/posts/drafts/*.svx', { eager: true, query: '?raw', import: 'default' })
		: {}
);

const posts = collectPosts(
	{ ...modules, ...draftModules },
	{ ...sources, ...draftSources },
	{ includeDrafts: import.meta.env.DEV }
);

export function getPosts() {
	return posts;
}

/** Current writing, newest first, without the archive. */
export function getCurrentPosts() {
	return posts.filter((post) => !post.archive);
}

/** @param {string} id */
export function getPost(id) {
	return posts.find((post) => post.id === id);
}

/** @param {string} projectId */
export function getPostsForProject(projectId) {
	return posts.filter((post) => post.project === projectId);
}

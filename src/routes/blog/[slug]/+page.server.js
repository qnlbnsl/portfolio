import { error } from '@sveltejs/kit';
import { getProject } from '$lib/data/projects.js';
import { getPost, getPosts } from '$lib/server/posts.js';

/** @type {import('./$types').EntryGenerator} */
export function entries() {
	return getPosts().map((post) => ({ slug: post.id }));
}

/** @type {import('./$types').PageServerLoad} */
export function load({ params }) {
	const post = getPost(params.slug);
	if (!post) error(404, 'This post could not be found.');

	const project = getProject(post.project);
	const others = getPosts().filter((other) => other.id !== post.id && !other.archive);
	const sameProject = others.filter((other) => post.project && other.project === post.project);
	// Then more of the same kind. An earlier write-up has no kind worth matching.
	const sameKind = others.filter(
		(other) => !post.archive && other.kind === post.kind && !sameProject.includes(other)
	);

	return {
		post,
		project: project ? { id: project.id, name: project.name } : null,
		related: [...sameProject, ...sameKind].slice(0, 3)
	};
}

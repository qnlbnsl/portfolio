import { error, redirect } from '@sveltejs/kit';
import { getProject, projectGroups, projects } from '$lib/data/projects.js';
import { getPost, getPostsForProject } from '$lib/server/posts.js';

// Project pages are built once. 'auto' keeps the route alive on the server
// too, so the old /projects/<article> addresses below can still redirect.
export const prerender = 'auto';

/** @type {import('./$types').EntryGenerator} */
export function entries() {
	return projects.map((project) => ({ id: project.id }));
}

/** @type {import('./$types').PageServerLoad} */
export function load({ params }) {
	const project = getProject(params.id);
	if (!project) {
		// Before the blog existed, articles lived at /projects/<article>.
		if (getPost(params.id)) redirect(308, `/blog/${params.id}`);
		error(404, 'This project could not be found.');
	}
	// "Next" follows the order of the Projects page: group by group.
	const ordered = projectGroups.flatMap((group) => projects.filter((p) => p.group === group.id));
	const next = ordered[(ordered.indexOf(project) + 1) % ordered.length];
	return {
		project,
		posts: getPostsForProject(project.id),
		next: { id: next.id, name: next.name, tagline: next.tagline }
	};
}

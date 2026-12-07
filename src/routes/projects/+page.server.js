import { projectGroups, projects } from '$lib/data/projects.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	return {
		groups: projectGroups.map((group) => ({
			...group,
			projects: projects.filter((project) => project.group === group.id)
		}))
	};
}

import {
	sideProjects,
	areas,
	recording,
	education,
	experience,
	highlights,
	patents,
	publication,
	skills,
	summary
} from '$lib/data/experience.js';
import { buildTimeline } from '$lib/utils/timeline.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	// The page is built once at deploy time, so "today" is the day of the build.
	const today = new Date();
	return {
		sideProjects,
		summary,
		highlights,
		areas,
		recording,
		patents,
		publication,
		education,
		skills,
		companies: experience.map((company) => ({
			...company,
			timeline: buildTimeline(company.roles, today)
		}))
	};
}

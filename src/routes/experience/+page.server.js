import { areas, experience } from '$lib/data/experience.js';
import { buildTimeline } from '$lib/utils/timeline.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	// The page is built once at deploy time, so "today" is the day of the build.
	const today = new Date();
	return {
		areas,
		companies: experience.map((company) => {
			const timeline = buildTimeline(company.roles, today);
			return {
				...company,
				timeline,
				current: timeline.rows.filter((role) => role.current),
				earlier: timeline.rows.filter((role) => !role.current)
			};
		})
	};
}

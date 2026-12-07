import { homeTimeline, homeYears } from '$lib/data/home.js';

export function load() {
	return { timeline: homeTimeline(), years: homeYears() };
}

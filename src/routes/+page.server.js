import { homeTimeline } from '$lib/data/home.js';

export function load() {
	return { timeline: homeTimeline() };
}

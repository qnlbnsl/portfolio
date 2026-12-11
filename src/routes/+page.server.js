import { homeYears } from '$lib/data/home.js';

export function load() {
	return { years: homeYears() };
}

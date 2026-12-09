import { redirect } from '@sveltejs/kit';

// About became Story. Old links still land on it.
export function load() {
	redirect(308, '/story');
}

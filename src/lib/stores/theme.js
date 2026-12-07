import { writable } from 'svelte/store';

export const theme = writable('light');
let userSelected = false;

/** Initialize only in the browser; system preferences are not saved as user choices. */
export function initializeTheme() {
	const media = window.matchMedia('(prefers-color-scheme: dark)');
	let saved;
	try {
		saved = localStorage.getItem('theme');
	} catch {
		/* Storage is optional. */
	}
	userSelected = saved === 'light' || saved === 'dark';
	theme.set(
		userSelected ? (saved === 'dark' ? 'dark' : 'light') : media.matches ? 'dark' : 'light'
	);
	const unsubscribe = theme.subscribe((value) => {
		document.documentElement.dataset.theme = value;
	});
	function followSystem(/** @type {MediaQueryListEvent} */ event) {
		if (!userSelected) theme.set(event.matches ? 'dark' : 'light');
	}
	media.addEventListener('change', followSystem);
	return () => {
		unsubscribe();
		media.removeEventListener('change', followSystem);
	};
}

export function toggleTheme() {
	userSelected = true;
	theme.update((current) => {
		const next = current === 'light' ? 'dark' : 'light';
		try {
			localStorage.setItem('theme', next);
		} catch {
			/* The choice still works for this session. */
		}
		return next;
	});
}

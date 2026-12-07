/**
 * Heading ids are made at build time (svelte.config.js) and again on the server
 * for the table of contents. Both use this file, so the two always agree.
 * @param {string} text
 */
export function slugify(text) {
	return text
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** Returns a function that hands out unique slugs: "notes", "notes-2", "notes-3". */
export function createSlugger() {
	/** @type {Map<string, number>} */
	const seen = new Map();
	return (/** @type {string} */ text) => {
		const base = slugify(text) || 'section';
		const count = (seen.get(base) ?? 0) + 1;
		seen.set(base, count);
		return count === 1 ? base : `${base}-${count}`;
	};
}

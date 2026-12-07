import { createSlugger } from './slug.js';

/**
 * @typedef {object} Post
 * @property {string} id - The file name; it is also the /blog/<id> address.
 * @property {string} title
 * @property {string} description
 * @property {string} date - ISO day the work happened, or '' when it is not known.
 * @property {string} project - Id of a project in src/lib/data/projects.js, or ''.
 * @property {'build' | 'guide'} kind - A thing that was made, or how to do a thing.
 * @property {boolean} archive - Earlier writing, kept reachable but out of the main feed.
 * @property {boolean} featured
 * @property {boolean} draft
 * @property {number} readingMinutes
 * @property {{id: string, title: string}[]} headings
 */

/** @param {unknown} value */
function text(value) {
	return typeof value === 'string' ? value.trim() : '';
}

/** The article body without its frontmatter, script blocks, code fences and tags. */
function bodyOf(/** @type {string} */ raw) {
	return raw
		.replace(/^---\n[\s\S]*?\n---\n/, '')
		.replace(/<script[\s\S]*?<\/script>/g, '')
		.replace(/```[\s\S]*?```/g, '');
}

/** @param {string} raw */
export function readingMinutes(raw) {
	const words = bodyOf(raw)
		.replace(/<[^>]+>/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

/** Straight quotes to curly ones, as the article build does for the body. */
function curlQuotes(/** @type {string} */ value) {
	return value
		.replace(/(^|[\s(])"/g, '$1“')
		.replace(/"/g, '”')
		.replace(/(^|[\s(])'/g, '$1‘')
		.replace(/'/g, '’');
}

/**
 * The second-level headings of an article, with the same ids the build gives them.
 * @param {string} raw
 */
export function headingsOf(raw) {
	const slug = createSlugger();
	return [...bodyOf(raw).matchAll(/^##\s+(.+)$/gm)].map((match) => {
		const title = match[1].replace(/[*_`]/g, '').trim();
		return { id: slug(title), title: curlQuotes(title) };
	});
}

/**
 * Turn compiled post modules into the one catalog every listing reads.
 * A post needs a title. A draft is left out unless drafts are asked for.
 * @param {Record<string, unknown>} modules - path → module with `metadata`
 * @param {Record<string, string>} [sources] - path → raw file text
 * @param {{includeDrafts?: boolean}} [options]
 * @returns {Post[]}
 */
export function collectPosts(modules, sources = {}, options = {}) {
	/** @type {Post[]} */
	const posts = [];
	for (const [path, module] of Object.entries(modules)) {
		const id = path.match(/\/([a-z0-9][a-z0-9-]*)\.svx$/)?.[1];
		if (!id || !module || typeof module !== 'object' || !('metadata' in module)) continue;
		const raw = module.metadata;
		if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
		const metadata = /** @type {Record<string, unknown>} */ (raw);
		const title = text(metadata.title);
		if (!title) continue;
		const draft = metadata.draft === true;
		if (draft && !options.includeDrafts) continue;
		const date = text(metadata.date);
		const source = sources[path] ?? '';
		posts.push({
			id,
			title,
			description: text(metadata.description),
			date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
			project: text(metadata.project),
			kind: metadata.kind === 'guide' ? 'guide' : 'build',
			archive: metadata.archive === true,
			featured: metadata.featured === true,
			draft,
			readingMinutes: source ? readingMinutes(source) : 1,
			headings: source ? headingsOf(source) : []
		});
	}
	// Current writing first, newest first; undated posts follow, by title.
	return posts.sort(
		(a, b) =>
			Number(a.archive) - Number(b.archive) ||
			b.date.localeCompare(a.date) ||
			a.title.localeCompare(b.title, 'en')
	);
}

/** What a listing calls a post: its kind, or that it is from before the blog. */
export function labelOf(/** @type {Pick<Post, 'kind' | 'archive'>} */ post) {
	if (post.archive) return 'Earlier writing';
	return post.kind === 'guide' ? 'Guide' : 'Build';
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-08-31" → "31 Aug 2026". Works the same on the server and in any time zone. */
export function formatDate(/** @type {string} */ iso) {
	const [year, month, day] = iso.split('-').map(Number);
	return year && month && day ? `${day} ${months[month - 1]} ${year}` : '';
}

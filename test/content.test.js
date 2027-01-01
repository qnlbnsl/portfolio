import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { compile } from 'mdsvex';
import { projects, projectGroups } from '../src/lib/data/projects.js';
import {
	sideProjects,
	areas,
	cloudMigration,
	experience,
	localRecorder,
	recording,
	medopticCart,
	platformMigration,
	videoPipelines
} from '../src/lib/data/experience.js';
import { lessons } from '../src/lib/data/home.js';
import { headingIds } from '../src/lib/utils/heading-ids.js';
import { headingsOf } from '../src/lib/utils/posts.js';

// These tests read the real content, so a mistake in a post or a project
// fails here and not on the published site.

/** @param {string} folder */
const read = (folder) => {
	const directory = new URL(folder, import.meta.url);
	// The drafts folder is not in the repository, so a fresh clone has none.
	if (!existsSync(directory)) return [];
	return readdirSync(directory)
		.filter((name) => name.endsWith('.svx'))
		.map((name) => parse(name, readFileSync(new URL(name, directory), 'utf8')));
};

/** @param {string} name @param {string} raw */
function parse(name, raw) {
	const frontmatter = raw.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
	/** @type {Record<string, string>} */
	const fields = {};
	for (const line of frontmatter.split('\n')) {
		const match = line.match(/^(\w+):\s*(.*)$/);
		if (match) fields[match[1]] = match[2].replace(/^'(.*)'$/, '$1');
	}
	return { id: name.replace(/\.svx$/, ''), raw, fields };
}

// Published posts sit in the posts folder; drafts sit one folder down, where a
// production build does not read them.
const published = read('../src/lib/posts/');
const drafts = read('../src/lib/posts/drafts/');
const posts = [...published, ...drafts];

const allowedFields = [
	'title',
	'description',
	'date',
	'project',
	'kind',
	'archive',
	'featured',
	'draft'
];
const projectIds = projects.map((project) => project.id);

test('every post has the fields the listings need, and no unknown ones', () => {
	assert.ok(posts.length > 0);
	for (const { id, fields } of posts) {
		assert.match(id, /^[a-z0-9][a-z0-9-]*$/, `${id}: file name is the address`);
		assert.ok(fields.title, `${id}: title`);
		assert.ok(fields.description, `${id}: description`);
		if (fields.archive !== 'true')
			assert.match(fields.kind ?? '', /^(build|guide)$/, `${id}: kind`);
		for (const key of Object.keys(fields)) assert.ok(allowedFields.includes(key), `${id}: ${key}`);
		if (fields.date) {
			assert.match(fields.date, /^\d{4}-\d{2}-\d{2}$/, `${id}: date`);
			assert.ok(!Number.isNaN(Date.parse(fields.date)), `${id}: date is a real day`);
		}
		if (fields.project) assert.ok(projectIds.includes(fields.project), `${id}: project exists`);
	}
});

test('exactly one published post is marked as featured', () => {
	const featured = posts.filter(({ fields }) => fields.featured === 'true');
	assert.equal(featured.length, 1);
	assert.notEqual(featured[0].fields.archive, 'true');
	assert.ok(published.includes(featured[0]), 'the lead post is published');
	assert.ok(featured[0].fields.date);
});

test('a draft is marked as one and kept in the drafts folder, and a published post is not', () => {
	for (const { id, fields } of drafts) assert.equal(fields.draft, 'true', id);
	for (const { id, fields } of published) assert.notEqual(fields.draft, 'true', id);
	assert.equal(new Set(posts.map(({ id }) => id)).size, posts.length, 'addresses are unique');
});

test('the blog stays short, and has both builds and guides', () => {
	const current = published.filter(({ fields }) => fields.archive !== 'true');
	assert.ok(current.length <= 16, 'the blog is a set of chosen challenges, not a feed');
	for (const kind of ['build', 'guide'])
		assert.ok(
			current.some(({ fields }) => fields.kind === kind),
			kind
		);
});

test('the table of contents links match the ids the article build writes', async () => {
	for (const { id, raw } of posts) {
		const compiled = await compile(raw, { smartypants: true, rehypePlugins: [headingIds] });
		const built = [...(compiled?.code ?? '').matchAll(/<h2\s+id="([^"]+)"/g)].map((m) => m[1]);
		assert.deepEqual(
			headingsOf(raw).map((heading) => heading.id),
			built,
			id
		);
		assert.equal(new Set(built).size, built.length, `${id}: heading ids are unique`);
	}
});

test('projects have unique addresses, a known group, and complete pages', () => {
	assert.equal(new Set(projectIds).size, projectIds.length);
	const groups = projectGroups.map((group) => group.id);
	for (const project of projects) {
		assert.match(project.id, /^[a-z0-9][a-z0-9-]*$/);
		assert.ok(groups.includes(project.group), project.id);
		assert.ok(project.name && project.title && project.title !== project.name, project.id);
		assert.ok(project.tagline && project.role && project.period && project.statusLabel, project.id);
		assert.ok(project.summary.length && project.stack.length, project.id);
		// A page says what the work taught, what was built, or both.
		assert.ok(project.learned.length || project.built?.length, project.id);
	}
	for (const group of groups) assert.ok(projects.some((project) => project.group === group));
	assert.ok(projects.some((project) => project.home));
});

test('lessons, résumé and project links lead to published pages', () => {
	// A draft is absent from the published site, so nothing may link to one.
	const addresses = new Set([
		'/experience',
		...published.map(({ id }) => `/blog/${id}`),
		...projectIds.map((id) => `/projects/${id}`)
	]);
	const links = [
		...lessons.map(({ href }) => href),
		...sideProjects.flatMap(({ href, post }) => [href, post]),
		...experience.flatMap((company) => company.roles.map((role) => role.link)),
		...projects.flatMap((project) => (project.links ?? []).map((link) => link.href)),
		...published.flatMap(({ raw }) => [...raw.matchAll(/\]\((\/[^)#]*)/g)].map((m) => m[1]))
	].filter((href) => typeof href === 'string' && href.startsWith('/'));
	assert.ok(links.length > 0);
	for (const href of links) assert.ok(addresses.has(href), href);
});

test('published text carries no network addresses from the notes it was written from', () => {
	const address = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/;
	for (const { id, raw } of posts) assert.doesNotMatch(raw, address, id);
	assert.doesNotMatch(JSON.stringify(projects), address);
});

test('Experience and Immertec share the same credit for each contribution', () => {
	const project = projects.find((entry) => entry.id === 'immertec');
	const work = [...recording.work, ...areas.flatMap((area) => area.work)];
	for (const credit of [
		medopticCart,
		localRecorder,
		videoPipelines,
		platformMigration,
		cloudMigration
	]) {
		assert.ok(work.includes(credit), credit);
		assert.ok(project?.built?.includes(credit), credit);
	}
});

test('both published résumé files have two pages at the chosen paper size', () => {
	for (const [name, width, height] of [
		['resume', 612, 792],
		['resume-a4', 595, 842]
	]) {
		const pdf = readFileSync(new URL(`../static/${name}.pdf`, import.meta.url), 'latin1');
		const pages = [...pdf.matchAll(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/g)];
		assert.equal(pages.length, 2, name);
		for (const [, w, h] of pages) {
			assert.ok(
				Math.abs(Number(w) - Number(width)) < 1 && Math.abs(Number(h) - Number(height)) < 1,
				name
			);
		}
	}
});

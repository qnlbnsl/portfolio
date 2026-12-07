import test from 'node:test';
import assert from 'node:assert/strict';
import {
	collectPosts,
	formatDate,
	headingsOf,
	labelOf,
	readingMinutes
} from '../src/lib/utils/posts.js';
import { createSlugger, slugify } from '../src/lib/utils/slug.js';

const module = (title, extra = {}) => ({
	metadata: { title, description: 'What the reader will learn.', ...extra },
	default: () => 'compiled component'
});

test('current posts come newest first, undated posts follow by title, the archive is last', () => {
	const posts = collectPosts({
		'/posts/archived.svx': module('Archived', { archive: true, date: '2099-01-01' }),
		'/posts/undated-b.svx': module('Beta'),
		'/posts/undated-a.svx': module('Alpha'),
		'/posts/older.svx': module('Older', { date: '2026-08-31' }),
		'/posts/newer.svx': module('Newer', { date: '2026-11-05' })
	});
	assert.deepEqual(
		posts.map(({ id }) => id),
		['newer', 'older', 'undated-a', 'undated-b', 'archived']
	);
});

test('a draft is left out unless drafts are asked for', () => {
	const modules = {
		'/posts/ready.svx': module('Ready'),
		'/posts/private.svx': module('Private', { draft: true })
	};
	assert.deepEqual(
		collectPosts(modules).map(({ id }) => id),
		['ready']
	);
	assert.equal(collectPosts(modules, {}, { includeDrafts: true }).length, 2);
});

test('broken modules and malformed fields are ignored instead of breaking the listing', () => {
	const posts = collectPosts({
		'/posts/valid.svx': module('Valid', { date: 'last Tuesday', kind: 'essay' }),
		'/posts/no-metadata.svx': {},
		'/posts/no-title.svx': { metadata: { title: '  ' } },
		'/posts/array.svx': { metadata: [] },
		'/posts/Not A Slug.svx': module('Bad file name'),
		'/posts/null.svx': null
	});
	assert.equal(posts.length, 1);
	assert.deepEqual({ date: posts[0].date, kind: posts[0].kind }, { date: '', kind: 'build' });
});

test('a post is a build or a guide, and earlier writing is labeled as such', () => {
	const posts = collectPosts({
		'/posts/made.svx': module('Made', { kind: 'build' }),
		'/posts/how.svx': module('How', { kind: 'guide' }),
		'/posts/old.svx': module('Old', { kind: 'guide', archive: true })
	});
	assert.deepEqual(
		posts.map((post) => [post.id, post.kind, labelOf(post)]),
		[
			['how', 'guide', 'Guide'],
			['made', 'build', 'Build'],
			['old', 'guide', 'Earlier writing']
		]
	);
});

test('reading time and headings ignore frontmatter, scripts and code', () => {
	const raw = [
		'---',
		"title: 'A post'",
		'---',
		'<script>',
		"\timport Thing from './Thing.svelte';",
		'</script>',
		'## First *section*',
		'word '.repeat(440),
		'```',
		'## not a heading',
		'```',
		'## First section',
		'## It wasn\'t "done"'
	].join('\n');
	assert.equal(readingMinutes(raw), 2);
	assert.deepEqual(headingsOf(raw), [
		{ id: 'first-section', title: 'First section' },
		{ id: 'first-section-2', title: 'First section' },
		{ id: 'it-wasn-t-done', title: 'It wasn’t “done”' }
	]);
});

test('slugs are plain ascii and repeat safely', () => {
	assert.equal(
		slugify('  Zero tools: “search” vs web_search!  '),
		'zero-tools-search-vs-web-search'
	);
	assert.equal(slugify('Résumé'), 'resume');
	const slug = createSlugger();
	assert.deepEqual([slug('Notes'), slug('Notes'), slug('***')], ['notes', 'notes-2', 'section']);
});

test('dates print the same in every time zone', () => {
	assert.equal(formatDate('2026-08-31'), '31 Aug 2026');
	assert.equal(formatDate(''), '');
});

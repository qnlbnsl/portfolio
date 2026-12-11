import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects } from '../src/lib/data/projects.js';
import { WIDTHS, widthsFor } from '../scripts/media/process.js';
import { captures } from '../scripts/media/config.js';

const media = JSON.parse(
	readFileSync(new URL('../src/lib/data/media.json', import.meta.url), 'utf8')
);
const pictures = projects.flatMap((project) =>
	(project.media ?? []).map((picture) => ({ project: project.id, ...picture }))
);

test('every picture a project names has its files, a description and a caption', () => {
	assert.ok(pictures.length > 0);
	for (const { project, id, alt, caption } of pictures) {
		assert.ok(id.startsWith(`${project}/`), `${id}: sits in its project's folder`);
		const entry = media[id];
		assert.ok(entry, `${id}: listed in media.json (run "make images")`);
		assert.ok(entry.width > 0 && entry.height > 0, `${id}: size`);
		for (const width of entry.widths) {
			const file = new URL(`../static/images/projects/${id}-${width}.webp`, import.meta.url);
			assert.ok(existsSync(file), `${id}: ${width}px file`);
		}
		assert.ok(alt.length >= 40, `${id}: says what the picture shows`);
		assert.ok(caption.trim(), `${id}: caption`);
	}
});

test('no picture is used twice', () => {
	const ids = pictures.map((picture) => picture.id);
	assert.equal(new Set(ids).size, ids.length);
});

test('a picture is written at each standard width below its own, then at its own', () => {
	assert.deepEqual(widthsFor(4032), WIDTHS);
	assert.deepEqual(widthsFor(2400), WIDTHS);
	assert.deepEqual(widthsFor(1280), [480, 960, 1280]);
	assert.deepEqual(widthsFor(480), [480]);
	assert.deepEqual(widthsFor(300), [300]);
});

test('nothing under a non-disclosure agreement is set up for automatic capture', () => {
	const ids = projects.map((project) => project.id);
	for (const { project } of captures) {
		assert.ok(ids.includes(project), `${project}: is a project`);
		assert.ok(!['immertec', 'enkra'].includes(project), `${project}: must not be captured`);
	}
});

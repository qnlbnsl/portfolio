import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleFrames } from '../src/lib/utils/frame-timing.js';

test('at 100 ms the slow camera still shows its 83 ms frame', () => {
	const { time, sources } = sampleFrames(3, false);
	assert.equal(time, 100);
	assert.deepEqual(
		sources.map((s) => s.index),
		[2, 3, 6]
	);
	assert.equal(sources[0].captured, 1000 / 12);
});

test('a 25 ms delay only affects the last feed and never shows a future frame', () => {
	assert.deepEqual(
		sampleFrames(3, true).sources.map((s) => s.index),
		[2, 3, 4]
	);
	for (let tick = 1; tick <= 30; tick++) {
		const { time, sources } = sampleFrames(tick, true);
		for (const s of sources) {
			assert.ok(s.captured + s.delay <= time + 1e-8);
			assert.ok(s.captured + s.delay + 1000 / s.rate > time);
		}
	}
});

test('the three views keep recording when a camera has no new picture', () => {
	const { sources } = sampleFrames(6, false);
	assert.deepEqual(
		sources.map((s) => s.arrivals),
		[[], [6], [11, 12]]
	);
	assert.deepEqual(
		sources.map((s) => s.index),
		[4, 6, 12]
	);
	assert.equal(sources[0].index, sampleFrames(5, false).sources[0].index);
});

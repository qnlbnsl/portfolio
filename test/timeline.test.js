import assert from 'node:assert/strict';
import test from 'node:test';
import { areas, experience, skills } from '../src/lib/data/experience.js';
import { buildTimeline, monthIndex, parsePeriod, yearByYear } from '../src/lib/utils/timeline.js';

const today = new Date(Date.UTC(2026, 10, 14));

test('a month becomes a count that can be subtracted', () => {
	assert.equal(monthIndex('Feb 2020') - monthIndex('Jan 2019'), 13);
	assert.throws(() => monthIndex('Octember 2025'));
	assert.throws(() => monthIndex('Oct'));
});

test('a period that ends in a month meets the one that starts in it', () => {
	const earlier = parsePeriod('Jan 2021 - Oct 2025', today);
	const later = parsePeriod('Oct 2025 - Present', today);
	assert.equal(earlier.end, later.start);
	assert.equal(earlier.current, false);
	assert.equal(later.current, true);
	assert.equal(later.end - later.start, 14, 'October 2025 through November 2026');
	assert.throws(() => parsePeriod('Oct 2025 - Jan 2025', today));
});

test('bars are placed on an axis that starts in January and ends today', () => {
	const { rows, years, yearWidth } = buildTimeline(
		[
			{ id: 'now', period: 'Jan 2026 - Present' },
			{ id: 'then', period: 'Jul 2025 - Jan 2026' }
		],
		today
	);
	// The axis covers January 2025 through November 2026: 23 months.
	assert.deepEqual(
		years.map(({ year }) => year),
		[2025, 2026]
	);
	assert.equal(years[0].at, 0);
	assert.ok(Math.abs(yearWidth - (12 / 23) * 100) < 0.001);
	const [now, then] = rows;
	assert.equal(now.id, 'now');
	assert.ok(Math.abs(now.at + now.span - 100) < 0.01, 'a current role reaches the right edge');
	assert.ok(Math.abs(then.at + then.span - now.at) < 0.01, 'the two roles meet');
});

test('every period in the résumé can be drawn', () => {
	for (const company of experience) {
		const { rows } = buildTimeline(company.roles, today);
		assert.equal(rows.length, company.roles.length);
		for (const row of rows) {
			assert.ok(row.at >= 0 && row.span > 0 && row.at + row.span <= 100.01, row.id);
		}
		assert.ok(rows.some((row) => row.current));
	}
});

test('every tool an area of work names comes from its résumé lines or the skills', () => {
	const skilled = skills.map((group) => group.items.toLowerCase()).join(' ');
	assert.equal(new Set(areas.map((area) => area.id)).size, areas.length);
	for (const area of areas) {
		assert.ok(area.work.length > 0, `${area.id}: has work`);
		const said = area.work.join(' ').toLowerCase();
		for (const tool of area.tools) {
			const name = tool.toLowerCase();
			assert.ok(said.includes(name) || skilled.includes(name), `${area.id}: ${tool}`);
		}
	}
});

test('year by year: a role counts in a year it spans two months or more of', () => {
	const steps = yearByYear(
		[
			{ id: 'long', title: 'Long', period: 'Jan 2019 - Jan 2022' },
			{ id: 'short', title: 'Short', period: 'Jan 2020 - Aug 2020' },
			{ id: 'now', title: 'Now', period: 'Oct 2025 - Present' }
		],
		today
	);
	assert.deepEqual(
		steps.map((s) => s.year),
		[2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]
	);
	const at = (/** @type {number} */ y) => steps.find((s) => s.year === y);
	assert.deepEqual(
		at(2019)?.started.map((r) => r.id),
		['long']
	);
	assert.deepEqual(
		at(2020)?.active.map((r) => r.id),
		['long', 'short']
	);
	assert.deepEqual(
		at(2020)?.ended.map((r) => r.id),
		['short']
	);
	// Ending in January means it's gone for the year, and the year says so.
	assert.deepEqual(
		at(2022)?.active.map((r) => r.id),
		[]
	);
	assert.deepEqual(
		at(2022)?.ended.map((r) => r.id),
		['long']
	);
	assert.deepEqual(
		at(2025)?.active.map((r) => r.id),
		['now']
	);
	assert.deepEqual(at(2026)?.ended, []);
});

test('year by year: ongoing roles stay visible in January while finished roles drop off', () => {
	const steps = yearByYear(
		[
			{ id: 'then', title: 'Then', period: 'Jan 2025 - Jan 2027' },
			{ id: 'now', title: 'Now', period: 'Oct 2025 - Present' }
		],
		new Date(Date.UTC(2027, 0, 1))
	);
	assert.deepEqual(
		steps.at(-1)?.active.map((role) => role.id),
		['now']
	);
});

test('year by year on the real roles peaks at five at once, in 2025', () => {
	const steps = yearByYear(experience[0].roles, today);
	const peak = Math.max(...steps.map((s) => s.active.length));
	assert.equal(peak, 5);
	assert.equal(steps.find((s) => s.active.length === peak)?.year, 2025);
});

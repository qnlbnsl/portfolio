/**
 * Turns the résumé's periods ("Jan 2021 - Oct 2025") into positions on one
 * shared time axis, so overlapping roles can be drawn as bars.
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * "Oct 2025" as a count of months, so two months can be subtracted.
 * @param {string} text
 */
export function monthIndex(text) {
	const [month, year] = text.trim().split(' ');
	const index = MONTHS.indexOf(month);
	if (index < 0 || !/^\d{4}$/.test(year ?? '')) throw new Error(`Not a month: "${text}"`);
	return Number(year) * 12 + index;
}

/**
 * A period ends where its last month begins, so "… - Oct 2025" meets
 * "Oct 2025 - …" with no gap. "Present" runs to the end of this month.
 * @param {string} period
 * @param {Date} today
 */
export function parsePeriod(period, today) {
	const [from, to] = period.split(' - ');
	const current = to === 'Present';
	const start = monthIndex(from);
	const end = current ? today.getUTCFullYear() * 12 + today.getUTCMonth() + 1 : monthIndex(to);
	if (end <= start) throw new Error(`A period must end after it starts: "${period}"`);
	return { start, end, current };
}

const percent = (/** @type {number} */ part, /** @type {number} */ whole) =>
	Math.round((part / whole) * 100000) / 1000;

/**
 * @template {{period: string}} T
 * @param {T[]} roles
 * @param {Date} today
 */
export function buildTimeline(roles, today) {
	const spans = roles.map((role) => ({ role, ...parsePeriod(role.period, today) }));
	// The axis starts on the January of the earliest role and ends today.
	const origin = Math.floor(Math.min(...spans.map((span) => span.start)) / 12) * 12;
	const end = Math.max(...spans.map((span) => span.end));
	const total = end - origin;
	const years = [];
	for (let month = origin; month < end; month += 12)
		years.push({ year: month / 12, at: percent(month - origin, total) });
	return {
		/** The width of one year, as a percentage of the axis. */
		yearWidth: percent(12, total),
		years,
		rows: spans.map(({ role, start, end: until, current }) => ({
			...role,
			current,
			at: percent(start - origin, total),
			span: percent(until - start, total)
		}))
	};
}

/**
 * The roles told one year at a time, oldest first: which ones I held that
 * year, and which started or ended in it. A role counts as held in a year if
 * it covers two months or more of it (or all of itself falls inside it), so a
 * role that ends in January isn't counted for that year, but the year still
 * says it ended.
 *
 * @template {{id: string, title: string, period: string}} T
 * @param {T[]} roles
 * @param {Date} today
 */
export function yearByYear(roles, today) {
	const spans = roles
		.map((role) => ({ role, ...parsePeriod(role.period, today) }))
		.sort((a, b) => a.start - b.start);
	const first = Math.floor(spans[0].start / 12);
	const last = today.getUTCFullYear();
	const steps = [];
	for (let year = first; year <= last; year++) {
		const from = year * 12;
		const to = from + 12;
		const held = spans.filter(({ start, end, current }) => {
			// In January an ongoing role has only one month on this year's axis.
			if (current && year === last) return true;
			const overlap = Math.min(end, to) - Math.max(start, from);
			return overlap >= 2 || (overlap > 0 && start >= from && end <= to);
		});
		/** This is the last year it's held: it ends in this year's December, or in next January. */
		const endsIn = (/** @type {{end: number, current: boolean}} */ { end, current }) =>
			!current && Math.floor((end - 1) / 12) === year;
		const pick = (/** @type {{role: T, current: boolean}} */ { role, current }) => ({
			id: role.id,
			title: role.title,
			current
		});
		steps.push({
			year,
			active: held.map((span) => ({ ...pick(span), ending: endsIn(span) })),
			started: spans.filter(({ start }) => Math.floor(start / 12) === year).map(pick),
			ended: spans.filter((span) => !span.current && Math.floor(span.end / 12) === year).map(pick)
		});
	}
	return steps;
}

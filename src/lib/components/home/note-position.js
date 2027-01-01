// Measure actual line endings, including the last line of a wrapped paragraph.
// The paper is out of flow, so placing it can't change any of these measurements.
// Returns null when there is no open space for the note.
/** @param {HTMLElement} note */
export function notePosition(note) {
	const host = /** @type {HTMLElement} */ (note.parentElement);
	const box = host.getBoundingClientRect();
	const column = host.closest('.copy') ?? host;
	const range = document.createRange();
	const lines = [];
	for (const el of column.querySelectorAll('p, h3, .links, .title-board')) {
		range.selectNodeContents(el);
		lines.push(...range.getClientRects());
	}
	const width = note.offsetWidth;
	const height = note.offsetHeight;
	const edge = document.documentElement.clientWidth;
	const clearance = column !== host && !host.closest('.story') ? 32 : 0;
	const right = Math.min(edge - 14, box.right + clearance);
	const center = box.bottom - parseFloat(getComputedStyle(host).lineHeight) / 2;
	const anchor = note.classList.contains('estimate') ? center + 13 : center;
	const tilt = (Math.abs(parseFloat(getComputedStyle(note).rotate) || 0) * Math.PI) / 180;
	const overhang = Math.ceil((width * Math.sin(tilt)) / 2);
	const gap = 12 + Math.ceil(height * Math.sin(tilt));

	// Try the end of the sentence, then the open space beside the whole passage.
	for (const middle of [
		anchor,
		anchor + 7,
		box.top + box.height / 2,
		anchor - height / 4,
		anchor - height / 3,
		// A principle’s note can slide down over the divider, where nothing is written.
		...(host.closest('.principles')
			? [0.25, 0.4, 0.55, 0.7].map((drop) => anchor + height * drop)
			: [])
	]) {
		const top = middle - height / 2;
		const bottom = top + height + overhang;
		const occupied = lines.filter((r) => r.bottom > top - overhang + 1 && r.top < bottom - 1);
		const left = Math.max(box.left, ...occupied.map((r) => r.right)) + gap;
		if (left + width + gap / 2 <= right) {
			return { x: left - box.left, y: top - box.top };
		}
	}
	// Wide windows have a real margin outside the story. A principle has its heading there.
	if (!host.closest('.principles') && box.left >= width + 2 * gap) {
		return { x: -width - gap, y: center - box.top - height / 2 };
	}
	return null;
}

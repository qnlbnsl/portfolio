// Colour contrast as WCAG defines it, for the figures in the contrast guide.
// The figures compute every ratio they print from these functions, so a
// number on the page can never drift from the colours drawn beside it.

/** @param {string} hex `#RRGGBB` @returns {[number, number, number]} */
export function channels(hex) {
	const match = /^#([0-9a-f]{6})$/i.exec(hex);
	if (!match) throw new Error(`Not a #RRGGBB colour: ${hex}`);
	const value = parseInt(match[1], 16);
	return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/** @param {number[]} rgb @returns {string} */
export function toHex(rgb) {
	return (
		'#' +
		rgb
			.map((c) => Math.round(c).toString(16).padStart(2, '0'))
			.join('')
			.toUpperCase()
	);
}

/** Relative luminance, 0 for black to 1 for white. @param {string} hex */
export function luminance(hex) {
	const [r, g, b] = channels(hex).map((c) => {
		const s = c / 255;
		return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The contrast ratio of two colours, from 1 to 21. @param {string} a @param {string} b */
export function contrast(a, b) {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
}

/**
 * A colour drawn at some opacity over a background.
 * @param {string} top @param {number} alpha 0 to 1 @param {string} under
 */
export function blend(top, alpha, under) {
	const t = channels(top);
	const u = channels(under);
	return toHex(t.map((c, i) => c * alpha + u[i] * (1 - alpha)));
}

/**
 * The opacity of a layer that would turn `base` into `seen`, worked out per
 * channel. If one even layer explains the colour, the three answers agree.
 * @param {string} base @param {string} seen @param {string} layer
 */
export function solveLayer(base, seen, layer = '#FFFFFF') {
	const b = channels(base);
	const s = channels(seen);
	const l = channels(layer);
	return b.map((c, i) => (s[i] - c) / (l[i] - c));
}

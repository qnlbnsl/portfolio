import { eachDot } from './font.js';

/**
 * A small drawing surface for making pixel art in code. A pixel is one 32-bit
 * number in the byte order a canvas uses; 0 means "nothing here".
 */

/** @param {number} r @param {number} g @param {number} b */
export const rgb = (r, g, b) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;

/** @param {string} code - for example "#c8322e" */
export function hex(code) {
	const n = parseInt(code.slice(1), 16);
	return rgb(n >> 16, (n >> 8) & 255, n & 255);
}

/** Brighter above 1, darker below. @param {number} c @param {number} f */
export function scale(c, f) {
	if (c === 0) return 0;
	const r = Math.min(255, (c & 255) * f);
	const g = Math.min(255, ((c >> 8) & 255) * f);
	const b = Math.min(255, ((c >> 16) & 255) * f);
	return rgb(r, g, b);
}

/** @param {number} a @param {number} b @param {number} t - 0 gives a, 1 gives b */
export function mix(a, b, t) {
	const part = (/** @type {number} */ shift) =>
		((a >> shift) & 255) + (((b >> shift) & 255) - ((a >> shift) & 255)) * t;
	return rgb(part(0), part(8), part(16));
}

/** A repeatable random number source, so the art is the same on every load. */
export function random(/** @type {number} */ seed) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export class Pix {
	/** @param {number} w @param {number} h @param {number} [fill] */
	constructor(w, h, fill = 0) {
		this.w = w;
		this.h = h;
		this.d = new Uint32Array(w * h).fill(fill);
	}

	/** @param {number} x @param {number} y @param {number} c */
	set(x, y, c) {
		x = Math.floor(x);
		y = Math.floor(y);
		if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c;
		return this;
	}

	/** @param {number} x @param {number} y */
	get(x, y) {
		return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0;
	}

	/** @param {number} x @param {number} y @param {number} w @param {number} h @param {number} c */
	rect(x, y, w, h, c) {
		for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
		return this;
	}

	/** An unfilled box. @param {number} x @param {number} y @param {number} w @param {number} h @param {number} c */
	frame(x, y, w, h, c) {
		this.rect(x, y, w, 1, c).rect(x, y + h - 1, w, 1, c);
		return this.rect(x, y, 1, h, c).rect(x + w - 1, y, 1, h, c);
	}

	/** @param {number} cx @param {number} cy @param {number} rx @param {number} ry @param {number} c */
	ellipse(cx, cy, rx, ry, c) {
		for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
			for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
				const u = (x - cx) / rx;
				const v = (y - cy) / ry;
				if (u * u + v * v <= 1) this.set(x, y, c);
			}
		return this;
	}

	/** @param {number} x0 @param {number} y0 @param {number} x1 @param {number} y1 @param {number} c @param {number} [thick] */
	line(x0, y0, x1, y1, c, thick = 1) {
		const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1) * 2;
		const off = (thick - 1) / 2;
		for (let i = 0; i <= steps; i++) {
			const x = x0 + ((x1 - x0) * i) / steps;
			const y = y0 + ((y1 - y0) * i) / steps;
			this.rect(Math.round(x - off), Math.round(y - off), thick, thick, c);
		}
		return this;
	}

	/** A filled shape from corner points. @param {number[][]} points @param {number} c */
	poly(points, c) {
		const ys = points.map((p) => p[1]);
		for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
			/** @type {number[]} */
			const cuts = [];
			for (let i = 0; i < points.length; i++) {
				const [ax, ay] = points[i];
				const [bx, by] = points[(i + 1) % points.length];
				if (ay === by) continue;
				const mid = y + 0.5;
				if (mid >= Math.min(ay, by) && mid < Math.max(ay, by))
					cuts.push(ax + ((mid - ay) / (by - ay)) * (bx - ax));
			}
			cuts.sort((a, b) => a - b);
			for (let i = 0; i + 1 < cuts.length; i += 2)
				for (let x = Math.round(cuts[i]); x < Math.round(cuts[i + 1]); x++) this.set(x, y, c);
		}
		return this;
	}

	/** @param {number} x @param {number} y @param {string} text @param {number} c @param {number} [size] */
	text(x, y, text, c, size = 1) {
		eachDot(text, (i, j) => this.rect(x + i * size, y + j * size, size, size, c));
		return this;
	}

	/** A one-pixel line around everything drawn so far. @param {number} c */
	outline(c) {
		const before = this.d.slice();
		const at = (/** @type {number} */ x, /** @type {number} */ y) =>
			x >= 0 && y >= 0 && x < this.w && y < this.h ? before[y * this.w + x] : 0;
		for (let y = 0; y < this.h; y++)
			for (let x = 0; x < this.w; x++)
				if (!at(x, y) && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)))
					this.d[y * this.w + x] = c;
		return this;
	}

	/** Uneven brightness, so a flat colour reads as a surface. @param {() => number} rand @param {number} amount */
	speckle(rand, amount) {
		for (let i = 0; i < this.d.length; i++)
			this.d[i] = scale(this.d[i], 1 + (rand() - 0.5) * amount);
		return this;
	}

	/** @param {Pix} src @param {number} x @param {number} y */
	blit(src, x, y) {
		for (let j = 0; j < src.h; j++)
			for (let i = 0; i < src.w; i++) {
				const c = src.d[j * src.w + i];
				if (c) this.set(x + i, y + j, c);
			}
		return this;
	}
}

/** Darkness steps, nearest first. Level 0 is the art as drawn. */
export const SHADES = [1, 0.88, 0.76, 0.65, 0.55, 0.46, 0.38, 0.3];

/**
 * One copy of the pixels per darkness step, so the renderer never multiplies.
 * @param {Uint32Array} pixels
 */
export function shaded(pixels) {
	return SHADES.map((f) => (f === 1 ? pixels : pixels.map((c) => scale(c, f))));
}

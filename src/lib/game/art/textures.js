import { C } from './palette.js';
import { Pix, mix, random, scale, shaded } from './pix.js';

/**
 * Every wall, floor, ceiling and door, drawn in code as a 64 by 64 picture.
 * `TEXTURES` is the order they are numbered in; a map cell holds that number.
 */

const S = 64;

/** @type {Record<string, (rand: () => number) => Pix>} */
const draw = {
	none: () => new Pix(S, S, C.black),

	// ---- Level 1: the startup ----
	drywall: (rand) => {
		const p = new Pix(S, S, C.cream).speckle(rand, 0.06);
		p.rect(0, 0, S, 2, scale(C.cream, 0.8));
		p.rect(0, 2, 1, 52, scale(C.cream, 0.9));
		p.rect(0, 54, S, 10, C.brown).rect(0, 54, S, 1, C.tan).rect(0, 63, S, 1, C.umber);
		return p;
	},
	brick: (rand) => {
		const p = new Pix(S, S, C.grey);
		for (let row = 0; row < 8; row++)
			for (let col = -1; col < 4; col++) {
				const x = col * 16 + (row % 2 ? 8 : 0);
				const tone = mix(C.crimson, C.orange, 0.15 + rand() * 0.35);
				p.rect(x + 1, row * 8 + 1, 15, 7, tone);
				p.rect(x + 1, row * 8 + 7, 15, 1, scale(tone, 0.75));
			}
		return p.speckle(rand, 0.12);
	},
	whiteboard: (rand) => {
		const p = draw.drywall(rand);
		p.rect(5, 9, 54, 36, C.silver).rect(6, 10, 52, 34, C.white);
		p.text(9, 13, 'TODO:', C.blue).text(9, 21, 'EVERYTHING', C.red);
		p.line(10, 39, 22, 33, C.ink).line(22, 33, 30, 36, C.ink).line(30, 36, 46, 28, C.ink);
		p.line(46, 28, 43, 28, C.ink).line(46, 28, 46, 31, C.ink);
		p.rect(5, 45, 54, 2, C.grey).rect(12, 44, 6, 1, C.red).rect(22, 44, 6, 1, C.blue);
		return p;
	},
	window: (rand) => {
		const p = draw.drywall(rand);
		p.rect(7, 7, 50, 40, C.white);
		for (let y = 0; y < 36; y++) p.rect(9, 9 + y, 46, 1, mix(C.blue, C.sky, y / 36));
		for (const [x, w, h] of [
			[9, 8, 14],
			[18, 6, 22],
			[25, 10, 10],
			[36, 7, 26],
			[44, 11, 16]
		]) {
			p.rect(x, 45 - h, w, h, C.navy);
			for (let wy = 47 - h; wy < 44; wy += 4)
				for (let wx = x + 1; wx < x + w - 1; wx += 3) if (rand() < 0.5) p.set(wx, wy, C.yellow);
		}
		p.rect(31, 9, 2, 36, C.white).rect(9, 26, 46, 2, C.white);
		p.rect(7, 47, 50, 2, C.silver);
		return p;
	},
	exitwall: (rand) => {
		const p = new Pix(S, S, C.slate).speckle(rand, 0.08);
		p.rect(8, 16, 48, 48, C.grey).rect(10, 18, 21, 46, C.silver).rect(33, 18, 21, 46, C.silver);
		p.rect(31, 18, 2, 46, C.ink);
		p.rect(14, 2, 36, 11, C.forest).frame(14, 2, 36, 11, C.black);
		p.text(21, 5, 'EXIT', C.lime, 1).text(38, 5, '>', C.lime);
		p.rect(58, 34, 3, 6, C.amber);
		return p;
	},

	// ---- Level 2: audit season ----
	woodpanel: (rand) => {
		const p = new Pix(S, S, C.brown);
		for (let x = 0; x < S; x += 16) {
			p.rect(x, 0, 1, S, C.umber);
			for (let n = 0; n < 5; n++) {
				const gx = x + 2 + Math.floor(rand() * 12);
				p.rect(gx, Math.floor(rand() * 40), 1, 10 + Math.floor(rand() * 14), scale(C.brown, 0.85));
			}
		}
		p.speckle(rand, 0.08);
		p.rect(0, 40, S, 3, C.tan).rect(0, 43, S, 1, C.umber);
		p.rect(0, 58, S, 6, C.umber);
		return p;
	},
	filing: (rand) => {
		const body = mix(C.grey, C.teal, 0.35);
		const p = new Pix(S, S, scale(body, 0.7));
		for (let col = 0; col < 2; col++)
			for (let row = 0; row < 4; row++) {
				const x = col * 32 + 2;
				const y = row * 16 + 1;
				p.rect(x, y, 28, 14, body).rect(x, y + 13, 28, 1, scale(body, 0.8));
				p.rect(x + 9, y + 3, 10, 4, C.white).rect(
					x + 10,
					y + 4,
					5 + Math.floor(rand() * 3),
					1,
					C.ink
				);
				p.rect(x + 10, y + 9, 8, 2, C.silver);
			}
		return p.speckle(rand, 0.05);
	},

	// ---- Level 3: production. Warm on one cloud, cool on the other ----
	panelA: (rand) => {
		const p = new Pix(S, S, C.slate).speckle(rand, 0.1);
		p.rect(0, 0, S, 1, C.ink).rect(0, 31, S, 2, C.ink).rect(0, 63, S, 1, C.ink);
		p.rect(0, 0, 1, S, C.ink).rect(32, 0, 1, S, C.ink);
		for (const [x, y] of [
			[3, 3],
			[28, 3],
			[35, 3],
			[60, 3],
			[3, 60],
			[28, 60],
			[35, 60],
			[60, 60]
		])
			p.set(x, y, C.silver);
		p.rect(0, 24, S, 5, C.orange).rect(0, 28, S, 1, scale(C.orange, 0.7));
		return p;
	},
	rackA: (rand) => rack(rand, C.ink, C.black, [C.lime, C.amber, C.orange], C.orange),
	panelB: (rand) => {
		const p = new Pix(S, S, C.white).speckle(rand, 0.05);
		p.rect(0, 0, S, 1, C.silver).rect(0, 31, S, 2, C.silver).rect(0, 63, S, 1, C.silver);
		p.rect(0, 0, 1, S, C.silver).rect(32, 0, 1, S, C.silver);
		p.rect(0, 24, S, 5, C.blue).rect(0, 28, S, 1, C.navy);
		return p;
	},
	rackB: (rand) => rack(rand, C.silver, C.white, [C.cyan, C.blue, C.sky], C.blue),
	prodwall: (rand) => {
		const p = new Pix(S, S, C.ink).speckle(rand, 0.12);
		p.rect(0, 0, S, 1, C.black).rect(0, 63, S, 1, C.black).rect(0, 0, 1, S, C.black);
		p.rect(0, 8, S, 4, C.crimson).rect(0, 9, S, 2, C.red);
		p.poly(
			[
				[32, 22],
				[46, 46],
				[18, 46]
			],
			C.amber
		);
		p.rect(31, 29, 3, 9, C.black).rect(31, 40, 3, 3, C.black);
		for (let x = 0; x < S; x += 8)
			p.poly(
				[
					[x, 54],
					[x + 4, 54],
					[x + 8, 62],
					[x + 4, 62]
				],
				C.amber
			);
		return p;
	},

	// ---- Doors ----
	door: (rand) => door(rand, C.grey, 0),
	doorRed: (rand) => door(rand, C.grey, C.red),
	doorBlue: (rand) => door(rand, C.grey, C.blue),
	gate: (rand) => {
		const p = new Pix(S, S, C.slate);
		for (let y = 0; y < S; y += 6) p.rect(0, y, S, 1, C.ink).rect(0, y + 1, S, 1, C.grey);
		for (let x = -16; x < S; x += 16)
			p.poly(
				[
					[x, 22],
					[x + 8, 22],
					[x + 24, 42],
					[x + 16, 42]
				],
				C.amber
			);
		p.rect(0, 21, S, 1, C.black).rect(0, 42, S, 1, C.black);
		return p.speckle(rand, 0.06);
	},

	// ---- Floors ----
	carpet: (rand) => {
		const p = new Pix(S, S, mix(C.slate, C.blue, 0.35)).speckle(rand, 0.22);
		p.rect(0, 0, S, 1, C.ink)
			.rect(0, 0, 1, S, C.ink)
			.rect(32, 0, 1, S, mix(C.slate, C.ink, 0.5));
		return p.rect(0, 32, S, 1, mix(C.slate, C.ink, 0.5));
	},
	tile: (rand) => {
		const p = new Pix(S, S, C.cream);
		p.rect(0, 0, 32, 32, C.tan).rect(32, 32, 32, 32, C.tan);
		p.speckle(rand, 0.1);
		p.rect(0, 0, S, 1, C.brown).rect(0, 32, S, 1, C.brown);
		return p.rect(0, 0, 1, S, C.brown).rect(32, 0, 1, S, C.brown);
	},
	grateA: (rand) => grate(rand, C.slate, C.ink),
	floorB: (rand) => {
		const p = new Pix(S, S, C.silver).speckle(rand, 0.06);
		p.rect(0, 0, S, 1, C.blue).rect(0, 0, 1, S, C.blue);
		for (let y = 8; y < S; y += 8) for (let x = 8; x < S; x += 8) p.set(x, y, C.grey);
		return p;
	},
	floorProd: (rand) => grate(rand, mix(C.ink, C.crimson, 0.35), C.black),
	exitpad: (rand) => {
		const p = new Pix(S, S, C.forest).speckle(rand, 0.1);
		p.frame(0, 0, S, S, C.lime).frame(1, 1, 62, 62, C.lime);
		for (const y of [14, 30, 46])
			p.poly(
				[
					[32, y],
					[48, y + 12],
					[40, y + 12],
					[32, y + 6],
					[24, y + 12],
					[16, y + 12]
				],
				C.lime
			);
		return p;
	},

	// ---- Ceilings ----
	ceilOffice: (rand) => {
		const p = new Pix(S, S, C.white).speckle(rand, 0.08);
		p.rect(0, 0, S, 1, C.silver).rect(0, 32, S, 1, C.silver);
		p.rect(0, 0, 1, S, C.silver).rect(32, 0, 1, S, C.silver);
		p.rect(4, 4, 25, 25, C.yellow).frame(4, 4, 25, 25, C.silver).rect(16, 4, 1, 25, C.silver);
		return p;
	},
	ceilDark: (rand) => {
		const p = new Pix(S, S, C.ink).speckle(rand, 0.15);
		p.rect(0, 10, S, 6, C.slate).rect(0, 10, S, 1, C.grey).rect(0, 15, S, 1, C.black);
		p.rect(40, 0, 5, S, C.slate).rect(40, 0, 1, S, C.grey).rect(44, 0, 1, S, C.black);
		return p;
	},
	ceilB: (rand) => {
		const p = new Pix(S, S, C.silver).speckle(rand, 0.05);
		p.rect(0, 0, S, 1, C.grey).rect(0, 0, 1, S, C.grey);
		p.rect(24, 8, 16, 48, C.white).frame(24, 8, 16, 48, C.sky);
		return p;
	}
};

/**
 * A wall of servers.
 * @param {() => number} rand @param {number} frame @param {number} unit @param {number[]} leds @param {number} stripe
 */
function rack(rand, frame, unit, leds, stripe) {
	const p = new Pix(S, S, frame);
	p.rect(0, 0, S, 3, stripe);
	for (let col = 0; col < 2; col++)
		for (let y = 5; y < 60; y += 6) {
			const x = col * 32 + 3;
			p.rect(x, y, 26, 5, unit).rect(x, y + 4, 26, 1, scale(unit, 0.7));
			for (let v = 0; v < 5; v++) p.rect(x + 2 + v * 2, y + 1, 1, 3, scale(frame, 0.8));
			for (let n = 0; n < 3; n++)
				if (rand() < 0.75) p.set(x + 16 + n * 3, y + 2, leds[Math.floor(rand() * leds.length)]);
		}
	p.rect(31, 3, 2, 61, scale(frame, 0.7));
	return p;
}

/** @param {() => number} rand @param {number} base @param {number} lock - a key colour, or 0 for none */
function door(rand, base, lock) {
	const p = new Pix(S, S, base).speckle(rand, 0.06);
	p.frame(0, 0, S, S, C.ink).frame(1, 1, 62, 62, C.slate);
	p.frame(8, 6, 48, 22, C.slate).frame(8, 34, 48, 24, C.slate);
	p.rect(50, 30, 6, 3, C.ink);
	if (lock) {
		p.rect(2, 28, 60, 5, lock).rect(2, 32, 60, 1, scale(lock, 0.7));
		p.rect(46, 12, 8, 11, C.ink).rect(48, 14, 4, 3, lock).rect(48, 19, 4, 1, C.silver);
	}
	return p;
}

/** @param {() => number} rand @param {number} metal @param {number} gap */
function grate(rand, metal, gap) {
	const p = new Pix(S, S, metal).speckle(rand, 0.12);
	for (let y = 4; y < S; y += 8) for (let x = 4; x < S; x += 8) p.rect(x, y, 4, 2, gap);
	p.rect(0, 0, S, 1, gap).rect(0, 0, 1, S, gap);
	return p;
}

export const TEXTURES = Object.keys(draw);

/** A texture's number, for map cells. */
export const textureId = (/** @type {string} */ name) => {
	const id = TEXTURES.indexOf(name);
	if (id < 0) throw new Error(`No texture called "${name}"`);
	return id;
};

/** Every texture at every darkness step: `built[id][shade]` is its pixels. */
export function buildTextures() {
	return TEXTURES.map((name, i) => shaded(draw[name](random(100 + i)).d));
}

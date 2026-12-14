import { C } from './palette.js';
import { Pix, mix, scale, shaded } from './pix.js';

/**
 * Everything that is not a wall: the enemies, what they throw, what you pick
 * up, the furniture, and the weapon in your hand. All drawn in code.
 *
 * @typedef {{w: number, h: number, px: Uint32Array[]}} Sprite
 * @typedef {{walk: Sprite[], attack: Sprite, dead: Sprite, hit: Sprite}} Creature
 */

/** @param {Pix} p @returns {Sprite} */
const done = (p) => ({ w: p.w, h: p.h, px: shaded(p.d) });

/** The same shape in plain white, shown for an instant when something is hit. */
function whitened(/** @type {Pix} */ p) {
	const out = new Pix(p.w, p.h);
	out.d.set(p.d.map((c) => (c ? C.white : 0)));
	return out;
}

/**
 * @param {(frame: number) => Pix} drawFrame - 0 and 1 walk, 2 attacks
 * @param {() => Pix} drawDead
 * @returns {Creature}
 */
function creature(drawFrame, drawDead) {
	const frames = [0, 1, 2].map((f) => drawFrame(f).outline(C.black));
	return {
		walk: [done(frames[0]), done(frames[1])],
		attack: done(frames[2]),
		dead: done(drawDead().outline(C.black)),
		hit: done(whitened(frames[0]))
	};
}

/** Two eyes that are not pleased. @param {Pix} p @param {number} x @param {number} y @param {number} gap @param {number} [glow] */
function eyes(p, x, y, gap, glow = C.white) {
	for (const [ex, tilt] of [
		[x, 1],
		[x + gap, -1]
	]) {
		p.rect(ex, y, 4, 3, glow).rect(ex + 1 + (tilt > 0 ? 1 : 0), y + 1, 2, 2, C.black);
		p.line(
			ex - (tilt > 0 ? 1 : -1),
			y - 3 + (tilt > 0 ? 0 : 1),
			ex + 3 + (tilt > 0 ? 1 : -1),
			y - 2 - (tilt > 0 ? 0 : 1),
			C.black
		);
	}
}

/** A puddle, for anything that leaves one. @param {number} w @param {number} c */
function splat(w, c) {
	const p = new Pix(w, 10);
	p.ellipse(w / 2, 6, w / 2 - 2, 3, c).ellipse(w / 2 - 4, 5, 3, 1, scale(c, 1.3));
	return p;
}

// ---- Enemies ----

function bug(/** @type {number} */ f) {
	const p = new Pix(32, 32);
	const k = f === 1 ? 2 : 0;
	for (const side of [-1, 1]) {
		for (let n = 0; n < 3; n++) {
			const y = 15 + n * 5;
			const lift = (n + (side > 0 ? 1 : 0)) % 2 ? k : -k;
			p.line(16 + side * 6, y, 16 + side * 12, y + 3 + lift, C.umber, 2);
			p.line(16 + side * 12, y + 3 + lift, 16 + side * 14, y + 7 + lift, C.umber, 2);
		}
		p.line(16 + side * 2, 7, 16 + side * (6 + k), f === 2 ? 0 : 2, C.umber);
	}
	p.ellipse(16, 20, 8, 9, C.green).ellipse(16, 22, 8, 7, C.forest).ellipse(16, 19, 7, 7, C.green);
	p.ellipse(12.5, 16, 2.5, 3.5, C.lime).line(16, 12, 16, 28, C.forest);
	p.ellipse(16, 10, 5, 4, C.umber);
	p.rect(12, 9, 3, 2, f === 2 ? C.red : C.yellow).rect(18, 9, 3, 2, f === 2 ? C.red : C.yellow);
	p.line(14, 14, 13, 16 + (f === 2 ? 1 : 0), C.cream).line(
		18,
		14,
		19,
		16 + (f === 2 ? 1 : 0),
		C.cream
	);
	return p;
}

function deck(/** @type {number} */ f) {
	const p = new Pix(36, 30);
	const flap = f === 1 ? 3 : f === 2 ? -2 : 0;
	// The two slides behind, flapping like wings.
	p.poly(
		[
			[2, 8 - flap],
			[16, 6],
			[16, 20],
			[2, 20 - flap]
		],
		C.silver
	);
	p.poly(
		[
			[34, 8 - flap],
			[20, 6],
			[20, 20],
			[34, 20 - flap]
		],
		C.silver
	);
	p.rect(4, 11 - flap, 8, 1, C.grey).rect(24, 11 - flap, 8, 1, C.grey);
	// The slide in front: a title, a chart going up and to the right.
	p.rect(7, 9, 22, 17, C.white).rect(7, 9, 22, 3, C.orange);
	p.rect(10, 22, 3, 3, C.blue).rect(14, 20, 3, 5, C.blue).rect(18, 18, 3, 7, C.blue);
	p.rect(22, 16, 3, 9, C.blue);
	p.line(10, 20, 25, 13, C.red).line(25, 13, 22, 13, C.red).line(25, 13, 25, 16, C.red);
	eyes(p, 11, 14, 9);
	return p;
}

function bill(/** @type {number} */ f) {
	const p = new Pix(32, 42);
	const step = f === 1 ? 2 : 0;
	p.line(11, 31, 10 - step, 39, C.ink, 2).line(20, 31, 21 + step, 39, C.ink, 2);
	p.rect(7 - step, 39, 5, 2, C.ink).rect(20 + step, 39, 5, 2, C.ink);
	p.rect(5, 2, 22, 28, C.white);
	for (let x = 5; x < 27; x += 4)
		p.poly(
			[
				[x, 30],
				[x + 4, 30],
				[x + 2, 33]
			],
			C.white
		);
	p.rect(5, 2, 22, 4, C.orange);
	p.rect(8, 14, 9, 1, C.silver).rect(8, 17, 7, 1, C.silver).rect(8, 20, 9, 1, C.silver);
	p.text(18, 13, '$', C.red, 2);
	p.rect(8, 24, 16, 5, C.red).text(10, 24, 'DUE', C.white);
	eyes(p, 9, 9, 9);
	if (f === 2)
		p.rect(11, 12, 10, 2, C.black).rect(12, 13, 2, 1, C.white).rect(17, 13, 2, 1, C.white);
	return p;
}

function audit(/** @type {number} */ f) {
	const p = new Pix(36, 46);
	const step = f === 1 ? 2 : 0;
	p.line(12, 35, 11 - step, 43, C.ink, 2).line(21, 35, 22 + step, 43, C.ink, 2);
	p.rect(8 - step, 43, 5, 2, C.ink).rect(21 + step, 43, 5, 2, C.ink);
	p.rect(4, 4, 25, 32, C.brown).rect(4, 34, 25, 2, C.umber);
	p.rect(7, 8, 19, 25, C.white);
	p.rect(11, 1, 11, 6, C.silver).rect(14, 0, 5, 2, C.grey);
	eyes(p, 9, 13, 9);
	for (const [y, ok] of [
		[19, true],
		[24, false],
		[29, false]
	]) {
		p.frame(9, Number(y), 4, 4, C.ink);
		p.rect(10, Number(y) + 1, 2, 2, ok ? C.green : C.red);
		p.rect(15, Number(y) + 1, 9, 1, C.silver);
	}
	// The arm and the red pen. It comes up to throw.
	const up = f === 2 ? 12 : 0;
	p.line(29, 22, 33, 18 - up, C.ink, 2);
	p.line(33, 17 - up, 34, 9 - up, C.red, 2).set(34, 8 - up, C.black);
	return p;
}

/** @param {number} f @param {boolean} again - the resubmission */
function grant(f, again) {
	const p = new Pix(64, 64);
	const wave = f === 1 ? 4 : f === 2 ? -6 : 0;
	const sheet = again ? mix(C.white, C.pink, 0.12) : C.white;
	p.line(10, 38, 3, 30 + wave, sheet, 4).line(54, 38, 61, 30 - wave, sheet, 4);
	p.rect(1, 26 + wave, 6, 5, sheet).rect(57, 26 - wave, 6, 5, sheet);
	// The stack, each sheet a little out of line with the one under it.
	let seed = 7;
	for (let y = 60; y >= 10; y -= 2) {
		seed = (seed * 31 + 11) % 97;
		const off = (seed % 7) - 3;
		p.rect(10 + off, y, 44, 2, sheet).rect(10 + off, y + 1, 44, 1, C.silver);
		if (seed % 5 === 0) p.rect(54 + off, y, 4, 2, [C.yellow, C.pink, C.cyan][seed % 3]);
		if (seed % 11 === 0) p.rect(6 + off, y, 4, 2, C.amber);
	}
	p.rect(26, 4, 12, 8, C.black).rect(29, 1, 2, 4, C.silver).rect(33, 1, 2, 4, C.silver);
	// Something looks out from between the pages.
	p.rect(14, 22, 36, 9, C.ink);
	const glow = again ? C.red : C.yellow;
	p.rect(20, 24, 7, 4, glow).rect(37, 24, 7, 4, glow);
	p.rect(23, 25, 3, 3, C.black).rect(38, 25, 3, 3, C.black);
	p.line(18, 21, 28, 23, C.black, 2).line(46, 21, 36, 23, C.black, 2);
	const stamp = again ? C.red : C.blue;
	p.rect(13, 38, 38, 11, sheet).frame(13, 38, 38, 11, stamp).frame(14, 39, 36, 9, stamp);
	if (again) p.text(17, 41, 'RESUBMIT', stamp);
	else p.text(19, 41, 'PHASE I', stamp);
	return p;
}

function grantDead() {
	const p = new Pix(64, 20);
	let seed = 3;
	for (let n = 0; n < 16; n++) {
		seed = (seed * 37 + 5) % 101;
		const x = 2 + (seed % 44);
		const y = 6 + ((seed >> 2) % 10);
		p.rect(x, y, 16, 3, C.white).rect(x, y + 2, 16, 1, C.silver);
	}
	return p;
}

function gcp(/** @type {number} */ f) {
	const p = new Pix(64, 52);
	const sway = f === 1 ? 2 : 0;
	// The racks it drags, on cables.
	for (const x of [12, 42]) {
		const dx = x < 30 ? sway : -sway;
		p.line(x + 5, 26, x + 5 + dx, 36, C.black).line(x + 8, 26, x + 8 + dx, 36, C.black);
		p.rect(x + dx, 36, 13, 15, C.ink).frame(x + dx, 36, 13, 15, C.slate);
		for (let y = 38; y < 50; y += 3)
			p.rect(x + 2 + dx, y, 6, 1, C.slate).set(x + 10 + dx, y, y % 2 ? C.lime : C.amber);
	}
	const dark = mix(C.slate, C.navy, 0.4);
	p.ellipse(18, 18, 13, 9, dark).ellipse(34, 13, 15, 11, dark).ellipse(49, 19, 11, 8, dark);
	p.rect(8, 18, 50, 9, dark).ellipse(32, 26, 24, 4, scale(dark, 0.7));
	p.ellipse(16, 14, 8, 4, C.grey).ellipse(33, 8, 10, 4, C.grey).ellipse(48, 15, 6, 3, C.grey);
	eyes(p, 23, 17, 14);
	p.rect(27, 23, 10, 2, C.black);
	if (f === 2)
		p.poly(
			[
				[30, 27],
				[38, 27],
				[33, 37],
				[38, 37],
				[28, 51],
				[31, 40],
				[26, 40]
			],
			C.yellow
		);
	else for (const x of [22, 30, 38, 44]) p.rect(x, 29 + ((x + sway * 3) % 5), 1, 3, C.cyan);
	return p;
}

/** @param {number} f @param {boolean} stalled - down to its last notch */
function prod(f, stalled) {
	const p = new Pix(64, 64);
	const body = stalled ? C.crimson : C.red;
	const lit = stalled ? C.red : C.orange;
	// The siren on top.
	p.rect(27, 1, 10, 7, f === 1 ? C.yellow : C.red).rect(25, 7, 14, 2, C.ink);
	if (f === 1) p.line(22, 3, 16, 1, C.yellow).line(42, 3, 48, 1, C.yellow);
	// Three drums, one on the other: the picture everyone draws for a database.
	for (let k = 2; k >= 0; k--) {
		const y = 13 + k * 16;
		p.rect(10, y, 44, 14, body).ellipse(32, y + 14, 22, 5, body);
		p.rect(10, y, 5, 14, scale(body, 0.7)).rect(49, y, 5, 14, scale(body, 0.7));
		p.ellipse(32, y, 22, 5, lit).ellipse(32, y, 18, 3, mix(lit, C.yellow, 0.35));
	}
	if (stalled) {
		p.line(24, 28, 30, 34, C.black, 2).line(30, 28, 24, 34, C.black, 2);
		p.line(36, 28, 42, 34, C.black, 2).line(42, 28, 36, 34, C.black, 2);
		p.line(14, 16, 22, 24, C.black).line(22, 24, 18, 30, C.black).line(46, 40, 52, 50, C.black);
		if (f === 1)
			p.rect(8, 20, 2, 2, C.yellow).rect(55, 44, 2, 2, C.yellow).rect(30, 9, 2, 2, C.yellow);
	} else {
		p.rect(21, 28, 8, 6, C.yellow).rect(36, 28, 8, 6, C.yellow);
		p.rect(24, 30, 4, 4, C.black).rect(37, 30, 4, 4, C.black);
		p.line(19, 25, 30, 28, C.black, 2).line(46, 25, 35, 28, C.black, 2);
	}
	p.rect(19, 46, 26, 12, f === 2 && !stalled ? C.crimson : C.black);
	p.text(21, 47, '500', f === 2 && !stalled ? C.white : C.yellow, 2);
	return p;
}

function prodDead() {
	const p = new Pix(64, 30);
	p.ellipse(32, 22, 26, 7, C.ink).rect(12, 10, 40, 12, C.slate).ellipse(32, 10, 20, 4, C.grey);
	p.ellipse(32, 22, 20, 4, C.slate);
	p.text(24, 13, 'OK', C.lime, 2);
	return p;
}

// ---- Things thrown ----

const shots = {
	finding: () => new Pix(10, 10).line(1, 1, 8, 8, C.red, 2).line(8, 1, 1, 8, C.red, 2),
	page: () => {
		const p = new Pix(12, 14).rect(1, 1, 10, 12, C.white);
		for (let y = 3; y < 12; y += 2) p.rect(3, y, 6, 1, C.grey);
		return p;
	},
	bolt: () =>
		new Pix(10, 18).poly(
			[
				[4, 0],
				[9, 0],
				[6, 7],
				[9, 7],
				[2, 17],
				[4, 10],
				[1, 10]
			],
			C.yellow
		),
	error: () => {
		const p = new Pix(14, 14).poly(
			[
				[7, 1],
				[13, 12],
				[1, 12]
			],
			C.red
		);
		return p.rect(6, 4, 2, 5, C.white).rect(6, 10, 2, 1, C.white);
	},
	rollback: () => {
		const p = new Pix(22, 22).ellipse(11, 11, 9, 9, C.cyan).ellipse(11, 11, 6, 6, C.white);
		return p.ellipse(11, 11, 3, 3, C.cyan);
	}
};

// ---- Things picked up ----

const pickups = {
	coffee: () => {
		const p = new Pix(14, 20);
		p.line(5, 4, 4, 1, C.silver).line(9, 4, 10, 1, C.silver);
		p.rect(2, 6, 10, 2, C.white).rect(3, 8, 8, 11, C.white).rect(3, 11, 8, 5, C.tan);
		return p.rect(4, 6, 6, 1, C.brown);
	},
	pizza: () => {
		const p = new Pix(22, 18);
		p.poly(
			[
				[1, 3],
				[21, 3],
				[11, 17]
			],
			C.amber
		);
		p.rect(1, 1, 20, 3, C.tan);
		p.ellipse(7, 7, 2, 2, C.red).ellipse(14, 7, 2, 2, C.red).ellipse(11, 12, 1.5, 1.5, C.red);
		return p;
	},
	ammo: () => {
		const p = new Pix(22, 16).rect(1, 3, 20, 12, C.slate).rect(1, 3, 20, 2, C.grey);
		for (const x of [5, 11, 17]) p.ellipse(x, 10, 2, 2, C.red);
		return p;
	},
	keyRed: () => card(C.red),
	keyBlue: () => card(C.blue),
	debugger: () => {
		const p = new Pix(30, 16);
		p.rect(2, 3, 20, 3, C.slate).rect(2, 7, 20, 3, C.slate).rect(18, 2, 10, 9, C.grey);
		p.rect(22, 10, 5, 6, C.ink).ellipse(22, 4, 2, 2, C.red);
		return p;
	},
	rollback: () => {
		const p = new Pix(26, 26).ellipse(13, 13, 12, 12, C.cyan).ellipse(13, 13, 10, 10, C.navy);
		p.ellipse(13, 13, 6, 6, C.white).ellipse(13, 13, 4, 4, C.navy);
		p.rect(13, 3, 8, 10, C.navy);
		p.poly(
			[
				[13, 4],
				[19, 7],
				[13, 10]
			],
			C.white
		);
		return p;
	}
};

/** A key card. @param {number} c */
function card(c) {
	const p = new Pix(18, 13).rect(1, 1, 16, 11, C.white).rect(1, 1, 16, 4, c);
	return p.rect(3, 7, 4, 3, C.amber).rect(9, 7, 6, 1, C.grey).rect(9, 9, 4, 1, C.grey);
}

// ---- Furniture ----

const decor = {
	couch: () => {
		const p = new Pix(48, 26);
		p.rect(2, 2, 44, 14, C.orange).rect(2, 2, 44, 2, scale(C.orange, 1.2));
		p.rect(0, 9, 7, 14, scale(C.orange, 0.8)).rect(41, 9, 7, 14, scale(C.orange, 0.8));
		p.rect(7, 13, 34, 8, scale(C.orange, 1.1)).rect(23, 13, 1, 8, scale(C.orange, 0.8));
		p.rect(3, 23, 3, 3, C.umber).rect(42, 23, 3, 3, C.umber);
		return p;
	},
	desk: () => {
		const p = new Pix(44, 36);
		p.rect(12, 1, 20, 14, C.ink).rect(14, 3, 16, 10, C.navy);
		for (let y = 4; y < 12; y += 2) p.rect(15, y, 4 + ((y * 5) % 9), 1, y % 4 ? C.lime : C.cyan);
		p.rect(20, 15, 4, 3, C.slate).rect(16, 18, 12, 1, C.slate);
		p.rect(1, 19, 42, 4, C.tan).rect(1, 22, 42, 1, C.brown);
		p.rect(3, 23, 3, 13, C.brown).rect(38, 23, 3, 13, C.brown);
		p.rect(34, 14, 4, 5, C.white).rect(35, 13, 2, 1, C.brown);
		return p;
	},
	plant: () => {
		const p = new Pix(22, 38);
		for (const [x, y, rx, ry] of [
			[11, 8, 4, 8],
			[5, 13, 4, 6],
			[17, 13, 4, 6],
			[8, 18, 5, 5],
			[14, 18, 5, 5]
		])
			p.ellipse(x, y, rx, ry, (x + y) % 2 ? C.green : C.forest);
		p.rect(10, 16, 2, 10, C.forest);
		p.poly(
			[
				[4, 25],
				[18, 25],
				[15, 37],
				[7, 37]
			],
			C.orange
		);
		return p.rect(3, 24, 16, 3, scale(C.orange, 1.2));
	},
	lamp: () => {
		const p = new Pix(16, 52);
		p.poly(
			[
				[4, 1],
				[12, 1],
				[15, 13],
				[1, 13]
			],
			C.yellow
		);
		return p.rect(7, 13, 2, 35, C.slate).rect(3, 48, 10, 3, C.slate);
	},
	sodas: () => {
		const p = new Pix(18, 11);
		for (const [x, c] of [
			[1, C.red],
			[7, C.green],
			[13, C.blue]
		])
			p.rect(Number(x), 2, 4, 9, Number(c)).rect(Number(x), 1, 4, 2, C.silver);
		return p;
	},
	boxes: () => {
		const p = new Pix(34, 32);
		for (const [x, y] of [
			[1, 17],
			[17, 17],
			[9, 2]
		]) {
			p.rect(x, y, 16, 14, C.tan).rect(x, y, 16, 4, scale(C.tan, 1.15));
			p.rect(x + 5, y + 7, 6, 3, C.white).rect(x + 6, y + 1, 4, 2, C.umber);
		}
		return p;
	}
};

// ---- The weapon in your hand: a suit sleeve, a cuff, and whatever it holds ----

/** @param {Pix} p @param {number} x - where the grip is */
function hand(p, x) {
	p.poly(
		[
			[x - 12, 96],
			[x - 9, 66],
			[x + 15, 66],
			[x + 22, 96]
		],
		C.navy
	);
	p.line(x - 3, 96, x, 72, scale(C.navy, 0.7));
	p.rect(x - 9, 61, 24, 6, C.white)
		.rect(x - 9, 66, 24, 1, C.silver)
		.rect(x + 9, 63, 2, 2, C.amber);
	p.rect(x - 7, 46, 20, 16, C.skin).rect(x - 7, 46, 4, 16, C.skinShade);
	for (let n = 0; n < 4; n++) p.rect(x - 7, 47 + n * 4, 9, 1, C.skinShade);
}

const weapons = {
	print: (/** @type {boolean} */ fire) => {
		const p = new Pix(96, 96);
		if (fire) p.ellipse(48, 14, 13, 11, C.yellow).ellipse(48, 15, 7, 7, C.white);
		p.rect(42, 14, 12, 14, C.ink).rect(44, 12, 8, 4, C.black);
		p.rect(36, 26, 24, 26, C.grey).rect(36, 26, 3, 26, C.silver).rect(57, 26, 3, 26, C.slate);
		p.rect(40, 30, 16, 11, C.black);
		p.text(42, 33, fire ? 'LOG' : '>_', C.lime);
		p.rect(41, 44, 14, 2, C.slate).rect(41, 47, 14, 2, C.slate);
		hand(p, 45);
		return p.outline(C.black);
	},
	debugger: (/** @type {boolean} */ fire) => {
		const p = new Pix(96, 96);
		if (fire) p.ellipse(48, 12, 22, 12, C.orange).ellipse(48, 13, 14, 8, C.yellow);
		p.rect(34, 10, 11, 20, C.ink).rect(51, 10, 11, 20, C.ink);
		p.rect(36, 8, 7, 4, C.black).rect(53, 8, 7, 4, C.black);
		p.rect(30, 28, 36, 24, C.slate).rect(30, 28, 3, 24, C.grey).rect(63, 28, 3, 24, C.ink);
		p.ellipse(48, 38, 6, 6, C.black).ellipse(48, 38, 4, 4, C.red).set(46, 36, C.white);
		p.rect(34, 47, 28, 2, C.ink);
		hand(p, 45);
		return p.outline(C.black);
	},
	rollback: (/** @type {boolean} */ fire) => {
		const p = new Pix(96, 96);
		if (fire) p.ellipse(48, 14, 26, 14, C.cyan).ellipse(48, 15, 16, 9, C.white);
		p.rect(36, 6, 24, 22, C.navy).ellipse(48, 8, 12, 5, C.cyan).ellipse(48, 8, 8, 3, C.black);
		p.rect(26, 26, 44, 28, C.blue).rect(26, 26, 4, 28, C.sky).rect(66, 26, 4, 28, C.navy);
		p.ellipse(48, 40, 9, 9, C.white).ellipse(48, 40, 6, 6, C.blue).rect(48, 30, 8, 9, C.blue);
		p.poly(
			[
				[48, 31],
				[54, 34],
				[48, 37]
			],
			C.white
		);
		hand(p, 45);
		return p.outline(C.black);
	}
};

export function buildSprites() {
	/** @param {Record<string, () => Pix>} set */
	const all = (set) =>
		Object.fromEntries(
			Object.entries(set).map(([name, make]) => [name, done(make().outline(C.black))])
		);
	/** @type {Record<string, Creature>} */
	const creatures = {
		bug: creature(bug, () => splat(26, C.lime)),
		deck: creature(deck, () =>
			new Pix(30, 8).rect(2, 3, 26, 4, C.white).rect(2, 3, 26, 1, C.orange)
		),
		bill: creature(bill, () =>
			new Pix(30, 8).rect(2, 3, 26, 4, C.white).rect(8, 4, 10, 2, C.green)
		),
		audit: creature(audit, () =>
			new Pix(30, 9).rect(2, 3, 26, 5, C.brown).rect(5, 4, 20, 3, C.white)
		),
		grant: creature((f) => grant(f, false), grantDead),
		resubmission: creature((f) => grant(f, true), grantDead),
		gcp: creature(gcp, () => splat(50, C.sky)),
		prod: creature((f) => prod(f, false), prodDead),
		prodStalled: creature((f) => prod(f, true), prodDead)
	};
	return {
		creatures,
		shots: all(shots),
		pickups: all(pickups),
		decor: all(decor),
		weapons: Object.fromEntries(
			Object.entries(weapons).map(([name, make]) => [name, [done(make(false)), done(make(true))]])
		)
	};
}

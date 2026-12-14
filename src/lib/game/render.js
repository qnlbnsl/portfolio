import { eachDot, textWidth } from './art/font.js';
import { C } from './art/palette.js';
import { SHADES, scale } from './art/pix.js';
import { cast } from './cast.js';
import { DECOR, ENEMIES, PICKUPS, SHOTS } from './data/tables.js';
import { size, tagOf } from './world.js';

/**
 * Turns the world into a small picture: floor and ceiling, then walls, then
 * everything standing in the room, then the weapon in your hand. It reads the
 * world and never changes it.
 *
 * @typedef {import('./art/sprites.js').Sprite} Sprite
 * @typedef {{textures: Uint32Array[][], sprites: ReturnType<typeof import('./art/sprites.js').buildSprites>}} Art
 * @typedef {{w: number, h: number, pixels: Uint32Array, depth: Float32Array}} View
 */

/** How far the eye is from the screen, as a share of the picture's height. */
const FOCAL = 1.21;
const FOG = scale(C.black, 0.6);
const LAST = SHADES.length - 1;

/** @param {number} w @param {number} h @param {Uint32Array} [pixels] @returns {View} */
export function createView(w, h, pixels = new Uint32Array(w * h)) {
	return { w, h, pixels, depth: new Float32Array(w) };
}

/** How dark something this far away is drawn. @param {number} far */
const shadeAt = (far) => Math.min(LAST, Math.floor(far * 0.75));

/**
 * @param {View} view
 * @param {import('./world.js').World} s
 * @param {Art} art
 * @param {{weapon?: boolean, tags?: boolean, siren?: boolean, lift?: number}} [show] - The first three are on unless
 *   set false. `lift` raises the weapon, to clear a readout laid over the bottom of the picture.
 */
export function render(view, s, art, show = {}) {
	const { w, h, pixels, depth } = view;
	const { level, player: p } = s;
	const half = h >> 1;
	const focal = h * FOCAL;
	const plane = w / 2 / focal;
	const dirX = Math.cos(p.dir);
	const dirY = Math.sin(p.dir);
	const plX = -dirY * plane;
	const plY = dirX * plane;

	// ---- Floor and ceiling, a row at a time ----
	const leftX = dirX - plX;
	const leftY = dirY - plY;
	const acrossX = (2 * plX) / w;
	const acrossY = (2 * plY) / w;
	const fallbackFloor = level.floorTex[0];
	const fallbackCeil = level.ceilTex[0];
	for (let y = half + 1; y < h; y++) {
		const far = (0.5 * focal) / (y - half);
		const shade = shadeAt(far);
		let fx = p.x + far * leftX;
		let fy = p.y + far * leftY;
		const sx = far * acrossX;
		const sy = far * acrossY;
		const floorRow = y * w;
		const ceilRow = (h - y) * w;
		for (let x = 0; x < w; x++) {
			const cx = Math.floor(fx);
			const cy = Math.floor(fy);
			let floor = fallbackFloor;
			let ceil = fallbackCeil;
			if (cx >= 0 && cy >= 0 && cx < level.w && cy < level.h) {
				const cell = cy * level.w + cx;
				floor = level.floorTex[cell];
				ceil = level.ceilTex[cell];
			}
			const t = ((((fy - cy) * 64) & 63) << 6) | (((fx - cx) * 64) & 63);
			pixels[floorRow + x] = art.textures[floor][shade][t];
			pixels[ceilRow + x] = art.textures[ceil][shade][t];
			fx += sx;
			fy += sy;
		}
	}
	pixels.fill(FOG, half * w, (half + 1) * w);
	pixels.copyWithin(0, w, 2 * w);

	// ---- Walls, a column at a time ----
	for (let x = 0; x < w; x++) {
		const cam = (2 * (x + 0.5)) / w - 1;
		const found = cast(level, p.x, p.y, dirX + plX * cam, dirY + plY * cam);
		const far = Math.max(0.02, found.dist);
		depth[x] = far;
		if (found.tex === 0) continue;
		const tall = focal / far;
		const top = half - tall / 2;
		const from = Math.max(0, Math.ceil(top));
		const to = Math.min(h, Math.ceil(top + tall));
		const texture = art.textures[found.tex][Math.min(LAST, shadeAt(far) + found.side)];
		const tx = Math.min(63, Math.floor(found.u * 64));
		const stepY = 64 / tall;
		let ty = (from - top) * stepY;
		for (let y = from; y < to; y++) {
			pixels[y * w + x] = texture[((ty & 63) << 6) | tx];
			ty += stepY;
		}
	}

	// ---- Everything standing in the room, farthest first ----
	/** @type {{sprite: Sprite, x: number, y: number, h: number, z: number, far: number, tag: string}[]} */
	const standing = [];
	const add = (
		/** @type {Sprite} */ sprite,
		/** @type {number} */ x,
		/** @type {number} */ y,
		/** @type {number} */ tall,
		z = 0,
		tag = ''
	) => {
		// How far in front of the eye it is, measured the way walls are.
		const far = (x - p.x) * dirX + (y - p.y) * dirY;
		if (far > 0.15) standing.push({ sprite, x, y, h: tall, z, far, tag });
	};

	const { creatures, pickups, decor, shots, weapons } = art.sprites;
	for (const d of s.decor)
		add(decor[d.kind], d.x, d.y, DECOR[/** @type {keyof typeof DECOR} */ (d.kind)].h);
	for (const item of s.pickups) {
		if (item.taken) continue;
		const float = item.kind === 'rollback' ? 0.2 + Math.sin(s.time * 4) * 0.05 : 0;
		add(
			pickups[item.kind],
			item.x,
			item.y,
			PICKUPS[/** @type {keyof typeof PICKUPS} */ (item.kind)].h,
			float
		);
	}
	for (const e of s.enemies) {
		const def = ENEMIES[e.kind];
		const look =
			creatures[
				e.kind === 'grant' && e.phase === 2
					? 'resubmission'
					: e.kind === 'prod' && e.phase === 2
						? 'prodStalled'
						: e.kind
			];
		if (e.dead || e.down > 0) {
			if (e.gone > 30) continue;
			const flat = look.dead;
			add(flat, e.x, e.y, (def.h * flat.h) / look.walk[0].h);
			continue;
		}
		const sprite =
			e.pain > 0 ? look.hit : e.strike > 0 ? look.attack : look.walk[Math.floor(e.anim * 5) % 2];
		const bob = def.z ? Math.sin(e.anim * 3) * 0.04 : 0;
		const tag = show.tags !== false && e.awake && def.tag ? tagOf(e) : '';
		add(sprite, e.x, e.y, def.h * size(e), (def.z ?? 0) + bob, tag);
	}
	for (const shot of s.shots)
		add(shots[shot.kind], shot.x, shot.y, SHOTS[shot.kind].h, shot.z - SHOTS[shot.kind].h / 2);
	standing.sort((a, b) => b.far - a.far);

	for (const it of standing) {
		const side = (it.x - p.x) * -dirY + (it.y - p.y) * dirX;
		const centre = w / 2 + (side / it.far) * focal;
		const tall = (focal * it.h) / it.far;
		const wide = (tall * it.sprite.w) / it.sprite.h;
		const bottom = half + ((0.5 - it.z) * focal) / it.far;
		const top = bottom - tall;
		const left = centre - wide / 2;
		const x0 = Math.max(0, Math.ceil(left));
		const x1 = Math.min(w, Math.ceil(left + wide));
		const y0 = Math.max(0, Math.ceil(top));
		const y1 = Math.min(h, Math.ceil(bottom));
		const px = it.sprite.px[shadeAt(it.far * 0.8)];
		const stepX = it.sprite.w / wide;
		const stepY = it.sprite.h / tall;
		for (let x = x0; x < x1; x++) {
			if (depth[x] <= it.far) continue;
			const tx = Math.min(it.sprite.w - 1, Math.floor((x - left) * stepX));
			let ty = (y0 - top) * stepY;
			for (let y = y0; y < y1; y++) {
				const c = px[Math.min(it.sprite.h - 1, Math.floor(ty)) * it.sprite.w + tx];
				if (c) pixels[y * w + x] = c;
				ty += stepY;
			}
		}
		const mid = Math.floor(centre);
		if (it.tag && it.far < 9 && mid >= 0 && mid < w && depth[mid] > it.far)
			label(view, it.tag, mid, Math.floor(top) - 9);
	}

	if (s.alarm && show.siren !== false) siren(view, s.time);
	if (show.weapon === false) return;

	// ---- The weapon, swaying as you walk ----
	const held = weapons[p.weapon][p.flash > 0 ? 1 : 0];
	const sway = Math.round(Math.sin(p.walked * 5) * 3);
	const dip = Math.round(Math.abs(Math.cos(p.walked * 5)) * 3) + (p.flash > 0 ? 4 : 0);
	stamp(
		view,
		held,
		Math.floor(w / 2 - held.w / 2) + sway,
		h - held.h + 12 + dip - (show.lift ?? 0)
	);

	const cx = w >> 1;
	for (const [dx, dy] of [
		[-4, 0],
		[-3, 0],
		[3, 0],
		[4, 0],
		[0, -4],
		[0, -3],
		[0, 3],
		[0, 4]
	])
		pixels[(half + dy) * w + cx + dx] = C.white;
}

/** A sprite straight onto the screen, no distance. @param {View} view @param {Sprite} sprite @param {number} left @param {number} top */
function stamp(view, sprite, left, top) {
	const px = sprite.px[0];
	for (let y = Math.max(0, -top); y < sprite.h && top + y < view.h; y++)
		for (let x = Math.max(0, -left); x < sprite.w && left + x < view.w; x++) {
			const c = px[y * sprite.w + x];
			if (c) view.pixels[(top + y) * view.w + left + x] = c;
		}
}

/** A name on a dark plate, centred on x. @param {View} view @param {string} text @param {number} x @param {number} y */
function label(view, text, x, y) {
	const wide = textWidth(text) + 4;
	const left = Math.max(1, Math.min(view.w - wide - 1, x - (wide >> 1)));
	const top = Math.max(1, Math.min(view.h - 10, y));
	for (let j = 0; j < 9; j++)
		for (let i = 0; i < wide; i++) view.pixels[(top + j) * view.w + left + i] = C.black;
	eachDot(text, (i, j) => (view.pixels[(top + 2 + j) * view.w + left + 2 + i] = C.white));
}

/** The last room's red light, slow enough to be safe to look at. @param {View} view @param {number} time */
function siren(view, time) {
	const lit = 0.5 + 0.5 * Math.sin(time * Math.PI * 2 * 0.9);
	if (lit < 0.5) return;
	const keep = 1 - (lit - 0.5) * 0.45;
	const { pixels } = view;
	for (let i = 0; i < pixels.length; i++) {
		const c = pixels[i];
		const g = ((c >> 8) & 255) * keep;
		const b = ((c >> 16) & 255) * keep;
		pixels[i] = (c & 0xff0000ff) | (g << 8) | (b << 16);
	}
}

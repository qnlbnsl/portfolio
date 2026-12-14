import { DOOR } from './level.js';

/**
 * One ray across the map: where it stops, what it hit, and how far along that
 * wall. The renderer casts one per column; the rules cast them to ask "can
 * this see that" and "what does this bullet hit".
 *
 * The answer is written into `hit` and reused, so a frame makes no garbage.
 */
export const hit = { dist: 0, tex: 0, u: 0, side: 0 };

/**
 * @param {import('./level.js').Level} level
 * @param {number} ox @param {number} oy - where the ray starts
 * @param {number} rx @param {number} ry - its direction. `dist` comes back in lengths of this.
 */
export function cast(level, ox, oy, rx, ry) {
	const { w, h, grid, doors, doorAt } = level;
	let mx = Math.floor(ox);
	let my = Math.floor(oy);
	const ddx = Math.abs(1 / rx);
	const ddy = Math.abs(1 / ry);
	const sx = rx < 0 ? -1 : 1;
	const sy = ry < 0 ? -1 : 1;
	let tx = (rx < 0 ? ox - mx : mx + 1 - ox) * ddx;
	let ty = (ry < 0 ? oy - my : my + 1 - oy) * ddy;
	let side = 0;

	for (let i = 0; i < 128; i++) {
		if (tx < ty) {
			tx += ddx;
			mx += sx;
			side = 0;
		} else {
			ty += ddy;
			my += sy;
			side = 1;
		}
		if (mx < 0 || my < 0 || mx >= w || my >= h) break;
		const cell = my * w + mx;
		const c = grid[cell];
		if (c === 0) continue;

		if (c === DOOR) {
			// A door is a thin wall across the middle of its cell, sliding sideways.
			const door = doors[doorAt[cell]];
			if (door.open >= 1) continue;
			const t = door.vert ? (mx + 0.5 - ox) / rx : (my + 0.5 - oy) / ry;
			const across = door.vert ? oy + t * ry - my : ox + t * rx - mx;
			if (t > 0 && across >= door.open && across < 1) {
				hit.dist = t;
				hit.tex = door.tex;
				hit.u = across - door.open;
				hit.side = door.vert ? 0 : 1;
				return hit;
			}
			continue;
		}

		const dist = side === 0 ? tx - ddx : ty - ddy;
		const along = side === 0 ? oy + dist * ry : ox + dist * rx;
		let u = along - Math.floor(along);
		// Keep the picture the right way round whichever face you look at.
		if ((side === 0 && rx < 0) || (side === 1 && ry > 0)) u = 1 - u;
		hit.dist = dist;
		hit.tex = c;
		hit.u = u;
		hit.side = side;
		return hit;
	}
	hit.dist = 1e9;
	hit.tex = 0;
	hit.u = 0;
	hit.side = 0;
	return hit;
}

/**
 * Whether one point can see another, with no wall or shut door between.
 * @param {import('./level.js').Level} level
 * @param {number} ax @param {number} ay @param {number} bx @param {number} by
 */
export function sees(level, ax, ay, bx, by) {
	const dx = bx - ax;
	const dy = by - ay;
	const far = Math.hypot(dx, dy);
	if (far < 0.001) return true;
	return cast(level, ax, ay, dx / far, dy / far).dist >= far - 0.02;
}

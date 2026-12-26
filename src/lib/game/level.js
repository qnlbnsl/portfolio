import { textureId } from './art/textures.js';

/**
 * Turns a map drawn in characters (see data/levels.js) into what the game
 * runs on, and checks that a map can be finished.
 *
 * @typedef {import('./data/levels.js').LevelDef} LevelDef
 * @typedef {'door' | 'red' | 'blue' | 'secret' | 'gate'} DoorKind
 * @typedef {{cell: number, x: number, y: number, kind: DoorKind, vert: boolean, tex: number, open: number, moving: number, hold: number}} Door
 * @typedef {{type: 'enemy' | 'pickup' | 'decor', kind: string, x: number, y: number}} Thing
 */

/** What a map cell holds when it is a door. Anything else above 0 is a wall's texture. */
export const DOOR = 255;

/** @type {Record<string, DoorKind>} */
const DOORS = { D: 'door', R: 'red', B: 'blue', S: 'secret', Z: 'gate' };
const DOOR_TEXTURE = { door: 'door', red: 'doorRed', blue: 'doorBlue', gate: 'gate' };
/** @type {Record<string, string>} */
const ENEMY = { b: 'bug', d: 'deck', a: 'bill', u: 'audit', 1: 'grant', 2: 'gcp', 3: 'prod' };
/** @type {Record<string, string>} */
const PICKUP = { c: 'coffee', p: 'pizza', m: 'ammo', g: 'debugger', r: 'keyRed', k: 'keyBlue' };
/** @type {Record<string, string>} */
const FURNITURE = { o: 'couch', t: 'desk', f: 'plant', l: 'lamp', s: 'sodas', x: 'boxes' };

/** The zone a cell is in: the last one listed that covers it. */
function zoneAt(/** @type {LevelDef} */ def, /** @type {number} */ x, /** @type {number} */ y) {
	let found;
	for (const zone of def.zones ?? []) {
		const [x0, y0, x1, y1] = zone.box;
		if (x >= x0 && x <= x1 && y >= y0 && y <= y1) found = zone;
	}
	return found;
}

const isWall = (/** @type {LevelDef} */ def, /** @type {string} */ ch) =>
	ch === 'E' || ch === undefined || ch in def.walls;

/** @param {LevelDef} def */
export function parseLevel(def) {
	const h = def.map.length;
	const w = def.map[0].length;
	const grid = new Uint8Array(w * h);
	const floorTex = new Uint8Array(w * h);
	const ceilTex = new Uint8Array(w * h);
	const exit = new Uint8Array(w * h);
	const doorAt = new Int16Array(w * h).fill(-1);
	/** @type {Door[]} */
	const doors = [];
	/** @type {Thing[]} */
	const things = [];
	const start = { x: 1.5, y: 1.5, dir: def.facing };
	let rollbackSpot = { x: 1.5, y: 1.5 };

	for (let y = 0; y < h; y++)
		for (let x = 0; x < w; x++) {
			const ch = def.map[y][x];
			const cell = y * w + x;
			const zone = zoneAt(def, x, y);
			const wallName = (/** @type {string} */ c) => zone?.walls?.[c] ?? def.walls[c];
			floorTex[cell] = textureId(zone?.floor ?? def.floor);
			ceilTex[cell] = textureId(zone?.ceil ?? def.ceil);
			const centre = { x: x + 0.5, y: y + 0.5 };

			if (ch === 'E') grid[cell] = textureId('exitwall');
			else if (ch in def.walls) grid[cell] = textureId(wallName(ch));
			else if (ch in DOORS) {
				const kind = DOORS[ch];
				const tex = kind === 'secret' ? textureId(wallName('#')) : textureId(DOOR_TEXTURE[kind]);
				// A door stands across the way through: side to side if the way runs up and down.
				const vert = !isWall(def, def.map[y][x - 1]) && !isWall(def, def.map[y][x + 1]);
				grid[cell] = DOOR;
				doorAt[cell] = doors.length;
				doors.push({ cell, ...centre, kind, vert, tex, open: 0, moving: 0, hold: 0 });
			} else if (ch === 'X') {
				exit[cell] = 1;
				floorTex[cell] = textureId('exitpad');
			} else if (ch === 'P') Object.assign(start, centre);
			else if (ch === '*') rollbackSpot = centre;
			else if (ch in ENEMY) things.push({ type: 'enemy', kind: ENEMY[ch], ...centre });
			else if (ch in PICKUP) things.push({ type: 'pickup', kind: PICKUP[ch], ...centre });
			else if (ch in FURNITURE) things.push({ type: 'decor', kind: FURNITURE[ch], ...centre });
		}

	return { def, w, h, grid, floorTex, ceilTex, exit, doorAt, doors, things, start, rollbackSpot };
}

/** @typedef {ReturnType<typeof parseLevel>} Level */

/**
 * Everything wrong with a map, in plain words. An empty list means it can be
 * played from the start to the end.
 * @param {LevelDef} def
 */
export function checkLevel(def) {
	/** @type {string[]} */
	const problems = [];
	const h = def.map.length;
	const w = def.map[0].length;
	const known = new Set([...'.PX*DRBSZE', ...Object.keys({ ...ENEMY, ...PICKUP, ...FURNITURE })]);
	const at = (/** @type {number} */ x, /** @type {number} */ y) => def.map[y]?.[x];
	let starts = 0;

	def.map.forEach((row, y) => {
		if (row.length !== w) problems.push(`row ${y} is ${row.length} wide, not ${w}`);
		[...row].forEach((ch, x) => {
			if (!known.has(ch) && !(ch in def.walls)) problems.push(`unknown "${ch}" at ${x},${y}`);
			if (ch === 'P') starts++;
			const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1;
			if (edge && !isWall(def, ch)) problems.push(`the edge is open at ${x},${y}`);
			if (ch in DOORS) {
				const across = !isWall(def, at(x - 1, y)) && !isWall(def, at(x + 1, y));
				const along = !isWall(def, at(x, y - 1)) && !isWall(def, at(x, y + 1));
				const framed = across
					? isWall(def, at(x, y - 1)) && isWall(def, at(x, y + 1))
					: isWall(def, at(x - 1, y)) && isWall(def, at(x + 1, y));
				if (across === along || !framed) problems.push(`the door at ${x},${y} is not in a doorway`);
			}
		});
	});
	if (starts !== 1) problems.push(`${starts} starting places`);
	if (problems.length) return problems;

	// Walk the map the way a player has to: a locked door opens only once its
	// key has been reached, and a gate only once its boss has been.
	const level = parseLevel(def);
	const seen = new Uint8Array(w * h);
	const has = { red: false, blue: false, gate: false };
	const bossCells = level.things.filter((t) => t.kind === 'grant' || t.kind === 'gcp');
	const from = Math.floor(level.start.y) * w + Math.floor(level.start.x);
	for (let grew = true; grew; ) {
		grew = false;
		const queue = [from];
		const mark = new Uint8Array(w * h);
		mark[from] = 1;
		for (let i = 0; i < queue.length; i++) {
			const c = queue[i];
			if (!seen[c]) (seen[c] = 1), (grew = true);
			for (const n of [c - 1, c + 1, c - w, c + w]) {
				if (mark[n]) continue;
				const door = level.doors[level.doorAt[n]];
				const shut = door && (door.kind === 'red' || door.kind === 'blue' || door.kind === 'gate');
				if (level.grid[n] !== 0 && !door) continue;
				if (shut && !has[/** @type {'red' | 'blue' | 'gate'} */ (door.kind)]) continue;
				mark[n] = 1;
				queue.push(n);
			}
		}
		const reached = (/** @type {{x: number, y: number}} */ t) =>
			seen[Math.floor(t.y) * w + Math.floor(t.x)] === 1;
		has.red ||= level.things.some((t) => t.kind === 'keyRed' && reached(t));
		has.blue ||= level.things.some((t) => t.kind === 'keyBlue' && reached(t));
		has.gate ||= bossCells.length > 0 && bossCells.every(reached);
	}

	for (const t of level.things)
		if (!seen[Math.floor(t.y) * w + Math.floor(t.x)])
			problems.push(`the ${t.kind} at ${Math.floor(t.x)},${Math.floor(t.y)} cannot be reached`);
	for (const door of level.doors)
		if (!seen[door.cell])
			problems.push(`the ${door.kind} door at ${door.cell % w} cannot be reached`);
	const hasExit = level.exit.some((v) => v === 1);
	const ends = hasExit
		? level.exit.some((v, c) => v === 1 && seen[c])
		: level.things.some((t) => t.kind === 'prod');
	if (!ends) problems.push('there is no way to finish');
	return problems;
}

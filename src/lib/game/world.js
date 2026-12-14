import { cast, sees } from './cast.js';
import { ENEMIES, PICKUPS, DECOR, PROD_FLOOR, SHOTS, WEAPONS } from './data/tables.js';
import { LEVELS } from './data/levels.js';
import { lines } from './data/lines.js';
import { DOOR, parseLevel } from './level.js';

/**
 * The rules. `createWorld` sets a level up and `step` moves it forward by a
 * slice of time, given what the player wants to do. Nothing here draws or
 * makes a sound: the world leaves notes in `events` and the page acts on them.
 *
 * @typedef {object} Input
 * @property {number} move - 1 forward, -1 back.
 * @property {number} strafe - 1 right, -1 left.
 * @property {number} turn - Radians to turn right now (mouse or finger).
 * @property {number} spin - 1 turns right at keyboard speed, -1 left.
 * @property {boolean} fire
 * @property {boolean} use
 * @property {string} weapon - A weapon to switch to, or ''.
 *
 * @typedef {{type: 'kill' | 'line' | 'hurt' | 'pickup' | 'shoot' | 'door' | 'locked' | 'secret' | 'boss' | 'dead' | 'done' | 'won' | 'hit' | 'throw' | 'rollback', kind?: string, text?: string}} GameEvent
 *
 * @typedef {object} Carry - What comes with you from one level to the next.
 * @property {number} hp
 * @property {number} ammo
 * @property {boolean} debugger
 */

/** What you start the game with. @returns {Carry} */
export const freshCarry = () => ({ hp: 100, ammo: 0, debugger: false });

/** @returns {Input} */
export const noInput = () => ({
	move: 0,
	strafe: 0,
	turn: 0,
	spin: 0,
	fire: false,
	use: false,
	weapon: ''
});

const PLAYER_R = 0.24;

/** @param {string} kind @param {number} x @param {number} y @param {boolean} [spawned] */
function makeEnemy(kind, x, y, spawned = false) {
	const def = ENEMIES[kind];
	return {
		kind,
		x,
		y,
		hp: def.hp,
		max: def.hp,
		/** Seen the player yet? */
		awake: false,
		dead: false,
		/** Seconds since it died, for the corpse. */
		gone: 0,
		/** Counts up, for the walk cycle. */
		anim: Math.random() * 4,
		/** White flash after a hit. */
		pain: 0,
		/** Until the next attack. */
		cool: 0.6 + Math.random(),
		/** Showing the attack frame. */
		strike: 0,
		/** A bite in progress: time until it lands. */
		wind: 0,
		look: Math.random() * 0.3,
		canSee: false,
		spawned,
		/** The AWS bill: how far it has grown, 0 to 1. */
		grow: 0,
		/** The Grant: 1, then 2. Prod: 2 once stalled. */
		phase: 1,
		/** The Grant, lying beaten between phases. */
		down: 0,
		/** A second timer, for a boss's other attack. */
		cool2: 4,
		orbit: Math.random() * 6
	};
}

/** @typedef {ReturnType<typeof makeEnemy>} Enemy */

/**
 * @param {number} index - Which level, from 0.
 * @param {Carry} carry
 */
export function createWorld(index, carry) {
	const level = parseLevel(LEVELS[index]);
	const things = level.things;
	const enemies = things.filter((t) => t.type === 'enemy').map((t) => makeEnemy(t.kind, t.x, t.y));
	return {
		index,
		level,
		player: {
			x: level.start.x,
			y: level.start.y,
			dir: level.start.dir,
			hp: carry.hp,
			ammo: carry.ammo,
			debugger: carry.debugger,
			rollback: 0,
			weapon: carry.debugger && carry.ammo > 0 ? 'debugger' : 'print',
			cool: 0,
			/** Showing the firing frame. */
			flash: 0,
			/** Distance walked, for the weapon's sway. */
			walked: 0,
			red: false,
			blue: false
		},
		enemies,
		pickups: things
			.filter((t) => t.type === 'pickup')
			.map((t) => ({ kind: t.kind, x: t.x, y: t.y, taken: false })),
		decor: things.filter((t) => t.type === 'decor').map((t) => ({ kind: t.kind, x: t.x, y: t.y })),
		/** @type {{kind: keyof typeof SHOTS, x: number, y: number, vx: number, vy: number, z: number, mine: boolean, damage: number, life: number}[]} */
		shots: [],
		/** Steps from the player to every cell, for the enemies to follow. */
		flow: new Int16Array(level.w * level.h).fill(-1),
		flowCell: -1,
		flowAge: 0,
		/** @type {GameEvent[]} */
		events: [],
		/** @type {'play' | 'dead' | 'done' | 'won'} */
		phase: 'play',
		time: 0,
		kills: 0,
		toKill: enemies.length,
		secrets: 0,
		toFind: level.doors.filter((d) => d.kind === 'secret').length,
		/** The boss whose health is on screen, if any. @type {Enemy | null} */
		boss: null,
		/** The last room's sirens. */
		alarm: false,
		/** Counts down to the Rollback appearing, or to the ending. */
		rollbackIn: 0,
		endIn: 0,
		lockedSaid: 0,
		/** The preview on Home: nothing hunts, nothing hurts. */
		calm: false,
		tourAt: 0
	};
}

/** @typedef {ReturnType<typeof createWorld>} World */

/** What to carry into the next level. @param {World} s @returns {Carry} */
export const carryFrom = (s) => ({
	hp: Math.max(70, s.player.hp),
	ammo: s.player.ammo,
	debugger: s.player.debugger
});

// ---- Walls and doors ----

/** Is this point inside a wall or a door that is not open? @param {World} s @param {number} x @param {number} y */
function solid(s, x, y) {
	const { level } = s;
	const cx = Math.floor(x);
	const cy = Math.floor(y);
	if (cx < 0 || cy < 0 || cx >= level.w || cy >= level.h) return true;
	const cell = cy * level.w + cx;
	const c = level.grid[cell];
	if (c === 0) return false;
	if (c === DOOR) return level.doors[level.doorAt[cell]].open < 0.85;
	return true;
}

/** Would a body of this width overlap a wall here? @param {World} s @param {number} x @param {number} y @param {number} r */
function blocked(s, x, y, r) {
	return (
		solid(s, x - r, y - r) ||
		solid(s, x + r, y - r) ||
		solid(s, x - r, y + r) ||
		solid(s, x + r, y + r)
	);
}

/** Furniture you have to walk around. @param {World} s @param {number} x @param {number} y @param {number} r */
function intoFurniture(s, x, y, r) {
	for (const d of s.decor)
		if (
			DECOR[/** @type {keyof typeof DECOR} */ (d.kind)].solid &&
			Math.hypot(d.x - x, d.y - y) < r + 0.28
		)
			return true;
	return false;
}

/**
 * Slide a body by dx, dy, stopping at walls one axis at a time.
 * @param {World} s @param {{x: number, y: number}} body @param {number} dx @param {number} dy @param {number} r @param {boolean} furniture
 */
function slide(s, body, dx, dy, r, furniture) {
	const free = (/** @type {number} */ x, /** @type {number} */ y) =>
		!blocked(s, x, y, r) && !(furniture && intoFurniture(s, x, y, r));
	if (free(body.x + dx, body.y)) body.x += dx;
	if (free(body.x, body.y + dy)) body.y += dy;
}

/** @param {World} s @param {import('./level.js').Door} door */
function openDoor(s, door) {
	if (door.open >= 1 || door.moving === 1) return;
	door.moving = 1;
	s.events.push({ type: 'door' });
}

/** @param {World} s @param {number} dt */
function updateDoors(s, dt) {
	const p = s.player;
	for (const door of s.level.doors) {
		const near = Math.hypot(door.x - p.x, door.y - p.y);
		if (door.kind === 'door' || door.kind === 'red' || door.kind === 'blue') {
			const locked = (door.kind === 'red' && !p.red) || (door.kind === 'blue' && !p.blue);
			if (near < 1.15 && !s.calm) {
				if (!locked) openDoor(s, door);
				else if (near < 1 && s.time > s.lockedSaid) {
					s.lockedSaid = s.time + 3;
					s.events.push({
						type: 'locked',
						text: door.kind === 'red' ? lines.needRed : lines.needBlue
					});
				}
			}
			if (near < 1.15 && s.calm) openDoor(s, door);
			// An enemy that is after you does not wait politely at a plain door.
			if (door.kind === 'door' && door.open < 1)
				for (const e of s.enemies)
					if (e.awake && !e.dead && Math.hypot(door.x - e.x, door.y - e.y) < 1) openDoor(s, door);
		}
		if (door.moving === 1) {
			door.open = Math.min(1, door.open + dt * 2.2);
			if (door.open >= 1) (door.moving = 0), (door.hold = 3.5);
		} else if (door.moving === -1) {
			door.open = Math.max(0, door.open - dt * 2.2);
			if (door.open <= 0) door.moving = 0;
		} else if (door.open >= 1 && door.kind !== 'secret' && door.kind !== 'gate') {
			door.hold -= dt;
			const inWay =
				near < 1.2 ||
				s.enemies.some((e) => !e.dead && Math.hypot(door.x - e.x, door.y - e.y) < 1.1);
			if (door.hold <= 0 && !inWay) door.moving = -1;
		}
	}
}

/** The player pressed "use": secret doors answer to nothing else. @param {World} s */
function use(s) {
	const p = s.player;
	for (const reach of [0.6, 1.1]) {
		const x = Math.floor(p.x + Math.cos(p.dir) * reach);
		const y = Math.floor(p.y + Math.sin(p.dir) * reach);
		const door = s.level.doors[s.level.doorAt[y * s.level.w + x]];
		if (!door) continue;
		if (door.kind === 'secret' && door.open === 0 && door.moving === 0) {
			openDoor(s, door);
			s.secrets++;
			s.events.push({ type: 'secret', text: lines.secret });
		}
		return;
	}
}

/** Steps from the player's cell to every cell an enemy could walk to. @param {World} s */
function updateFlow(s) {
	const { level, flow } = s;
	const from = Math.floor(s.player.y) * level.w + Math.floor(s.player.x);
	flow.fill(-1);
	flow[from] = 0;
	const queue = [from];
	for (let i = 0; i < queue.length; i++) {
		const c = queue[i];
		for (const n of [c - 1, c + 1, c - level.w, c + level.w]) {
			if (flow[n] >= 0) continue;
			const g = level.grid[n];
			if (g !== 0) {
				const door = level.doors[level.doorAt[n]];
				if (g !== DOOR || !(door.kind === 'door' || door.open > 0.85)) continue;
			}
			flow[n] = flow[c] + 1;
			queue.push(n);
		}
	}
	s.flowCell = from;
	s.flowAge = 0;
}

// ---- The player ----

/** @param {World} s @param {Input} input @param {number} dt */
function updatePlayer(s, input, dt) {
	const p = s.player;
	p.dir += input.turn + input.spin * 2.7 * dt;
	let fwd = input.move;
	let side = input.strafe;
	const len = Math.hypot(fwd, side);
	if (len > 1) (fwd /= len), (side /= len);
	const cos = Math.cos(p.dir);
	const sin = Math.sin(p.dir);
	const speed = 3.3 * dt;
	const dx = (cos * fwd - sin * side) * speed;
	const dy = (sin * fwd + cos * side) * speed;
	const before = { x: p.x, y: p.y };
	slide(s, p, dx, dy, PLAYER_R, true);
	p.walked += Math.hypot(p.x - before.x, p.y - before.y);

	p.cool = Math.max(0, p.cool - dt);
	p.flash = Math.max(0, p.flash - dt);
	if (input.weapon === 'print' || (input.weapon === 'debugger' && p.debugger && p.ammo > 0))
		if (p.rollback === 0) p.weapon = input.weapon;
	// The Rollback is one shot. Once it is away, the old weapon comes back.
	if (p.weapon === 'rollback' && p.rollback === 0 && p.cool === 0)
		p.weapon = p.debugger && p.ammo > 0 ? 'debugger' : 'print';
	if (input.use) use(s);
	if (input.fire && p.cool === 0) fire(s);

	for (const item of s.pickups)
		if (!item.taken && Math.hypot(item.x - p.x, item.y - p.y) < 0.55) take(s, item);
	if (s.level.exit[Math.floor(p.y) * s.level.w + Math.floor(p.x)]) {
		s.phase = 'done';
		s.events.push({ type: 'done' });
	}
}

/** @param {World} s @param {World['pickups'][number]} item */
function take(s, item) {
	const p = s.player;
	const kind = /** @type {keyof typeof PICKUPS} */ (item.kind);
	if (kind === 'coffee' || kind === 'pizza') {
		if (p.hp >= 100) return;
		p.hp = Math.min(100, p.hp + (kind === 'coffee' ? 15 : 40));
	} else if (kind === 'ammo') p.ammo += 8;
	else if (kind === 'keyRed') p.red = true;
	else if (kind === 'keyBlue') p.blue = true;
	else if (kind === 'debugger') {
		p.ammo += p.debugger ? 8 : 12;
		p.debugger = true;
		if (p.rollback === 0) p.weapon = 'debugger';
	} else if (kind === 'rollback') {
		p.rollback = 1;
		p.weapon = 'rollback';
		p.cool = 0.4;
	}
	item.taken = true;
	s.events.push({ type: 'pickup', kind, text: PICKUPS[kind].text });
}

/** @param {World} s */
function fire(s) {
	const p = s.player;
	const weapon = WEAPONS[p.weapon];
	if (p.weapon === 'rollback') {
		if (p.rollback === 0) return;
		p.rollback = 0;
		const speed = SHOTS.rollback.speed;
		s.shots.push({
			kind: 'rollback',
			x: p.x + Math.cos(p.dir) * 0.4,
			y: p.y + Math.sin(p.dir) * 0.4,
			vx: Math.cos(p.dir) * speed,
			vy: Math.sin(p.dir) * speed,
			z: 0.3,
			mine: true,
			damage: 0,
			life: 4
		});
		p.cool = weapon.rate;
		p.flash = 0.18;
		s.events.push({ type: 'rollback' });
		return;
	}
	if (weapon.ammo) {
		if (p.ammo <= 0) return void (p.weapon = 'print');
		p.ammo--;
	}
	p.cool = weapon.rate;
	p.flash = 0.09;
	s.events.push({ type: 'shoot', kind: p.weapon });
	wake(s, 9);

	for (let n = 0; n < weapon.pellets; n++) {
		const angle = p.dir + (weapon.pellets > 1 ? (Math.random() * 2 - 1) * weapon.spread : 0);
		const rx = Math.cos(angle);
		const ry = Math.sin(angle);
		const wall = cast(s.level, p.x, p.y, rx, ry).dist;
		/** @type {Enemy | null} */
		let target = null;
		let nearest = wall;
		for (const e of s.enemies) {
			if (e.dead || e.down > 0) continue;
			const ex = e.x - p.x;
			const ey = e.y - p.y;
			const ahead = ex * rx + ey * ry;
			const aside = Math.abs(ex * ry - ey * rx);
			if (ahead > 0.1 && ahead < nearest && aside < ENEMIES[e.kind].r * size(e) + 0.06)
				(nearest = ahead), (target = e);
		}
		if (target) damage(s, target, weapon.damage, false);
	}
	if (weapon.ammo && p.ammo === 0) p.weapon = 'print';
}

/** A shot is loud: everything within a few rooms comes looking. @param {World} s @param {number} steps */
function wake(s, steps) {
	for (const e of s.enemies) {
		if (e.awake || e.dead) continue;
		const away = s.flow[Math.floor(e.y) * s.level.w + Math.floor(e.x)];
		if (away >= 0 && away <= steps) rouse(s, e);
	}
}

/** @param {World} s @param {Enemy} e */
function rouse(s, e) {
	e.awake = true;
	if (ENEMIES[e.kind].boss) {
		s.boss = e;
		s.events.push({ type: 'boss', kind: e.kind });
		if (e.kind === 'prod') s.alarm = true;
	}
}

// ---- Enemies ----

/** How much bigger than normal an enemy is. Only the AWS bill grows. */
export const size = (/** @type {Enemy} */ e) => 1 + e.grow * 0.8;

/** The name that floats over an enemy, as it stands now. @param {Enemy} e */
export function tagOf(e) {
	if (e.kind === 'bill') return `THE AWS BILL $${5 + Math.round(e.grow * 45)}K`;
	if (e.kind === 'grant' && e.phase === 2) return 'THE RESUBMISSION';
	return ENEMIES[e.kind].tag;
}

/** @param {World} s @param {Enemy} e @param {number} amount @param {boolean} rollback */
function damage(s, e, amount, rollback) {
	if (e.dead || e.down > 0) return;
	if (!e.awake) rouse(s, e);
	e.pain = 0.1;
	s.events.push({ type: 'hit' });

	if (e.kind === 'prod') {
		if (rollback) return kill(s, e);
		const floor = e.max * PROD_FLOOR;
		e.hp = Math.max(floor, e.hp - amount);
		if (e.hp === floor && e.phase === 1) {
			// Ordinary weapons cannot finish it. Somebody has to roll back.
			e.phase = 2;
			s.rollbackIn = 2.6;
			s.events.push({ type: 'line', text: lines.stalled });
		}
		return;
	}

	e.hp -= amount;
	if (e.hp > 0) return;
	if (e.kind === 'grant' && e.phase === 1) {
		e.hp = 1;
		e.down = 3;
		s.events.push({ type: 'line', text: lines.reviewers });
		return;
	}
	kill(s, e);
}

/** @param {World} s @param {Enemy} e */
function kill(s, e) {
	e.dead = true;
	e.hp = 0;
	if (!e.spawned) s.kills++;
	s.events.push({ type: 'kill', kind: e.kind });
	if (s.boss === e) s.boss = null;
	if (e.kind === 'grant' || e.kind === 'gcp')
		for (const door of s.level.doors) if (door.kind === 'gate') openDoor(s, door);
	if (e.kind === 'prod') {
		s.alarm = false;
		s.endIn = 4;
		s.shots.length = 0;
		for (const other of s.enemies) if (!other.dead) (other.dead = true), (other.hp = 0);
	}
}

/** @param {World} s @param {Enemy} e @param {keyof typeof SHOTS} kind @param {number} angle */
function shoot(s, e, kind, angle) {
	const shot = SHOTS[kind];
	s.shots.push({
		kind,
		x: e.x + Math.cos(angle) * 0.3,
		y: e.y + Math.sin(angle) * 0.3,
		vx: Math.cos(angle) * shot.speed,
		vy: Math.sin(angle) * shot.speed,
		z: 0.32,
		mine: false,
		damage: shot.damage,
		life: 5
	});
	e.strike = 0.3;
	s.events.push({ type: 'throw', kind });
}

/** Bugs that a boss drops. They do not count toward the tally. @param {World} s @param {Enemy} e @param {number} count @param {number} most */
function spawnBugs(s, e, count, most) {
	const alive = s.enemies.filter((o) => o.spawned && !o.dead).length;
	for (let n = 0; n < count && alive + n < most; n++) {
		const angle = Math.random() * Math.PI * 2;
		const x = e.x + Math.cos(angle) * 0.8;
		const y = e.y + Math.sin(angle) * 0.8;
		if (blocked(s, x, y, 0.25)) continue;
		const bug = makeEnemy('bug', x, y, true);
		bug.awake = true;
		s.enemies.push(bug);
	}
}

/**
 * Walk toward the player: straight at them when close and in view, otherwise
 * cell by cell along the shortest way round.
 * @param {World} s @param {Enemy} e @param {number} far @param {number} speed @param {number} dt
 */
function chase(s, e, far, speed, dt) {
	const p = s.player;
	const w = s.level.w;
	let tx = p.x;
	let ty = p.y;
	if (!(e.canSee && far < 3)) {
		const c = Math.floor(e.y) * w + Math.floor(e.x);
		const away = s.flow[c];
		if (away < 0) return;
		if (away > 1)
			for (const n of [c - 1, c + 1, c - w, c + w])
				if (s.flow[n] >= 0 && s.flow[n] < away) {
					tx = (n % w) + 0.5;
					ty = Math.floor(n / w) + 0.5;
					break;
				}
	}
	const dx = tx - e.x;
	const dy = ty - e.y;
	const len = Math.hypot(dx, dy) || 1;
	slide(s, e, (dx / len) * speed * dt, (dy / len) * speed * dt, 0.2, false);
}

/** @param {World} s @param {Enemy} e @param {number} dt */
function updateEnemy(s, e, dt) {
	const def = ENEMIES[e.kind];
	const p = s.player;
	e.anim += dt;
	e.pain = Math.max(0, e.pain - dt);
	e.strike = Math.max(0, e.strike - dt);
	if (e.dead) return void (e.gone += dt);
	if (s.calm) return;

	const dx = p.x - e.x;
	const dy = p.y - e.y;
	const far = Math.hypot(dx, dy);
	e.look -= dt;
	if (e.look <= 0) {
		e.look = 0.25;
		e.canSee = far < 14 && sees(s.level, e.x, e.y, p.x, p.y);
	}
	if (!e.awake) {
		if (e.canSee && far < 11) rouse(s, e);
		else return;
	}
	const aim = Math.atan2(dy, dx);
	e.cool -= dt;

	if (e.kind === 'grant') return grant(s, e, far, aim, dt);
	if (e.kind === 'gcp') return gcp(s, e, far, aim, dt);
	if (e.kind === 'prod') return prod(s, e, far, aim, dt);

	if (e.kind === 'bill') {
		// Left alone, it grows.
		const grown = Math.min(1, e.grow + dt / 14);
		e.hp += (grown - e.grow) * def.hp;
		e.max = def.hp * (1 + grown);
		e.grow = grown;
	}

	if (e.kind === 'audit') {
		if (e.canSee && far < 9) {
			if (far > 5) chase(s, e, far, def.speed, dt);
			if (e.cool <= 0) {
				shoot(s, e, 'finding', aim);
				e.cool = 1.8;
			}
		} else chase(s, e, far, def.speed, dt);
		return;
	}

	// Everything else bites.
	const reach = 0.6 + def.r * size(e);
	if (e.wind > 0) {
		e.wind -= dt;
		if (e.wind <= 0 && far < reach + 0.35) hurt(s, (def.melee ?? 5) * (1 + e.grow));
		return;
	}
	if (far < reach && e.canSee) {
		if (e.cool <= 0) {
			e.wind = 0.22;
			e.strike = 0.35;
			e.cool = 0.9;
		}
		return;
	}
	chase(s, e, far, def.speed, dt);
	if (e.kind === 'deck') {
		// It does not fly straight.
		const sway = Math.sin(e.anim * 5) * 1.4 * dt;
		slide(s, e, Math.cos(aim + Math.PI / 2) * sway, Math.sin(aim + Math.PI / 2) * sway, 0.2, false);
	}
}

/** The Grant: pages by the handful. Beat it once and it comes back. */
function grant(
	/** @type {World} */ s,
	/** @type {Enemy} */ e,
	/** @type {number} */ far,
	/** @type {number} */ aim,
	/** @type {number} */ dt
) {
	if (e.down > 0) {
		e.down -= dt;
		if (e.down <= 0) {
			e.phase = 2;
			e.max = 380;
			e.hp = e.max;
			e.cool = 1.2;
			s.events.push({ type: 'line', text: lines.resubmission });
			s.events.push({ type: 'boss', kind: 'grant' });
		}
		return;
	}
	const again = e.phase === 2;
	if (far > 3.5 || !e.canSee) chase(s, e, far, ENEMIES.grant.speed * (again ? 1.5 : 1), dt);
	if (e.canSee && e.cool <= 0) {
		const pages = again ? 5 : 3;
		for (let n = 0; n < pages; n++) shoot(s, e, 'page', aim + (n - (pages - 1) / 2) * 0.2);
		e.cool = again ? 1.5 : 2.1;
	}
	if (again) {
		e.cool2 -= dt;
		if (e.cool2 <= 0) (e.cool2 = 9), spawnBugs(s, e, 2, 4);
	}
}

/** The cloud: it circles, it rains, it drops bugs. */
function gcp(
	/** @type {World} */ s,
	/** @type {Enemy} */ e,
	/** @type {number} */ far,
	/** @type {number} */ aim,
	/** @type {number} */ dt
) {
	const p = s.player;
	e.orbit += dt * 0.55;
	const tx = p.x + Math.cos(e.orbit) * 3.6;
	const ty = p.y + Math.sin(e.orbit) * 3.6;
	const len = Math.hypot(tx - e.x, ty - e.y) || 1;
	const speed = ENEMIES.gcp.speed * dt;
	slide(s, e, ((tx - e.x) / len) * speed, ((ty - e.y) / len) * speed, 0.3, false);
	if (e.canSee && e.cool <= 0) {
		shoot(s, e, 'bolt', aim - 0.07);
		shoot(s, e, 'bolt', aim + 0.07);
		e.cool = far < 3 ? 2.4 : 3;
	}
	e.cool2 -= dt;
	if (e.cool2 <= 0) (e.cool2 = 8), spawnBugs(s, e, 1, 3);
}

/** Prod Is Down: errors in every direction, and it will not die on its own. */
function prod(
	/** @type {World} */ s,
	/** @type {Enemy} */ e,
	/** @type {number} */ far,
	/** @type {number} */ aim,
	/** @type {number} */ dt
) {
	// Worn down but not rolled back, it starts to come back up.
	if (e.phase === 2) e.hp = Math.min(e.max * 0.2, e.hp + dt * 10);
	if (far > 3) chase(s, e, far, ENEMIES.prod.speed, dt);
	if (e.canSee && e.cool <= 0) {
		shoot(s, e, 'error', aim);
		e.cool = e.phase === 2 ? 1.9 : 1.5;
	}
	e.cool2 -= dt;
	if (e.cool2 <= 0) {
		e.cool2 = 5.5;
		if (e.phase === 1)
			for (let n = 0; n < 10; n++) shoot(s, e, 'error', e.orbit + (n * Math.PI) / 5);
		spawnBugs(s, e, 1, 3);
		e.orbit += 0.26;
	}
}

/** @param {World} s @param {number} amount */
function hurt(s, amount) {
	const p = s.player;
	if (s.phase !== 'play' || s.endIn > 0) return;
	p.hp = Math.max(0, Math.round(p.hp - amount));
	s.events.push({ type: 'hurt' });
	if (p.hp === 0) {
		s.phase = 'dead';
		s.events.push({ type: 'dead' });
	}
}

/** @param {World} s @param {number} dt */
function updateShots(s, dt) {
	const p = s.player;
	for (const shot of s.shots) {
		shot.life -= dt;
		shot.x += shot.vx * dt;
		shot.y += shot.vy * dt;
		if (solid(s, shot.x, shot.y)) shot.life = 0;
		if (shot.life <= 0) continue;
		if (!shot.mine) {
			if (Math.hypot(shot.x - p.x, shot.y - p.y) < 0.32) {
				shot.life = 0;
				hurt(s, shot.damage);
			}
			continue;
		}
		// The only thing the player throws is the Rollback. It goes straight
		// through small fry and stops at the thing it is for.
		for (const e of s.enemies) {
			if (e.dead || Math.hypot(shot.x - e.x, shot.y - e.y) > ENEMIES[e.kind].r + 0.3) continue;
			if (e.kind !== 'prod') {
				damage(s, e, 200, false);
				continue;
			}
			shot.life = 0;
			damage(s, e, 0, true);
			break;
		}
	}
	const before = s.shots.length;
	const missed = s.shots.some((shot) => shot.mine && shot.life <= 0);
	s.shots = s.shots.filter((shot) => shot.life > 0);
	// A Rollback that missed is not the end of it: another one turns up.
	const prodAlive = s.enemies.some((e) => e.kind === 'prod' && !e.dead);
	if (before && missed && prodAlive && s.rollbackIn <= 0) s.rollbackIn = 2;
}

/** Keep enemies from standing inside one another. @param {World} s */
function spread(s) {
	const live = s.enemies.filter((e) => e.awake && !e.dead);
	for (let i = 0; i < live.length; i++)
		for (let j = i + 1; j < live.length; j++) {
			const a = live[i];
			const b = live[j];
			const dx = b.x - a.x;
			const dy = b.y - a.y;
			const far = Math.hypot(dx, dy) || 0.01;
			const want = ENEMIES[a.kind].r + ENEMIES[b.kind].r;
			if (far >= want) continue;
			const push = (want - far) / 2;
			slide(s, a, (-dx / far) * push, (-dy / far) * push, 0.2, false);
			slide(s, b, (dx / far) * push, (dy / far) * push, 0.2, false);
		}
}

/**
 * Move the world forward.
 * @param {World} s @param {Input} input @param {number} dt - seconds, a small slice
 */
export function step(s, input, dt) {
	if (s.phase !== 'play') return;
	s.time += dt;
	updatePlayer(s, input, dt);
	if (s.phase !== 'play') return;

	const cell = Math.floor(s.player.y) * s.level.w + Math.floor(s.player.x);
	s.flowAge += dt;
	if (cell !== s.flowCell || s.flowAge > 0.5) updateFlow(s);

	updateDoors(s, dt);
	for (const e of s.enemies) updateEnemy(s, e, dt);
	spread(s);
	updateShots(s, dt);

	if (s.rollbackIn > 0) {
		s.rollbackIn -= dt;
		const waiting = s.pickups.some((item) => item.kind === 'rollback' && !item.taken);
		if (s.rollbackIn <= 0 && s.player.rollback === 0 && !waiting) {
			s.pickups.push({ kind: 'rollback', ...s.level.rollbackSpot, taken: false });
			s.events.push({ type: 'line', text: lines.rollbackReady });
		}
	}
	if (s.endIn > 0) {
		s.endIn -= dt;
		if (s.endIn <= 0) {
			s.phase = 'won';
			s.events.push({ type: 'won' });
		}
	}
}

/**
 * The preview on Home: a slow walk round the level's `tour`, nothing hostile.
 * @param {World} s @param {number} dt
 */
export function tour(s, dt) {
	const path = s.level.def.tour;
	if (!path) return;
	s.calm = true;
	s.time += dt;
	const p = s.player;
	const [tx, ty] = path[s.tourAt % path.length];
	const dx = tx - p.x;
	const dy = ty - p.y;
	const far = Math.hypot(dx, dy);
	if (far < 0.15) s.tourAt++;
	let turn = Math.atan2(dy, dx) - p.dir;
	turn = Math.atan2(Math.sin(turn), Math.cos(turn));
	p.dir += Math.sign(turn) * Math.min(Math.abs(turn), 1.6 * dt);
	if (Math.abs(turn) < 0.5) {
		const walk = Math.min(far, 1.3 * dt);
		slide(s, p, Math.cos(p.dir) * walk, Math.sin(p.dir) * walk, PLAYER_R, false);
		p.walked += walk;
	}
	updateDoors(s, dt);
	for (const e of s.enemies) updateEnemy(s, e, dt);
}

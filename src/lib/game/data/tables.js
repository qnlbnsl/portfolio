/**
 * The numbers behind the enemies, weapons and pickups. Balance lives here.
 *
 * @typedef {object} EnemyKind
 * @property {string} tag - The name that floats over it. Empty for small fry.
 * @property {number} hp
 * @property {number} speed - Cells a second.
 * @property {number} r - How wide it is, for bullets and walls.
 * @property {number} h - How tall it is drawn, where a wall is 1.
 * @property {number} [z] - How far off the floor it floats.
 * @property {number} [melee] - Damage of a bite.
 * @property {boolean} [boss]
 */

/** @type {Record<string, EnemyKind>} */
export const ENEMIES = {
	bug: { tag: '', hp: 20, speed: 1.5, r: 0.22, h: 0.4, melee: 5 },
	deck: { tag: 'THE PITCH DECK', hp: 26, speed: 2.6, r: 0.25, h: 0.42, z: 0.3, melee: 5 },
	bill: { tag: 'THE AWS BILL', hp: 45, speed: 1.1, r: 0.26, h: 0.62, melee: 8 },
	audit: { tag: 'THE AUDIT', hp: 60, speed: 1.2, r: 0.28, h: 0.72 },
	grant: { tag: 'THE GRANT: PHASE I', hp: 320, speed: 0.9, r: 0.45, h: 1, boss: true },
	gcp: { tag: "LET'S MOVE INFRA TO GCP", hp: 420, speed: 1.9, r: 0.5, h: 0.7, z: 0.22, boss: true },
	prod: { tag: 'PROD IS DOWN', hp: 640, speed: 0.55, r: 0.5, h: 1, boss: true }
};

/** How far the last boss can be worn down by ordinary weapons, and no further. */
export const PROD_FLOOR = 0.05;

/**
 * @typedef {object} Weapon
 * @property {string} name
 * @property {number} damage - For each pellet.
 * @property {number} pellets
 * @property {number} spread - Radians, either side of where you aim.
 * @property {number} rate - Seconds between shots.
 * @property {boolean} [ammo] - Uses breakpoints.
 */

/** @type {Record<string, Weapon>} */
export const WEAPONS = {
	print: { name: 'Print Statement', damage: 12, pellets: 1, spread: 0, rate: 0.28 },
	debugger: { name: 'Debugger', damage: 9, pellets: 6, spread: 0.11, rate: 0.75, ammo: true },
	rollback: { name: 'Rollback', damage: 0, pellets: 0, spread: 0, rate: 1 }
};

/** What a thrown thing does. `h` is its drawn size. */
export const SHOTS = {
	finding: { speed: 5, damage: 7, h: 0.16 },
	page: { speed: 5.5, damage: 6, h: 0.2 },
	bolt: { speed: 7, damage: 7, h: 0.3 },
	error: { speed: 5, damage: 6, h: 0.22 },
	rollback: { speed: 9, damage: 0, h: 0.4 }
};

/** Pickups: how tall each is drawn, and what the player is told. */
export const PICKUPS = {
	coffee: { h: 0.26, text: 'Coffee. +15 health.' },
	pizza: { h: 0.22, text: 'Pizza. +40 health.' },
	ammo: { h: 0.2, text: 'Breakpoints. +8.' },
	keyRed: { h: 0.18, text: 'The red key card.' },
	keyBlue: { h: 0.18, text: 'The blue key card.' },
	debugger: { h: 0.2, text: 'The Debugger. Press 2.' },
	rollback: { h: 0.4, text: 'The Rollback. One shot.' }
};

/** Furniture: drawn height, and whether you walk around it. */
export const DECOR = {
	couch: { h: 0.42, solid: true },
	desk: { h: 0.6, solid: true },
	plant: { h: 0.6, solid: true },
	lamp: { h: 0.85, solid: true },
	sodas: { h: 0.14, solid: false },
	boxes: { h: 0.52, solid: true }
};

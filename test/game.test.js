import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSprites } from '../src/lib/game/art/sprites.js';
import { buildTextures } from '../src/lib/game/art/textures.js';
import { LEVELS } from '../src/lib/game/data/levels.js';
import { lines } from '../src/lib/game/data/lines.js';
import { ENEMIES, PROD_FLOOR } from '../src/lib/game/data/tables.js';
import { checkLevel } from '../src/lib/game/level.js';
import { createView, render } from '../src/lib/game/render.js';
import { createWorld, freshCarry, noInput, step, tagOf } from '../src/lib/game/world.js';

// The game at /play. These run the real maps and the real rules, with no
// browser: a map that cannot be finished, or a boss that cannot be beaten,
// fails here.

const TICK = 1 / 60;
const armed = () => ({ hp: 100, ammo: 9999, debugger: true });

/**
 * Run the world for a while. `each` runs before every tick and may return
 * true to stop early.
 * @param {import('../src/lib/game/world.js').World} s
 * @param {number} seconds
 * @param {Partial<import('../src/lib/game/world.js').Input>} input
 * @param {() => boolean | void} [each]
 */
function run(s, seconds, input, each) {
	for (let t = 0; t < seconds; t += TICK) {
		if (each?.()) return true;
		step(s, { ...noInput(), ...input }, TICK);
		s.events.length = 0;
	}
	return false;
}

/** Stand the player in front of an enemy, looking at it, and keep them alive. */
function face(
	/** @type {import('../src/lib/game/world.js').World} */ s,
	/** @type {{x: number, y: number}} */ e
) {
	const p = s.player;
	p.hp = 100;
	p.dir = Math.atan2(e.y - p.y, e.x - p.x);
}

test('every map is sealed and can be played from the start to the end', () => {
	assert.equal(LEVELS.length, 3);
	for (const level of LEVELS) assert.deepEqual(checkLevel(level), [], level.name);
});

test('a map with a key behind its own door is reported', () => {
	const broken = { ...LEVELS[0], map: ['#######', '#P.R.r#', '#####X#', '#######'] };
	assert.match(checkLevel(broken).join('\n'), /cannot be reached/);
});

test('walls stop the player, and a plain door opens when walked up to', () => {
	const s = createWorld(0, freshCarry());
	s.calm = true;
	s.player.dir = Math.PI;
	run(s, 2, { move: 1 });
	assert.ok(s.player.x > 1.2 && s.player.x < 1.4, `stopped at the wall, x=${s.player.x}`);

	const door = s.level.doors.find((d) => d.kind === 'door');
	assert.ok(door);
	Object.assign(s.player, { x: door.x - 1, y: door.y, dir: 0 });
	run(s, 3, { move: 1 });
	assert.ok(s.player.x > door.x + 0.5, 'walked through the doorway');
});

test('a locked door stays shut until its key card is picked up', () => {
	const s = createWorld(0, freshCarry());
	s.enemies.length = 0;
	const door = s.level.doors.find((d) => d.kind === 'red');
	assert.ok(door);
	Object.assign(s.player, { x: door.x, y: door.y - 1.2, dir: Math.PI / 2 });
	run(s, 2, { move: 1 });
	assert.equal(door.open, 0);
	assert.ok(s.player.y < door.y, 'still on the near side');

	const card = s.pickups.find((item) => item.kind === 'keyRed');
	assert.ok(card);
	Object.assign(s.player, { x: card.x, y: card.y });
	run(s, 0.1, {});
	assert.equal(s.player.red, true);
	Object.assign(s.player, { x: door.x, y: door.y - 1.2, dir: Math.PI / 2 });
	run(s, 3, { move: 1 });
	assert.ok(s.player.y > door.y + 0.5, 'through the red door');
});

test('a secret door opens only when used, and is counted', () => {
	const s = createWorld(0, freshCarry());
	s.enemies.length = 0;
	const door = s.level.doors.find((d) => d.kind === 'secret');
	assert.ok(door);
	Object.assign(s.player, { x: door.x, y: door.y - 0.9, dir: Math.PI / 2 });
	run(s, 1, { move: 1 });
	assert.equal(door.open, 0);
	run(s, 1.5, { use: true });
	assert.equal(door.open, 1);
	assert.equal(s.secrets, 1);
});

test('the Debugger uses breakpoints, and falls back to the Print Statement when they run out', () => {
	const s = createWorld(0, { hp: 100, ammo: 2, debugger: true });
	s.enemies.length = 0;
	assert.equal(s.player.weapon, 'debugger');
	run(s, 3, { fire: true });
	assert.equal(s.player.ammo, 0);
	assert.equal(s.player.weapon, 'print');
});

test('shooting a bug kills it; walking onto the way out ends the level', () => {
	const s = createWorld(0, armed());
	const bug = s.enemies.find((e) => e.kind === 'bug');
	assert.ok(bug);
	Object.assign(s.player, { x: bug.x - 1.5, y: bug.y });
	run(s, 5, { fire: true }, () => (face(s, bug), bug.dead));
	assert.equal(bug.dead, true);
	assert.equal(s.kills, 1);

	const out = s.level.exit.indexOf(1);
	Object.assign(s.player, { x: (out % s.level.w) + 0.5, y: Math.floor(out / s.level.w) + 0.5 });
	run(s, 0.1, {});
	assert.equal(s.phase, 'done');
});

test('enemies hurt, and at zero health the level is lost', () => {
	const s = createWorld(0, freshCarry());
	const bug = s.enemies.find((e) => e.kind === 'bug');
	assert.ok(bug);
	Object.assign(s.player, { x: bug.x - 1, y: bug.y, hp: 5 });
	run(s, 10, {}, () => s.phase !== 'play');
	assert.equal(s.phase, 'dead');
	assert.equal(s.player.hp, 0);
});

test('the AWS bill grows while it is left alive', () => {
	const s = createWorld(2, freshCarry());
	const bill = s.enemies.find((e) => e.kind === 'bill');
	assert.ok(bill);
	bill.awake = true;
	const before = tagOf(bill);
	run(s, 6, {}, () => void (s.player.hp = 100));
	assert.ok(bill.grow > 0.3);
	assert.notEqual(tagOf(bill), before);
	assert.match(tagOf(bill), /^THE AWS BILL \$\d+K$/);
});

test('The Grant comes back as the Resubmission, and its gate opens only when that is beaten', () => {
	const s = createWorld(1, armed());
	const grant = s.enemies.find((e) => e.kind === 'grant');
	const gate = s.level.doors.find((d) => d.kind === 'gate');
	assert.ok(grant && gate);
	Object.assign(s.player, { x: grant.x - 2.5, y: grant.y });

	run(s, 120, { fire: true }, () => (face(s, grant), grant.phase === 2));
	assert.equal(grant.phase, 2, 'it came back');
	assert.equal(grant.dead, false);
	assert.equal(tagOf(grant), 'THE RESUBMISSION');
	assert.equal(gate.open, 0, 'the gate is still shut');

	run(s, 120, { fire: true }, () => (face(s, grant), grant.dead));
	assert.equal(grant.dead, true);
	run(s, 1, {});
	assert.equal(gate.open, 1);
});

test('the cloud move opens the way to the other cloud when it is beaten', () => {
	const s = createWorld(2, armed());
	const cloud = s.enemies.find((e) => e.kind === 'gcp');
	const gate = s.level.doors.find((d) => d.kind === 'gate');
	assert.ok(cloud && gate);
	Object.assign(s.player, { x: cloud.x - 2, y: cloud.y });
	run(s, 180, { fire: true }, () => (face(s, cloud), cloud.dead));
	assert.equal(cloud.dead, true);
	run(s, 1, {});
	assert.equal(gate.open, 1);
});

test('Prod Is Down cannot be finished without the Rollback, and one Rollback ends it', () => {
	const s = createWorld(2, armed());
	const prod = s.enemies.find((e) => e.kind === 'prod');
	assert.ok(prod);
	const floor = ENEMIES.prod.hp * PROD_FLOOR;
	Object.assign(s.player, { x: prod.x - 2.5, y: prod.y });

	// Ordinary weapons wear it down to the last notch and no further.
	run(s, 180, { fire: true }, () => (face(s, prod), prod.phase === 2));
	assert.equal(prod.phase, 2);
	let lowest = Infinity;
	const appeared = run(s, 30, { fire: true }, () => {
		face(s, prod);
		lowest = Math.min(lowest, prod.hp);
		return s.pickups.some((item) => item.kind === 'rollback');
	});
	assert.ok(lowest >= floor, `never below the last notch (${lowest})`);
	assert.equal(prod.dead, false);
	assert.ok(appeared, 'the Rollback appeared');
	assert.equal(s.phase, 'play');

	// Pick it up and fire it.
	const rollback = s.pickups.find((item) => item.kind === 'rollback');
	assert.ok(rollback);
	assert.deepEqual({ x: rollback.x, y: rollback.y }, s.level.rollbackSpot);
	Object.assign(s.player, { x: rollback.x, y: rollback.y });
	run(s, 0.6, {}, () => face(s, prod));
	assert.equal(s.player.weapon, 'rollback');
	run(s, 5, { fire: true }, () => (face(s, prod), prod.dead));
	assert.equal(prod.dead, true);
	assert.equal(s.alarm, false);
	run(s, 6, {});
	assert.equal(s.phase, 'won');
});

test('a Rollback that misses is not the end: another one turns up', () => {
	const s = createWorld(2, armed());
	const prod = s.enemies.find((e) => e.kind === 'prod');
	assert.ok(prod);
	Object.assign(s.player, { x: prod.x - 2.5, y: prod.y });
	run(
		s,
		240,
		{ fire: true },
		() => (face(s, prod), s.pickups.some((item) => item.kind === 'rollback'))
	);
	const first = s.pickups.find((item) => item.kind === 'rollback');
	assert.ok(first);
	Object.assign(s.player, { x: first.x, y: first.y });
	run(s, 0.6, {}, () => void (s.player.hp = 100));
	// Fire it at the wall behind you.
	run(s, 8, { fire: true }, () => {
		s.player.hp = 100;
		s.player.dir = Math.atan2(s.player.y - prod.y, s.player.x - prod.x);
		return s.pickups.filter((item) => item.kind === 'rollback').length > 1;
	});
	assert.equal(prod.dead, false);
	assert.ok(
		s.pickups.some((item) => item.kind === 'rollback' && !item.taken),
		'a second Rollback'
	);
});

test('the same scene always renders to the same picture, and it is not blank', () => {
	const art = { textures: buildTextures(), sprites: buildSprites() };
	const picture = () => {
		const s = createWorld(0, freshCarry());
		Object.assign(s.player, { x: 7, y: 3.5, dir: 0 });
		for (const e of s.enemies) e.anim = 0;
		const view = createView(320, 200);
		render(view, s, art);
		return view.pixels;
	};
	const first = picture();
	assert.deepEqual(picture(), first);
	assert.ok(new Set(first).size > 60, 'many colours: walls, floor, ceiling, things');
	assert.ok(!first.includes(0), 'every pixel is painted');
});

test('every enemy has a name to float over it or is small fry, and a line for when it is squashed', () => {
	for (const kind of Object.keys(ENEMIES)) {
		const said = lines.kill[/** @type {keyof typeof lines.kill} */ (kind)];
		assert.ok(said?.length > 0, `${kind}: a kill line`);
		for (const line of said)
			assert.ok(line.trim().length > 0 && line.length <= 44, `${kind}: "${line}" fits`);
	}
	for (const [kind, def] of Object.entries(ENEMIES))
		if (kind !== 'bug') assert.ok(def.tag, `${kind}: a name tag`);
});

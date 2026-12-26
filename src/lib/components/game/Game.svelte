<script>
	import { onMount } from 'svelte';
	import { LEVELS } from '$lib/game/data/levels.js';
	import { lines, pick } from '$lib/game/data/lines.js';
	import { WEAPONS } from '$lib/game/data/tables.js';
	import { render } from '$lib/game/render.js';
	import { createScreen, loadArt } from '$lib/game/screen.js';
	import { createSound } from '$lib/game/sound.js';
	import {
		carryFrom,
		createWorld,
		freshCarry,
		noInput,
		step,
		tagOf,
		tour
	} from '$lib/game/world.js';

	/**
	 * Kunal's Life Simulator: a first-person shooter in the 1992 mould, where
	 * the enemies are things Kunal has had to deal with at work. Three levels.
	 *
	 * This file is the page side of it: the canvas, the readout, the menus and
	 * the controls. The rules are in $lib/game/world.js and the drawing is in
	 * $lib/game/render.js. It takes keys only while it has focus and pauses
	 * when it loses it. The colours here are the game's own, on purpose.
	 */

	const TICK = 1 / 60;
	const SAVE = 'life-sim-level';

	/** @type {HTMLDivElement | undefined} */
	let stage = $state();
	/** @type {HTMLCanvasElement | undefined} */
	let canvas = $state();

	let mode = $state(/** @type {'title' | 'play' | 'paused' | 'done' | 'dead' | 'won'} */ ('title'));
	let levelAt = $state(0);
	let saved = $state(0);
	let muted = $state(false);
	let touch = $state(false);
	let canFull = $state(false);

	// The readout. Plain values, copied from the world once a frame.
	let hp = $state(100);
	let ammo = $state(0);
	let weapon = $state('print');
	let red = $state(false);
	let blue = $state(false);
	let bossName = $state('');
	let bossLeft = $state(0);
	let toast = $state('');
	let notice = $state('');
	let banner = $state('');
	let flash = $state(0);
	let tally = $state({ kills: 0, toKill: 0, secrets: 0, toFind: 0, time: 0 });
	let total = $state({ kills: 0, secrets: 0, time: 0 });

	/** @type {import('$lib/game/world.js').World | undefined} */
	let world;
	/** @type {import('$lib/game/world.js').Carry} */
	let entry = freshCarry();
	/** @type {ReturnType<typeof createScreen>} */
	let screen = null;
	/** @type {ReturnType<typeof createSound> | undefined} */
	let sound;
	let calmMotion = false;

	const input = noInput();
	const keys = new Set();
	const stick = { id: -1, x0: 0, y0: 0, x: 0, y: 0 };
	const look = { id: -1, x: 0 };
	let firing = false;
	let toastUntil = 0;
	let noticeUntil = 0;
	let bannerUntil = 0;
	let nextGripe = 0;
	let frame = 0;
	let last = 0;
	let owed = 0;

	/** @type {Record<string, string>} */
	const bindings = {
		KeyW: 'forward',
		ArrowUp: 'forward',
		KeyS: 'back',
		ArrowDown: 'back',
		KeyA: 'left',
		KeyD: 'right',
		ArrowLeft: 'spin-left',
		ArrowRight: 'spin-right',
		KeyQ: 'spin-left',
		Space: 'fire'
	};

	const clock = (/** @type {number} */ seconds) =>
		`${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

	/** @param {string} text @param {number} [seconds] */
	function say(text, seconds = 2.2) {
		toast = text;
		toastUntil = performance.now() + seconds * 1000;
	}
	/** @param {string} text */
	function note(text) {
		notice = text;
		noticeUntil = performance.now() + 2400;
	}

	/** Start a level with what you are carrying. @param {number} index @param {import('$lib/game/world.js').Carry} carry */
	function begin(index, carry) {
		entry = { ...carry };
		world = createWorld(index, carry);
		levelAt = index;
		keys.clear();
		firing = false;
		toast = notice = '';
		banner = LEVELS[index].brief;
		bannerUntil = performance.now() + 5000;
		mode = 'play';
		if (index > saved) saved = index;
		try {
			localStorage.setItem(SAVE, String(saved));
		} catch {
			// Storage can be blocked; the game just will not remember the level.
		}
		grab();
	}

	function newGame() {
		total = { kills: 0, secrets: 0, time: 0 };
		begin(0, freshCarry());
	}

	function nextLevel() {
		if (world) begin(levelAt + 1, carryFrom(world));
	}

	function toTitle() {
		world = createWorld(0, freshCarry());
		mode = 'title';
		release();
	}

	function pause() {
		if (mode !== 'play') return;
		mode = 'paused';
		keys.clear();
		firing = false;
		release();
	}

	function resume() {
		if (mode !== 'paused') return;
		mode = 'play';
		grab();
	}

	/** Take the keyboard, and on a computer the mouse. */
	function grab() {
		sound?.unlock();
		stage?.focus({ preventScroll: true });
		if (!touch && stage?.requestPointerLock) {
			try {
				// Some browsers answer with a promise that rejects if the lock is refused.
				void Promise.resolve(stage.requestPointerLock()).catch(() => {});
			} catch {
				// No mouse lock here. The arrow keys still turn.
			}
		}
	}

	function release() {
		if (document.pointerLockElement === stage) document.exitPointerLock();
	}

	/** @param {import('$lib/game/world.js').GameEvent} event */
	function hear(event) {
		const s = world;
		if (!s) return;
		if (event.type === 'shoot' || event.type === 'rollback') sound?.play(event.kind ?? 'rollback');
		else if (event.type === 'hit') sound?.play('hit');
		else if (event.type === 'throw') sound?.play('throw');
		else if (event.type === 'door') sound?.play('door');
		else if (event.type === 'boss') sound?.play('boss');
		else if (event.type === 'kill') {
			const kind = /** @type {keyof typeof lines.kill} */ (event.kind);
			const big = kind === 'grant' || kind === 'gcp' || kind === 'prod';
			sound?.play(big ? 'bossDown' : 'kill');
			say(pick(lines.kill[kind]), big ? 4 : 2.2);
		} else if (event.type === 'line') say(event.text ?? '', 4);
		else if (event.type === 'hurt') {
			sound?.play('hurt');
			if (!calmMotion) flash = 0.45;
			if (performance.now() > nextGripe && performance.now() > toastUntil) {
				nextGripe = performance.now() + 9000;
				say(pick(lines.hurt));
			}
		} else if (event.type === 'pickup') {
			sound?.play(event.kind?.startsWith('key') ? 'key' : 'pickup');
			note(event.text ?? '');
		} else if (event.type === 'locked') {
			sound?.play('locked');
			note(event.text ?? '');
		} else if (event.type === 'secret') {
			sound?.play('secret');
			note(event.text ?? '');
		} else if (event.type === 'dead') {
			sound?.play('dead');
			mode = 'dead';
			release();
		} else if (event.type === 'done' || event.type === 'won') {
			sound?.play('clear');
			tally = {
				kills: s.kills,
				toKill: s.toKill,
				secrets: s.secrets,
				toFind: s.toFind,
				time: s.time
			};
			total = {
				kills: total.kills + s.kills,
				secrets: total.secrets + s.secrets,
				time: total.time + s.time
			};
			mode = event.type;
			if (event.type === 'won') {
				saved = 0;
				try {
					localStorage.removeItem(SAVE);
				} catch {
					// Nothing to forget.
				}
			}
			release();
		}
	}

	/** @param {number} now */
	function loop(now) {
		frame = requestAnimationFrame(loop);
		const dt = Math.min(0.1, (now - last) / 1000);
		last = now;
		const s = world;
		if (!s || !screen) return;

		if (mode === 'play') {
			input.move = (keys.has('forward') ? 1 : 0) - (keys.has('back') ? 1 : 0) - stick.y;
			input.strafe = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0) + stick.x;
			input.spin = (keys.has('spin-right') ? 1 : 0) - (keys.has('spin-left') ? 1 : 0);
			input.fire = firing || keys.has('fire');
			owed += dt;
			while (owed >= TICK && mode === 'play') {
				step(s, input, TICK);
				input.turn = 0;
				input.use = false;
				input.weapon = '';
				owed -= TICK;
				for (const event of s.events) hear(event);
				s.events.length = 0;
			}
		} else if (mode === 'title') tour(s, dt);

		render(screen.view, s, loadArt(), { siren: !calmMotion, lift: mode === 'title' ? 0 : 16 });
		screen.show();

		const p = s.player;
		hp = p.hp;
		ammo = p.ammo;
		weapon = p.weapon;
		red = p.red;
		blue = p.blue;
		bossName = s.boss && mode !== 'title' ? tagOf(s.boss) : '';
		bossLeft = s.boss ? Math.max(0, s.boss.hp / s.boss.max) : 0;
		if (flash > 0) flash = Math.max(0, flash - dt);
		if (toast && now > toastUntil) toast = '';
		if (notice && now > noticeUntil) notice = '';
		if (banner && now > bannerUntil) banner = '';
	}

	/** @param {KeyboardEvent} event */
	function keydown(event) {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		const { code } = event;
		if (mode === 'play') {
			if (code in bindings || /^(KeyE|KeyF|Enter|Digit1|Digit2|KeyP|KeyM|Escape)$/.test(code))
				event.preventDefault();
			if (code in bindings) keys.add(bindings[code]);
			else if (code === 'KeyE' || code === 'KeyF' || code === 'Enter') input.use = true;
			else if (code === 'Digit1') input.weapon = 'print';
			else if (code === 'Digit2') input.weapon = 'debugger';
			else if (code === 'KeyP' || code === 'Escape') pause();
			else if (code === 'KeyM') toggleMute();
		} else if (mode === 'paused' && (code === 'KeyP' || code === 'Escape')) {
			event.preventDefault();
			resume();
		}
	}

	/** @param {KeyboardEvent} event */
	function keyup(event) {
		if (event.code in bindings) keys.delete(bindings[event.code]);
	}

	/** @param {MouseEvent} event */
	function mousemove(event) {
		if (mode === 'play' && document.pointerLockElement === stage)
			input.turn += event.movementX * 0.0026;
	}

	/** A press on the picture itself. @param {PointerEvent} event */
	function press(event) {
		if (mode !== 'play' || /** @type {HTMLElement} */ (event.target).closest('button, a')) return;
		if (event.pointerType === 'touch') {
			touch = true;
			return;
		}
		event.preventDefault();
		if (document.pointerLockElement !== stage) grab();
		if (event.button === 0) firing = true;
	}

	/** @param {PointerEvent} event */
	function lift(event) {
		if (event.pointerType !== 'touch') firing = false;
	}

	// ---- Touch: a thumb stick on the left, drag to look on the right ----

	/** @param {PointerEvent} event */
	function stickDown(event) {
		event.preventDefault();
		/** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
		Object.assign(stick, { id: event.pointerId, x0: event.clientX, y0: event.clientY, x: 0, y: 0 });
	}
	/** @param {PointerEvent} event */
	function stickMove(event) {
		if (event.pointerId !== stick.id) return;
		const reach = 44;
		stick.x = Math.max(-1, Math.min(1, (event.clientX - stick.x0) / reach));
		stick.y = Math.max(-1, Math.min(1, (event.clientY - stick.y0) / reach));
	}
	/** @param {PointerEvent} event */
	function stickUp(event) {
		if (event.pointerId === stick.id) Object.assign(stick, { id: -1, x: 0, y: 0 });
	}
	/** @param {PointerEvent} event */
	function lookDown(event) {
		event.preventDefault();
		/** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
		look.id = event.pointerId;
		look.x = event.clientX;
	}
	/** @param {PointerEvent} event */
	function lookMove(event) {
		if (event.pointerId !== look.id) return;
		input.turn += (event.clientX - look.x) * 0.007;
		look.x = event.clientX;
	}
	/** @param {PointerEvent} event */
	function lookUp(event) {
		if (event.pointerId === look.id) look.id = -1;
	}
	/** A button held down. @param {(on: boolean) => void} set */
	const held = (set) => ({
		/** @param {PointerEvent} event */
		onpointerdown: (event) => (event.preventDefault(), set(true)),
		onpointerup: () => set(false),
		onpointercancel: () => set(false),
		onpointerleave: () => set(false)
	});

	function toggleMute() {
		muted = !muted;
		sound?.mute(muted);
	}

	function toggleFull() {
		if (document.fullscreenElement) void document.exitFullscreen();
		else void stage?.requestFullscreen?.().catch(() => {});
	}

	/** Size the picture to the box: always 200 big pixels tall, wider on a wide screen. */
	function fit() {
		if (!stage || !canvas) return;
		const box = stage.getBoundingClientRect();
		if (!box.width || !box.height) return;
		const wide = Math.max(300, Math.min(480, Math.round((200 * box.width) / box.height / 2) * 2));
		if (screen?.view.w !== wide) screen = createScreen(canvas, wide, 200);
	}

	onMount(() => {
		touch = matchMedia('(hover: none)').matches;
		canFull = Boolean(document.fullscreenEnabled);
		calmMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
		try {
			saved = Math.min(LEVELS.length - 1, Number(localStorage.getItem(SAVE)) || 0);
		} catch {
			saved = 0;
		}
		sound = createSound();
		loadArt();
		world = createWorld(0, freshCarry());
		fit();
		const sizes = new ResizeObserver(fit);
		if (stage) sizes.observe(stage);
		const unlocked = () => {
			if (mode === 'play' && !touch && document.pointerLockElement !== stage) pause();
		};
		const hidden = () => document.hidden && pause();
		document.addEventListener('pointerlockchange', unlocked);
		document.addEventListener('visibilitychange', hidden);
		document.addEventListener('mousemove', mousemove);
		last = performance.now();
		frame = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(frame);
			sizes.disconnect();
			document.removeEventListener('pointerlockchange', unlocked);
			document.removeEventListener('visibilitychange', hidden);
			document.removeEventListener('mousemove', mousemove);
			release();
			sound?.close();
		};
	});
</script>

<!-- The compiler and the linter disagree about whether the first of these is needed. -->
<!-- eslint-disable-next-line svelte/no-unused-svelte-ignore -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
	class="stage"
	class:playing={mode === 'play'}
	bind:this={stage}
	tabindex="0"
	role="application"
	aria-label="Kunal's Life Simulator, a first-person game. W A S D to move, mouse or arrow keys to look, click or space to shoot, E to open, P to pause."
	onkeydown={keydown}
	onkeyup={keyup}
	onfocusout={(event) => {
		if (!stage?.contains(/** @type {Node | null} */ (event.relatedTarget))) pause();
	}}
	onpointerdown={press}
	onpointerup={lift}
>
	<canvas bind:this={canvas} aria-hidden="true"></canvas>

	{#if mode === 'play' || mode === 'paused'}
		<div class="hurt" style:opacity={flash} aria-hidden="true"></div>
		{#if bossName}
			<div class="boss">
				<span>{bossName}</span>
				<div class="bar"><div style:width="{bossLeft * 100}%"></div></div>
			</div>
		{/if}
		{#if banner}
			<p class="banner">
				<strong>Level {levelAt + 1}: {LEVELS[levelAt].name}</strong>
				<span>{banner}</span>
			</p>
		{/if}
		{#if notice}<p class="notice">{notice}</p>{/if}
		{#if toast}<p class="toast">{toast}</p>{/if}

		<div class="readout">
			<span class="cell" class:low={hp <= 25}><b>Health</b> {hp}</span>
			<span class="cell"
				><b>{WEAPONS[weapon].name}</b>
				{weapon === 'debugger' ? ammo : weapon === 'rollback' ? 1 : '∞'}</span
			>
			<span class="cell cards">
				<b>Cards</b>
				<i class="card red" class:have={red}></i>
				<i class="card blue" class:have={blue}></i>
			</span>
		</div>
	{/if}

	{#if touch && mode === 'play'}
		<div
			class="zone stick"
			role="presentation"
			onpointerdown={stickDown}
			onpointermove={stickMove}
			onpointerup={stickUp}
			onpointercancel={stickUp}
		>
			<div class="nub" style:translate="{stick.x * 30}px {stick.y * 30}px"></div>
		</div>
		<div
			class="zone look"
			role="presentation"
			onpointerdown={lookDown}
			onpointermove={lookMove}
			onpointerup={lookUp}
			onpointercancel={lookUp}
		></div>
		<div class="pad">
			<button
				type="button"
				class="small"
				onclick={() => (input.weapon = weapon === 'print' ? 'debugger' : 'print')}>Swap</button
			>
			<button type="button" class="small" onclick={() => (input.use = true)}>Open</button>
			<button type="button" class="fire" {...held((on) => (firing = on))}>Fire</button>
		</div>
	{/if}

	{#if mode !== 'play'}
		<div class="menu" class:clear={mode === 'title'}>
			{#if mode === 'title'}
				<p class="kicker">You are Kunal. It is a normal week.</p>
				<h2>Kunal’s Life Simulator</h2>
				<div class="actions">
					<button type="button" class="go" onclick={newGame}>New game</button>
					{#if saved > 0}
						<button
							type="button"
							onclick={() => begin(saved, { hp: 100, ammo: 16, debugger: true })}
						>
							Continue: {LEVELS[saved].name}
						</button>
					{/if}
				</div>
				{#if touch}
					<p class="help">Left thumb moves. Drag on the right to look. Turn the phone sideways.</p>
				{:else}
					<p class="help">
						W A S D to move · mouse to look · click to shoot · E to open · 1 and 2 swap weapons · P
						to pause
					</p>
				{/if}
			{:else if mode === 'paused'}
				<h2>Paused</h2>
				<div class="actions">
					<button type="button" class="go" onclick={resume}>Carry on</button>
					<button type="button" onclick={() => begin(levelAt, entry)}>Restart the level</button>
					<button type="button" onclick={toTitle}>Quit</button>
				</div>
				<p class="help">
					W A S D to move · mouse or arrows to look · click or space to shoot · E to open · 1 and 2
					swap weapons
				</p>
			{:else if mode === 'dead'}
				<h2>{lines.dead}</h2>
				<div class="actions">
					<button type="button" class="go" onclick={() => begin(levelAt, entry)}
						>Try the level again</button
					>
					<button type="button" onclick={toTitle}>Quit</button>
				</div>
			{:else if mode === 'done'}
				<p class="kicker">Level {levelAt + 1} cleared</p>
				<h2>{LEVELS[levelAt].name}</h2>
				<dl>
					<div>
						<dt>Squashed</dt>
						<dd>{tally.kills} of {tally.toKill}</dd>
					</div>
					<div>
						<dt>Secrets</dt>
						<dd>{tally.secrets} of {tally.toFind}</dd>
					</div>
					<div>
						<dt>Time</dt>
						<dd>{clock(tally.time)}</dd>
					</div>
				</dl>
				<div class="actions">
					<button type="button" class="go" onclick={nextLevel}
						>Next: {LEVELS[levelAt + 1]?.name}</button
					>
				</div>
			{:else if mode === 'won'}
				<p class="kicker">Zero open bugs. This has never happened.</p>
				<h2>{lines.ending}</h2>
				<dl>
					<div>
						<dt>Squashed</dt>
						<dd>{total.kills}</dd>
					</div>
					<div>
						<dt>Secrets</dt>
						<dd>{total.secrets}</dd>
					</div>
					<div>
						<dt>Time</dt>
						<dd>{clock(total.time)}</dd>
					</div>
				</dl>
				<p class="cause">{lines.rootCause}</p>
				<div class="actions">
					<button type="button" class="go" onclick={newGame}>Play again</button>
					<a href="/">Back to the site</a>
				</div>
			{/if}
		</div>
	{/if}

	<div class="corner">
		{#if mode === 'play' && touch}
			<button type="button" onclick={pause} aria-label="Pause">II</button>
		{/if}
		<button type="button" onclick={toggleMute} aria-pressed={muted}
			>{muted ? 'Sound off' : 'Sound on'}</button
		>
		{#if canFull}
			<button type="button" onclick={toggleFull}>Full screen</button>
		{/if}
	</div>

	<p class="sr-only" aria-live="polite">
		{mode === 'dead'
			? 'You died.'
			: mode === 'done'
				? 'Level cleared.'
				: mode === 'won'
					? 'You won.'
					: ''}
	</p>
</div>

<style>
	/* The game's own colours: a parody of a 1992 shooter, not the site's tokens. */
	.stage {
		--g-black: #14121a;
		--g-ink: #26232e;
		--g-white: #f1f0e8;
		--g-amber: #f0b23c;
		--g-red: #c8322e;
		--g-blue: #3a66c0;
		--g-green: #a4cc4a;
		--g-text: clamp(14px, 3.6cqh, 26px);
		position: relative;
		container-type: size;
		width: 100%;
		aspect-ratio: 16 / 10;
		max-height: calc(100dvh - 10rem);
		min-height: 240px;
		overflow: hidden;
		border-radius: var(--radius-sm);
		background: var(--g-black);
		color: var(--g-white);
		font-family: var(--font-mono);
		line-height: 1.3;
		user-select: none;
		-webkit-user-select: none;
		touch-action: none;
	}
	/* Sized from the picture's height. The unit measures the stage only from inside it. */
	.stage > * {
		font-size: var(--g-text);
	}
	.stage:fullscreen {
		max-height: none;
		aspect-ratio: auto;
		border-radius: 0;
	}
	.stage:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 3px;
	}
	.stage.playing {
		cursor: crosshair;
	}
	canvas {
		display: block;
		width: 100%;
		height: 100%;
		image-rendering: pixelated;
		image-rendering: crisp-edges;
	}
	.hurt {
		position: absolute;
		inset: 0;
		background: var(--g-red);
		pointer-events: none;
	}

	/* ---- The readout along the bottom ---- */
	.readout {
		position: absolute;
		inset: auto 0 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.2em;
		align-items: center;
		justify-content: center;
		padding: 0.35em 0.8em;
		border-top: 0.18em solid var(--g-amber);
		background: var(--g-ink);
		text-transform: uppercase;
		pointer-events: none;
	}
	.cell b {
		margin-right: 0.4em;
		color: var(--g-amber);
		font-weight: 500;
	}
	.cell.low {
		color: var(--g-red);
	}
	.cards {
		display: flex;
		gap: 0.3em;
		align-items: center;
	}
	.card {
		width: 1.1em;
		height: 0.75em;
		border: 0.12em solid #7a7f8c;
		opacity: 0.4;
	}
	.card.have {
		opacity: 1;
		border-color: var(--g-white);
	}
	.card.red.have {
		background: var(--g-red);
	}
	.card.blue.have {
		background: var(--g-blue);
	}

	.boss {
		position: absolute;
		inset: 0.6em 18% auto;
		text-align: center;
		text-transform: uppercase;
		text-shadow: 0.1em 0.1em 0 var(--g-black);
		pointer-events: none;
	}
	.bar {
		height: 0.55em;
		margin-top: 0.2em;
		border: 0.12em solid var(--g-white);
		background: var(--g-black);
	}
	.bar div {
		height: 100%;
		background: var(--g-red);
	}
	.banner,
	.notice,
	.toast {
		position: absolute;
		left: 50%;
		translate: -50% 0;
		max-width: 92%;
		margin: 0;
		padding: 0.25em 0.7em;
		background: var(--g-black);
		text-align: center;
		pointer-events: none;
	}
	.banner {
		top: 22%;
		display: grid;
		gap: 0.2em;
		width: max-content;
	}
	.banner strong {
		color: var(--g-amber);
		font-weight: 500;
		text-transform: uppercase;
	}
	.notice {
		top: 4.2em;
		color: var(--g-green);
	}
	.toast {
		bottom: 3.2em;
		border: 0.12em solid var(--g-amber);
		color: var(--g-white);
		font-size: calc(var(--g-text) * 1.15);
	}

	/* ---- Menus ---- */
	.menu {
		position: absolute;
		inset: 0;
		display: grid;
		align-content: center;
		justify-items: center;
		gap: 0.7em;
		padding: 1em 1.2em 2.6em;
		background: #14121ae0;
		text-align: center;
	}
	.menu.clear {
		background: #14121a99;
	}
	.menu h2 {
		max-width: 22ch;
		margin: 0;
		color: var(--g-amber);
		font-family: var(--font-mono);
		font-size: clamp(20px, 8cqh, 56px);
		font-weight: 500;
		line-height: 1.1;
		letter-spacing: 0;
		text-shadow: 0.07em 0.07em 0 var(--g-red);
		text-transform: uppercase;
	}
	.kicker,
	.help,
	.cause {
		max-width: 60ch;
		margin: 0;
	}
	.cause {
		color: var(--g-green);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7em;
		justify-content: center;
		margin-block: 0.3em;
	}
	.menu button,
	.menu a,
	.corner button,
	.pad button {
		min-height: 44px;
		padding: 0.3em 0.9em;
		border: 0.12em solid var(--g-white);
		border-radius: 0;
		background: var(--g-ink);
		color: var(--g-white);
		font: inherit;
		text-decoration: none;
		text-transform: uppercase;
		cursor: pointer;
	}
	.menu a {
		display: inline-flex;
		align-items: center;
	}
	.menu .go {
		border-color: var(--g-amber);
		background: var(--g-amber);
		color: var(--g-black);
	}
	.menu button:hover,
	.menu a:hover,
	.corner button:hover {
		background: var(--g-white);
		color: var(--g-black);
	}
	.stage :is(button, a):focus-visible {
		outline: 0.18em solid var(--g-green);
		outline-offset: 0.12em;
	}
	dl {
		display: grid;
		gap: 0.15em;
		margin: 0;
	}
	dl div {
		display: flex;
		gap: 1.5em;
		justify-content: space-between;
	}
	dt {
		color: var(--g-amber);
		text-transform: uppercase;
	}
	dd {
		margin: 0;
	}

	.corner {
		position: absolute;
		top: 0.4em;
		right: 0.4em;
		display: flex;
		gap: 0.4em;
	}
	.corner button {
		min-height: 0;
		padding: 0.15em 0.5em;
		border-color: #7a7f8c;
		background: #14121acc;
		font-size: max(14px, 0.75em);
	}
	.playing .corner {
		opacity: 0.75;
	}

	/* ---- Touch ---- */
	.zone {
		position: absolute;
		top: 0;
		bottom: 0;
	}
	.stick {
		left: 0;
		width: 45%;
	}
	.look {
		right: 0;
		width: 55%;
	}
	.nub {
		position: absolute;
		bottom: 22%;
		left: 22%;
		width: 64px;
		height: 64px;
		border: 2px solid #f1f0e880;
		border-radius: 50%;
		background: #f1f0e833;
		pointer-events: none;
	}
	.pad {
		position: absolute;
		right: 0.6em;
		bottom: 3.2em;
		display: flex;
		gap: 0.5em;
		align-items: flex-end;
	}
	.pad button {
		min-width: 56px;
		min-height: 48px;
		background: #26232ecc;
	}
	.pad .fire {
		min-width: 84px;
		min-height: 72px;
		border-color: var(--g-amber);
		color: var(--g-amber);
	}
</style>

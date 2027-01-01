<script>
	import { onMount } from 'svelte';

	/**
	 * A tiny first-person game: a new maze every level, bugs that hunt you
	 * through it, and a blaster. Walls are drawn by casting one ray per
	 * column, the bugs are drawn in front of whatever walls are nearer.
	 *
	 * Click or tap to play. It only listens for keys while it has focus, so it
	 * never takes the page's arrow keys or space bar, and it pauses when it
	 * loses focus. On a touch screen, buttons appear under it. The best score
	 * stays in this browser.
	 */

	/** @type {HTMLCanvasElement | undefined} */
	let canvas = $state();
	/** @type {HTMLDivElement | undefined} */
	let wrap = $state();
	let mode = $state(/** @type {'idle' | 'run' | 'paused' | 'over'} */ ('idle'));
	let score = $state(0);
	let best = $state(0);

	const FOV = 0.66;
	const STRIP = 2; // pixels per cast column
	const keys = new Set();

	let size = 13;
	/** @type {Uint8Array} 1 is a wall */
	let map = new Uint8Array(0);
	/** @type {Int16Array} steps from the player to every open cell */
	let field = new Int16Array(0);
	let fieldCell = -1;
	let px = 1.5;
	let py = 1.5;
	let dir = 0;
	/** @type {{x: number, y: number, alive: boolean, fade: number, phase: number}[]} */
	let bugs = [];
	let level = 1;
	let hp = 3;
	let cool = 0;
	let flash = 0;
	let hurt = 0;
	let banner = 0;
	let walked = 0;

	let width = 640;
	let height = 320;
	let cols = 320;
	let depth = new Float32Array(cols);
	let last = 0;
	let frame = 0;
	/** @type {Record<string, string>} */
	let colors = {};

	function readColors() {
		const css = getComputedStyle(document.documentElement);
		const get = (/** @type {string} */ name) => css.getPropertyValue(name).trim();
		colors = {
			ink: get('--color-text'),
			accent: get('--color-accent'),
			bg: get('--color-bg'),
			surface: get('--color-surface'),
			muted: get('--color-muted'),
			mono: get('--font-mono')
		};
	}

	const isWall = (/** @type {number} */ x, /** @type {number} */ y) =>
		map[Math.floor(y) * size + Math.floor(x)] !== 0;

	/** Steps from one cell to every other, through open cells. */
	function distances(/** @type {number} */ from) {
		const d = new Int16Array(size * size).fill(-1);
		const queue = [from];
		d[from] = 0;
		for (let i = 0; i < queue.length; i++) {
			const c = queue[i];
			for (const n of [c - 1, c + 1, c - size, c + size]) {
				if (map[n] === 0 && d[n] < 0) {
					d[n] = d[c] + 1;
					queue.push(n);
				}
			}
		}
		return d;
	}

	/** A fresh maze: carve paths, then knock a few walls out so there are loops. */
	function newLevel() {
		size = 11 + Math.min(level, 4) * 2;
		map = new Uint8Array(size * size).fill(1);
		map[size + 1] = 0;
		const stack = [[1, 1]];
		while (stack.length) {
			const [cx, cy] = stack[stack.length - 1];
			const ways = [
				[2, 0],
				[-2, 0],
				[0, 2],
				[0, -2]
			].filter(([dx, dy]) => {
				const nx = cx + dx;
				const ny = cy + dy;
				return nx > 0 && ny > 0 && nx < size - 1 && ny < size - 1 && map[ny * size + nx] === 1;
			});
			if (!ways.length) {
				stack.pop();
				continue;
			}
			const [dx, dy] = ways[Math.floor(Math.random() * ways.length)];
			map[(cy + dy / 2) * size + cx + dx / 2] = 0;
			map[(cy + dy) * size + cx + dx] = 0;
			stack.push([cx + dx, cy + dy]);
		}
		for (let i = 0; i < size; i++) {
			const x = 1 + Math.floor(Math.random() * (size - 2));
			const y = 1 + Math.floor(Math.random() * (size - 2));
			if ((x + y) % 2 === 1) map[y * size + x] = 0;
		}

		px = 1.5;
		py = 1.5;
		dir = map[size + 2] === 0 ? 0 : Math.PI / 2;
		fieldCell = -1;

		// Bugs start well away from you.
		const d = distances(size + 1);
		const spots = [];
		for (let c = 0; c < d.length; c++) if (d[c] >= 6) spots.push(c);
		spots.sort(() => Math.random() - 0.5);
		bugs = spots.slice(0, 3 + level * 2).map((c) => ({
			x: (c % size) + 0.5,
			y: Math.floor(c / size) + 0.5,
			alive: true,
			fade: 0,
			phase: Math.random() * 6
		}));
		banner = 1.4;
	}

	function start() {
		level = 1;
		hp = 3;
		score = 0;
		newLevel();
		run();
	}

	function run() {
		mode = 'run';
		last = performance.now();
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(step);
	}

	function pause() {
		if (mode !== 'run') return;
		mode = 'paused';
		keys.clear();
		cancelAnimationFrame(frame);
		draw();
	}

	function over() {
		mode = 'over';
		keys.clear();
		cancelAnimationFrame(frame);
		if (score > best) {
			best = score;
			try {
				localStorage.setItem('bug-hunt-best', String(best));
			} catch {
				// Storage can be blocked; the best score just won't stick.
			}
		}
		draw();
	}

	/** Whatever bug is under the crosshair, in front of the nearest wall. */
	function shoot() {
		if (cool > 0) return;
		cool = 0.28;
		flash = 0.08;
		const dx = Math.cos(dir);
		const dy = Math.sin(dir);
		const wall = depth[cols >> 1];
		let target = null;
		let nearest = Infinity;
		for (const bug of bugs) {
			if (!bug.alive) continue;
			const rx = bug.x - px;
			const ry = bug.y - py;
			const ahead = rx * dx + ry * dy;
			const aside = Math.abs(-rx * dy + ry * dx);
			if (ahead > 0.2 && ahead < wall && aside < 0.28 && ahead < nearest) {
				nearest = ahead;
				target = bug;
			}
		}
		if (target) {
			target.alive = false;
			target.fade = 0.35;
			score += 1;
		}
	}

	/** @param {number} now */
	function step(now) {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		update(dt);
		if (mode !== 'run') return;
		draw();
		frame = requestAnimationFrame(step);
	}

	/** @param {number} dt */
	function update(dt) {
		cool = Math.max(0, cool - dt);
		flash = Math.max(0, flash - dt);
		hurt = Math.max(0, hurt - dt);
		banner = Math.max(0, banner - dt);

		const turn = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
		dir += turn * 2.4 * dt;
		const ahead = (keys.has('up') ? 1 : 0) - (keys.has('down') ? 1 : 0);
		const side = (keys.has('strafe-right') ? 1 : 0) - (keys.has('strafe-left') ? 1 : 0);
		const cos = Math.cos(dir);
		const sin = Math.sin(dir);
		const mx = (cos * ahead - sin * side) * 2.6 * dt;
		const my = (sin * ahead + cos * side) * 2.6 * dt;
		const r = 0.22;
		if (!isWall(px + mx + Math.sign(mx) * r, py)) px += mx;
		if (!isWall(px, py + my + Math.sign(my) * r)) py += my;
		walked += Math.hypot(mx, my);

		const cell = Math.floor(py) * size + Math.floor(px);
		if (cell !== fieldCell) {
			field = distances(cell);
			fieldCell = cell;
		}

		// Each bug heads for the next cell on its shortest way to you.
		const speed = 0.8 + level * 0.15;
		for (const bug of bugs) {
			if (!bug.alive) {
				bug.fade = Math.max(0, bug.fade - dt);
				continue;
			}
			bug.phase += dt * 12;
			const c = Math.floor(bug.y) * size + Math.floor(bug.x);
			const away = field[c];
			if (away < 0 || away > 14) continue;
			let tx = px;
			let ty = py;
			if (away > 1) {
				for (const n of [c - 1, c + 1, c - size, c + size]) {
					if (field[n] >= 0 && field[n] < away) {
						tx = (n % size) + 0.5;
						ty = Math.floor(n / size) + 0.5;
						break;
					}
				}
			}
			const vx = tx - bug.x;
			const vy = ty - bug.y;
			const len = Math.hypot(vx, vy) || 1;
			bug.x += (vx / len) * speed * dt;
			bug.y += (vy / len) * speed * dt;
			if (Math.hypot(px - bug.x, py - bug.y) < 0.45) {
				bug.alive = false;
				hp -= 1;
				hurt = 0.4;
				if (hp <= 0) return over();
			}
		}

		if (!bugs.some((bug) => bug.alive)) {
			level += 1;
			hp = Math.min(3, hp + 1);
			newLevel();
		}
	}

	function draw() {
		const ctx = canvas?.getContext('2d');
		if (!ctx) return;
		const dpr = window.devicePixelRatio || 1;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.globalAlpha = 1;
		const half = height / 2;

		ctx.fillStyle = colors.bg;
		ctx.fillRect(0, 0, width, half);
		ctx.fillStyle = colors.surface;
		ctx.fillRect(0, half, width, half);

		if (map.length) {
			drawWalls(ctx, half);
			drawBugs(ctx, half);
			drawHands(ctx);
		}

		ctx.globalAlpha = 1;
		if (hurt > 0) {
			ctx.globalAlpha = hurt;
			ctx.fillStyle = colors.accent;
			ctx.fillRect(0, 0, width, height);
			ctx.globalAlpha = 1;
		}

		ctx.font = `500 14px ${colors.mono}`;
		ctx.textBaseline = 'top';
		if (mode !== 'idle') {
			// A band behind the readout, so it reads over walls.
			ctx.globalAlpha = 0.85;
			ctx.fillStyle = colors.bg;
			ctx.fillRect(0, 0, width, 36);
			ctx.globalAlpha = 1;
			ctx.fillStyle = colors.muted;
			ctx.textAlign = 'left';
			const alive = bugs.filter((bug) => bug.alive).length;
			ctx.fillText(`LEVEL ${level}  BUGS LEFT ${alive}  HP ${'■'.repeat(hp)}`, 12, 12);
			ctx.textAlign = 'right';
			ctx.fillText(
				`SQUASHED ${String(score).padStart(3, '0')}  BEST ${String(best).padStart(3, '0')}`,
				width - 12,
				12
			);
		}
		if (mode === 'run' && banner > 0) {
			ctx.textAlign = 'center';
			ctx.fillStyle = colors.accent;
			ctx.fillText(`LEVEL ${level}. FIND THE BUGS.`, width / 2, 40);
		}

		if (mode !== 'run') {
			ctx.globalAlpha = 0.88;
			ctx.fillStyle = colors.bg;
			ctx.fillRect(0, 0, width, height);
			ctx.globalAlpha = 1;
			ctx.textAlign = 'center';
			ctx.fillStyle = colors.ink;
			const touch = matchMedia('(hover: none)').matches;
			const lines = {
				idle: [
					touch ? 'Tap to play' : 'Click to play',
					touch ? 'Buttons below to move and shoot' : 'Move: WASD or arrows. Shoot: space or click.'
				],
				paused: ['Paused', touch ? 'Tap to carry on' : 'Click to carry on'],
				over: [
					`The bugs got you. You squashed ${score}.`,
					touch ? 'Tap to go again' : 'Click to go again'
				]
			}[mode];
			ctx.font = `600 16px ${colors.mono}`;
			ctx.fillText(lines[0], width / 2, half - 22);
			ctx.font = `500 14px ${colors.mono}`;
			ctx.fillStyle = colors.muted;
			ctx.fillText(lines[1], width / 2, half + 4);
		}
	}

	/** One ray per strip of columns, stepping cell by cell until it hits a wall. */
	function drawWalls(/** @type {CanvasRenderingContext2D} */ ctx, /** @type {number} */ half) {
		const dx = Math.cos(dir);
		const dy = Math.sin(dir);
		const plx = -dy * FOV;
		const ply = dx * FOV;
		ctx.fillStyle = colors.ink;
		for (let c = 0; c < cols; c++) {
			const cam = (2 * c) / cols - 1;
			const rx = dx + plx * cam;
			const ry = dy + ply * cam;
			let mx = Math.floor(px);
			let my = Math.floor(py);
			const ddx = Math.abs(1 / rx);
			const ddy = Math.abs(1 / ry);
			const sx = rx < 0 ? -1 : 1;
			const sy = ry < 0 ? -1 : 1;
			let tx = (rx < 0 ? px - mx : mx + 1 - px) * ddx;
			let ty = (ry < 0 ? py - my : my + 1 - py) * ddy;
			let side = 0;
			for (let i = 0; i < 64; i++) {
				if (tx < ty) {
					tx += ddx;
					mx += sx;
					side = 0;
				} else {
					ty += ddy;
					my += sy;
					side = 1;
				}
				if (map[my * size + mx] !== 0) break;
			}
			const dist = Math.max(0.05, side === 0 ? tx - ddx : ty - ddy);
			depth[c] = dist;
			// Panel seams, so the walls read as surfaces.
			const along = side === 0 ? py + dist * ry : px + dist * rx;
			const seam = along - Math.floor(along) < 0.04;
			const tall = Math.min(height * 3, height / dist);
			// A solid base first, so the floor line doesn't show through the shade.
			ctx.globalAlpha = 1;
			ctx.fillStyle = colors.bg;
			ctx.fillRect(c * STRIP, half - tall / 2, STRIP, tall);
			ctx.globalAlpha =
				Math.max(0.1, Math.min(0.8, 1.6 / dist)) * (side ? 0.7 : 1) * (seam ? 0.55 : 1);
			ctx.fillStyle = colors.ink;
			ctx.fillRect(c * STRIP, half - tall / 2, STRIP, tall);
		}
		ctx.globalAlpha = 1;
	}

	/** The bugs, farthest first, clipped to the strips where no wall is in front. */
	function drawBugs(/** @type {CanvasRenderingContext2D} */ ctx, /** @type {number} */ half) {
		const dx = Math.cos(dir);
		const dy = Math.sin(dir);
		const shown = bugs
			.filter((bug) => bug.alive || bug.fade > 0)
			.map((bug) => {
				const rx = bug.x - px;
				const ry = bug.y - py;
				return { bug, ahead: rx * dx + ry * dy, aside: -rx * dy + ry * dx };
			})
			.filter((b) => b.ahead > 0.15)
			.sort((a, b) => b.ahead - a.ahead);
		for (const { bug, ahead, aside } of shown) {
			const x = (width / 2) * (1 + aside / (ahead * FOV));
			const scale = height / ahead;
			const s = scale * 0.55;
			const floor = half + scale / 2;
			const c0 = Math.max(0, Math.floor((x - s / 2) / STRIP));
			const c1 = Math.min(cols - 1, Math.ceil((x + s / 2) / STRIP));
			ctx.save();
			ctx.beginPath();
			let seen = false;
			for (let c = c0; c <= c1; c++) {
				if (depth[c] > ahead) {
					ctx.rect(c * STRIP, 0, STRIP, height);
					seen = true;
				}
			}
			if (seen) {
				ctx.clip();
				drawBug(ctx, x, floor - s * 0.42, s, bug);
			}
			ctx.restore();
		}
	}

	/**
	 * A beetle, face on: red shell, dark legs and feelers. A squashed one goes
	 * flat and fades.
	 */
	function drawBug(
		/** @type {CanvasRenderingContext2D} */ ctx,
		/** @type {number} */ x,
		/** @type {number} */ y,
		/** @type {number} */ s,
		/** @type {{alive: boolean, fade: number, phase: number}} */ bug
	) {
		if (!bug.alive) {
			ctx.globalAlpha = bug.fade / 0.35;
			ctx.fillStyle = colors.accent;
			ctx.beginPath();
			ctx.ellipse(x, y + s * 0.36, s * 0.38, s * 0.07, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.globalAlpha = 1;
			return;
		}
		const wiggle = Math.sin(bug.phase) * s * 0.05;
		ctx.strokeStyle = colors.ink;
		ctx.lineWidth = Math.max(1, s * 0.035);
		ctx.lineCap = 'round';
		ctx.beginPath();
		for (let i = -1; i <= 1; i++) {
			const ly = y + i * s * 0.15;
			const w = i === 0 ? wiggle : -wiggle;
			ctx.moveTo(x - s * 0.18, ly);
			ctx.lineTo(x - s * 0.42, ly + s * 0.14 + w);
			ctx.moveTo(x + s * 0.18, ly);
			ctx.lineTo(x + s * 0.42, ly + s * 0.14 - w);
		}
		ctx.moveTo(x - s * 0.05, y - s * 0.38);
		ctx.lineTo(x - s * 0.16, y - s * 0.55 + wiggle * 0.5);
		ctx.moveTo(x + s * 0.05, y - s * 0.38);
		ctx.lineTo(x + s * 0.16, y - s * 0.55 - wiggle * 0.5);
		ctx.stroke();

		ctx.fillStyle = colors.accent;
		ctx.beginPath();
		ctx.ellipse(x, y, s * 0.24, s * 0.3, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = colors.ink;
		ctx.beginPath();
		ctx.ellipse(x, y - s * 0.3, s * 0.13, s * 0.1, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = colors.ink;
		ctx.lineWidth = Math.max(1, s * 0.02);
		ctx.beginPath();
		ctx.moveTo(x, y - s * 0.22);
		ctx.lineTo(x, y + s * 0.28);
		ctx.stroke();
	}

	/** The crosshair, and the blaster bobbing as you walk. */
	function drawHands(/** @type {CanvasRenderingContext2D} */ ctx) {
		const cx = width / 2;
		const cy = height / 2;
		ctx.strokeStyle = colors.accent;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(cx - 8, cy);
		ctx.lineTo(cx - 3, cy);
		ctx.moveTo(cx + 3, cy);
		ctx.lineTo(cx + 8, cy);
		ctx.moveTo(cx, cy - 8);
		ctx.lineTo(cx, cy - 3);
		ctx.moveTo(cx, cy + 3);
		ctx.lineTo(cx, cy + 8);
		ctx.stroke();

		const bob = Math.sin(walked * 6) * 4;
		const gx = cx + Math.cos(walked * 3) * 3;
		const gy = height - 52 + Math.abs(bob) + (flash > 0 ? 6 : 0);
		if (flash > 0) {
			ctx.fillStyle = colors.accent;
			ctx.beginPath();
			ctx.arc(gx, gy - 8, 14, 0, Math.PI * 2);
			ctx.fill();
		}
		// Light outline so it shows against a dark wall.
		ctx.fillStyle = colors.ink;
		ctx.strokeStyle = colors.bg;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.roundRect(gx - 9, gy - 4, 18, 30, 3);
		ctx.roundRect(gx - 22, gy + 18, 44, 40, 8);
		ctx.stroke();
		ctx.fill();
	}

	let sized = 0;
	function fit() {
		if (!canvas || !wrap) return;
		// Sizing the canvas changes the box's height, which reports another
		// resize; only the width matters, so ignore the echo.
		if (wrap.clientWidth === sized) return;
		sized = wrap.clientWidth;
		const dpr = window.devicePixelRatio || 1;
		width = sized;
		height = Math.round(Math.min(380, Math.max(240, width * 0.5)));
		cols = Math.ceil(width / STRIP);
		depth = new Float32Array(cols);
		canvas.width = Math.round(width * dpr);
		canvas.height = Math.round(height * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		draw();
	}

	/** @type {Record<string, string>} */
	const bindings = {
		ArrowUp: 'up',
		KeyW: 'up',
		ArrowDown: 'down',
		KeyS: 'down',
		ArrowLeft: 'left',
		ArrowRight: 'right',
		KeyA: 'strafe-left',
		KeyD: 'strafe-right',
		KeyQ: 'left',
		KeyE: 'right'
	};

	/** @param {KeyboardEvent} event */
	function keydown(event) {
		if (event.code === 'Space' || event.code in bindings) event.preventDefault();
		if (mode !== 'run') {
			if (event.code === 'Space' || event.code === 'Enter') begin();
			return;
		}
		if (event.code === 'Space') shoot();
		else if (event.code in bindings) keys.add(bindings[event.code]);
	}

	/** @param {KeyboardEvent} event */
	function keyup(event) {
		if (event.code in bindings) keys.delete(bindings[event.code]);
	}

	function begin() {
		if (mode === 'paused') run();
		else if (mode !== 'run') start();
	}

	/** A touch button: holds a key while pressed. */
	function hold(/** @type {string} */ key) {
		return {
			/** @param {PointerEvent} event */
			onpointerdown: (event) => {
				event.preventDefault();
				if (mode !== 'run') return begin();
				keys.add(key);
			},
			onpointerup: () => keys.delete(key),
			onpointerleave: () => keys.delete(key),
			onpointercancel: () => keys.delete(key)
		};
	}

	onMount(() => {
		readColors();
		try {
			best = Number(localStorage.getItem('bug-hunt-best')) || 0;
		} catch {
			best = 0;
		}
		newLevel();
		// Size it now rather than waiting for the first resize report, which
		// Safari can deliver late.
		fit();
		// Changing the canvas height inside the observer re-sizes the same
		// wrapper during delivery. WebKit reports this as a resize loop.
		let resizeFrame = 0;
		const observer = new ResizeObserver(() => {
			if (wrap?.clientWidth === sized) return;
			cancelAnimationFrame(resizeFrame);
			resizeFrame = requestAnimationFrame(fit);
		});
		if (wrap) observer.observe(wrap);
		const themes = new MutationObserver(() => (readColors(), draw()));
		themes.observe(document.documentElement, { attributes: true });
		return () => {
			observer.disconnect();
			cancelAnimationFrame(resizeFrame);
			themes.disconnect();
			cancelAnimationFrame(frame);
		};
	});
</script>

<div class="hunt" bind:this={wrap}>
	<canvas
		bind:this={canvas}
		tabindex="0"
		aria-label="A small game: walk the maze and shoot the bugs. Arrow keys or WASD to move, space to shoot."
		onkeydown={keydown}
		onkeyup={keyup}
		onblur={pause}
		onpointerdown={(event) => {
			event.preventDefault();
			canvas?.focus();
			if (mode === 'run') shoot();
			else begin();
		}}
	></canvas>
	<div class="pad" aria-label="Game controls">
		<button type="button" aria-label="Turn left" {...hold('left')}>←</button>
		<button type="button" aria-label="Forward" {...hold('up')}>↑</button>
		<button type="button" aria-label="Back" {...hold('down')}>↓</button>
		<button type="button" aria-label="Turn right" {...hold('right')}>→</button>
		<button
			type="button"
			class="fire"
			onpointerdown={(event) => {
				event.preventDefault();
				if (mode !== 'run') begin();
				else shoot();
			}}>Shoot</button
		>
	</div>
	<p class="sr-only" aria-live="polite">
		{mode === 'over' ? `Game over. You squashed ${score} bugs.` : ''}
	</p>
</div>

<style>
	.hunt {
		width: 100%;
	}
	canvas {
		display: block;
		max-width: 100%;
		border-radius: var(--radius-md);
		background: var(--color-surface);
		cursor: crosshair;
		touch-action: none;
	}
	canvas:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 3px;
	}
	/* Buttons only where there's no keyboard to speak of. */
	.pad {
		display: none;
	}
	@media (hover: none) {
		.pad {
			display: grid;
			grid-template-columns: repeat(4, 1fr) 1.6fr;
			gap: var(--space-2);
			margin-top: var(--space-3);
		}
		.pad button {
			min-height: 52px;
			border: 1px solid var(--color-border);
			border-radius: var(--radius-md);
			background: var(--color-surface);
			color: var(--color-text);
			font: inherit;
			font-size: var(--text-lg);
			touch-action: none;
			user-select: none;
			-webkit-user-select: none;
		}
		.pad .fire {
			border-color: var(--color-accent);
			background: var(--color-accent);
			color: var(--color-primary-contrast);
			font-size: var(--text-md);
			font-weight: var(--weight-medium);
		}
	}
</style>

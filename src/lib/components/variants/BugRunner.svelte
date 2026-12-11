<script>
	import { onMount } from 'svelte';

	/**
	 * A tiny game: a red block runs along a line and jumps the bugs coming at
	 * it. Click or tap it, then jump with space, the up arrow, or a tap. It
	 * only listens for keys while it has focus, so it never steals the page's
	 * space bar. The best score stays in this browser.
	 */

	/** @type {HTMLCanvasElement | undefined} */
	let canvas = $state();
	/** @type {HTMLDivElement | undefined} */
	let wrap = $state();
	let mode = $state(/** @type {'idle' | 'run' | 'over'} */ ('idle'));
	let score = $state(0);
	let best = $state(0);

	const HEIGHT = 150;
	const GROUND = HEIGHT - 28;
	const SIZE = 20;
	const GRAVITY = 2600;
	const JUMP = -820;

	let width = 600;
	let y = 0;
	let vy = 0;
	/** @type {{x: number, w: number, h: number, passed: boolean}[]} */
	let bugs = [];
	let speed = 300;
	let spawnIn = 0;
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
			line: get('--color-border'),
			muted: get('--color-muted'),
			mono: get('--font-mono')
		};
	}

	function reset() {
		y = 0;
		vy = 0;
		bugs = [];
		speed = 300;
		spawnIn = 0.6;
		score = 0;
	}

	function jump() {
		if (mode !== 'run') {
			reset();
			mode = 'run';
			last = performance.now();
			frame = requestAnimationFrame(step);
		}
		if (y === 0) vy = JUMP;
	}

	/** @param {number} now */
	function step(now) {
		const dt = Math.min(0.033, (now - last) / 1000);
		last = now;
		speed += 9 * dt;
		vy += GRAVITY * dt;
		y = Math.min(0, y + vy * dt);
		if (y === 0) vy = 0;

		spawnIn -= dt;
		if (spawnIn <= 0) {
			const h = 16 + Math.random() * 18;
			bugs.push({ x: width + 20, w: 16 + Math.random() * 10, h, passed: false });
			spawnIn = 0.75 + Math.random() * 0.9 - Math.min(0.35, (speed - 300) / 900);
		}
		const px = 56;
		const top = GROUND - SIZE + y;
		for (const bug of bugs) {
			bug.x -= speed * dt;
			const hit =
				px + SIZE > bug.x + 2 && px < bug.x + bug.w - 2 && top + SIZE > GROUND - bug.h + 2;
			if (hit) return over();
			if (!bug.passed && bug.x + bug.w < px) {
				bug.passed = true;
				score += 1;
			}
		}
		bugs = bugs.filter((bug) => bug.x + bug.w > -10);
		draw();
		frame = requestAnimationFrame(step);
	}

	function over() {
		mode = 'over';
		cancelAnimationFrame(frame);
		if (score > best) {
			best = score;
			try {
				localStorage.setItem('bug-runner-best', String(best));
			} catch {
				// Storage can be blocked; the best score just won't stick.
			}
		}
		draw();
	}

	function draw() {
		const ctx = canvas?.getContext('2d');
		if (!ctx) return;
		const dpr = window.devicePixelRatio || 1;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, width, HEIGHT);

		// The ground, with dashes running past.
		ctx.strokeStyle = colors.line;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(0, GROUND + 1);
		ctx.lineTo(width, GROUND + 1);
		ctx.stroke();
		ctx.fillStyle = colors.line;
		const offset = (performance.now() / 1000) * (mode === 'run' ? speed : 0);
		for (let x = -(offset % 40); x < width; x += 40) ctx.fillRect(x, GROUND + 10, 14, 2);

		// The bugs: a body and three legs a side.
		for (const bug of bugs) {
			const bx = bug.x;
			const by = GROUND - bug.h;
			ctx.fillStyle = colors.ink;
			ctx.beginPath();
			ctx.roundRect(bx, by, bug.w, bug.h, 6);
			ctx.fill();
			ctx.strokeStyle = colors.ink;
			ctx.lineWidth = 2;
			for (let i = 0; i < 3; i++) {
				const ly = by + 5 + i * ((bug.h - 8) / 2);
				ctx.beginPath();
				ctx.moveTo(bx, ly);
				ctx.lineTo(bx - 5, ly + 3);
				ctx.moveTo(bx + bug.w, ly);
				ctx.lineTo(bx + bug.w + 5, ly + 3);
				ctx.stroke();
			}
		}

		// The runner.
		ctx.fillStyle = colors.accent;
		ctx.beginPath();
		ctx.roundRect(56, GROUND - SIZE + y, SIZE, SIZE, 4);
		ctx.fill();

		ctx.fillStyle = colors.muted;
		ctx.font = `500 14px ${colors.mono}`;
		ctx.textAlign = 'right';
		ctx.fillText(
			`BUGS ${String(score).padStart(3, '0')}  BEST ${String(best).padStart(3, '0')}`,
			width - 12,
			22
		);
		if (mode !== 'run') {
			ctx.textAlign = 'center';
			ctx.fillStyle = colors.ink;
			ctx.fillText(
				mode === 'idle' ? 'Tap, or click and press space' : 'A bug got through. Again?',
				width / 2,
				HEIGHT / 2 - 10
			);
		}
	}

	function size() {
		if (!canvas || !wrap) return;
		const dpr = window.devicePixelRatio || 1;
		width = wrap.clientWidth;
		canvas.width = Math.round(width * dpr);
		canvas.height = Math.round(HEIGHT * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${HEIGHT}px`;
		draw();
	}

	/** @param {KeyboardEvent} event */
	function key(event) {
		if (event.code === 'Space' || event.code === 'ArrowUp') {
			event.preventDefault();
			jump();
		}
	}

	onMount(() => {
		readColors();
		try {
			best = Number(localStorage.getItem('bug-runner-best')) || 0;
		} catch {
			best = 0;
		}
		const observer = new ResizeObserver(size);
		if (wrap) observer.observe(wrap);
		// The theme can change under us; pick up its colours.
		const themes = new MutationObserver(() => (readColors(), draw()));
		themes.observe(document.documentElement, { attributes: true });
		return () => {
			observer.disconnect();
			themes.disconnect();
			cancelAnimationFrame(frame);
		};
	});
</script>

<div class="runner" bind:this={wrap}>
	<canvas
		bind:this={canvas}
		tabindex="0"
		aria-label="A small game: jump the bugs. Press space or tap to jump."
		onkeydown={key}
		onpointerdown={(event) => {
			event.preventDefault();
			canvas?.focus();
			jump();
		}}
	></canvas>
	<p class="sr-only" aria-live="polite">{mode === 'over' ? `Game over. ${score} bugs.` : ''}</p>
</div>

<style>
	.runner {
		width: 100%;
	}
	canvas {
		display: block;
		border-radius: var(--radius-md);
		background: var(--color-surface);
		cursor: pointer;
		touch-action: manipulation;
	}
	canvas:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 3px;
	}
</style>

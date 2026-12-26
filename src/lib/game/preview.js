import { render } from './render.js';
import { createScreen, loadArt } from './screen.js';
import { createWorld, freshCarry, tour } from './world.js';

/**
 * The moving picture in the doorway on Home: a slow walk through the first
 * level with nothing hunting you. Home loads this file only when the doorway
 * scrolls into view.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{still: boolean}} options - `still` draws one frame and stops.
 * @returns {() => void} Call it to stop.
 */
export function startPreview(canvas, { still }) {
	const screen = createScreen(canvas, 420, 140);
	if (!screen) return () => {};
	const art = loadArt();
	const world = createWorld(0, freshCarry());
	let frame = 0;
	let last = performance.now();
	let visible = true;

	const draw = () => {
		render(screen.view, world, art);
		screen.show();
	};
	const loop = (/** @type {number} */ now) => {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		if (visible && !document.hidden) {
			tour(world, dt);
			draw();
		}
		frame = requestAnimationFrame(loop);
	};

	// A few steps in, so the still frame is the lounge and not a bare wall.
	for (let i = 0; i < 260; i++) tour(world, 1 / 30);
	draw();
	if (still) return () => {};

	const watcher = new IntersectionObserver((entries) => {
		visible = entries.some((entry) => entry.isIntersecting);
	});
	watcher.observe(canvas);
	frame = requestAnimationFrame(loop);
	return () => {
		cancelAnimationFrame(frame);
		watcher.disconnect();
	};
}

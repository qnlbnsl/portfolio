import { buildSprites } from './art/sprites.js';
import { buildTextures } from './art/textures.js';
import { createView } from './render.js';

/**
 * The join between the renderer and a canvas on the page: the art, built
 * once, and a small picture that is copied to the canvas each frame. The
 * canvas is drawn small and stretched by the browser with hard edges.
 */

/** @type {import('./render.js').Art | undefined} */
let art;

/** Every texture and sprite. Built on first use; about a tenth of a second. */
export function loadArt() {
	art ??= { textures: buildTextures(), sprites: buildSprites() };
	return art;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {number} w @param {number} h - the picture's size, in its own big pixels
 */
export function createScreen(canvas, w, h) {
	canvas.width = w;
	canvas.height = h;
	const context = canvas.getContext('2d');
	if (!context) return null;
	const image = context.createImageData(w, h);
	const view = createView(w, h, new Uint32Array(image.data.buffer));
	return { view, show: () => context.putImageData(image, 0, 0) };
}

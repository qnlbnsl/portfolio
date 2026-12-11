/**
 * A Svelte action for things that move when they scroll into view.
 *
 * The server renders every element in its finished state, so the page reads
 * correctly without JavaScript. On the client the action adds `armed` (the
 * "before" state, which the component's CSS defines) and then `in` once the
 * element is on screen. People who ask for reduced motion get the finished
 * state and no movement.
 *
 * @param {HTMLElement} node
 * @param {(() => void) | undefined} [onEnter] - runs once, when the element first shows
 */
export function inview(node, onEnter) {
	if (reducedMotion() || typeof IntersectionObserver === 'undefined') return;
	node.classList.add('armed');
	const observer = new IntersectionObserver(
		(entries) => {
			if (!entries.some((entry) => entry.isIntersecting)) return;
			node.classList.add('in');
			onEnter?.();
			observer.disconnect();
		},
		{ threshold: 0.35 }
	);
	observer.observe(node);
	return { destroy: () => observer.disconnect() };
}

export function reducedMotion() {
	return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

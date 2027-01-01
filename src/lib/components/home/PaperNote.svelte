<script module>
	/** Place notes in reading order even when several enter the viewport together.
	 * @param {HTMLElement} root
	 */
	export function placeNotes(root) {
		if (typeof IntersectionObserver === 'undefined') return;
		const pending = new Set(root.querySelectorAll('.post-it'));
		let next = performance.now() + 320;
		/** @type {IntersectionObserver} */
		let observer;

		function disconnect() {
			observer.disconnect();
			window.removeEventListener('resize', observe);
		}

		/** @param {IntersectionObserverEntry[]} entries */
		function place(entries) {
			const now = performance.now();
			for (const entry of entries) {
				if (entry.intersectionRatio < 0.5 || !pending.delete(entry.target)) continue;
				const note = /** @type {HTMLElement} */ (entry.target);
				observer.unobserve(note);
				next = Math.max(next, now + 100);
				note.style.setProperty('--place-delay', `${next - now}ms`);
				note.classList.replace('waiting', 'landing');
				next += 480;
			}
			if (!pending.size) disconnect();
		}

		function observe() {
			observer?.disconnect();
			// The note sits beside its line or wraps below it. Wait for its midpoint
			// to enter the top three quarters. Percentage root margins use width.
			observer = new IntersectionObserver(place, {
				rootMargin: `0px 0px -${Math.round(window.innerHeight / 4)}px 0px`,
				threshold: 0.5
			});
			for (const note of pending) observer.observe(note);
		}
		for (const note of pending) note.classList.add('waiting');
		observe();
		window.addEventListener('resize', observe);
		return { destroy: disconnect };
	}
</script>

<script>
	/** @type {{ kind: 'portrait' | 'rack' | 'degree' | 'estimate' | 'luck' | 'aside', children: import('svelte').Snippet }} */
	let { kind, children } = $props();
</script>

<div class="post-it {kind}">
	<span class="sheet" aria-hidden="true"></span>
	<span class="tape" aria-hidden="true"></span>
	{@render children()}
</div>

<style>
	.post-it {
		--turn: -4deg;
		--curl: 0.23em;
		--flip: 1;
		--angle: 154deg;
		--drop: 0.19em;
		--paper: var(--paper-yellow);
		position: relative;
		isolation: isolate;
		width: fit-content;
		max-width: 100%;
		transform-origin: 50% 5%;
		rotate: var(--turn);

		color: var(--pen-ink);
		font: 545 clamp(1.2rem, 1.5vw, 1.44rem) / 1.04 var(--font-note);
		flex: none;
		text-align: center;
		padding: var(--space-5);
	}
	/* Mirror only the paper and its shadows. The ink always reads normally. */
	.sheet,
	.post-it::before,
	.post-it::after {
		position: absolute;
		pointer-events: none;
		scale: var(--flip) 1;
	}
	/* Close contact at the glue, opening out toward the loose end. */
	.post-it::after,
	.post-it::before {
		content: '';
		z-index: -2;
	}
	.post-it::before {
		inset: 14% 1.5% 0;
		transform: skewY(2.8deg);
		background: linear-gradient(176deg, transparent 5%, var(--paper-shadow) 88%);
		border-radius: 0 0 13% 5%;
		translate: 0 var(--drop);
		filter: blur(0.21em);
	}
	.post-it::after {
		inset: 0;
		border-radius: 0 0 25% 15% / 0 0 18% 4%;
		background: var(--paper-contact);
		translate: 0.018em 0.045em;
		filter: blur(0.045em);
		mask-image: linear-gradient(156deg, black 28%, transparent 79%);
	}
	.sheet {
		z-index: -1;
		inset: 0;
		/* The free edge bows out of plane, with the strongest curl at one corner. */
		clip-path: polygon(
			0 0,
			100% 0,
			100% 55%,
			99.8% 75%,
			calc(100% - var(--curl) * 0.2) calc(100% - var(--curl)),
			97% calc(100% - var(--curl) * 0.76),
			93% calc(100% - var(--curl) * 0.51),
			88% calc(100% - var(--curl) * 0.31),
			80% calc(100% - var(--curl) * 0.14),
			68% 100%,
			20% 100%,
			7% 99%,
			0 97%
		);
		background:
			var(--paper-grain),
			linear-gradient(
				to bottom,
				rgb(99 70 10 / 0.08),
				rgb(95 64 4 / 0.06) 15%,
				rgb(119 86 18 / 0.085) 18%,
				transparent 24%
			),
			linear-gradient(
				var(--angle),
				transparent 56%,
				rgb(255 255 255 / 0.09) 69%,
				rgb(83 54 4 / 0.095) 83%,
				rgb(255 255 244 / 0.6) 95%,
				rgb(255 255 255 / 0.78)
			),
			radial-gradient(ellipse 55% 70% at 0% 100%, rgb(255 255 247 / 0.32), transparent 68%),
			var(--paper);
		box-shadow:
			inset 0 1px rgb(255 255 255 / 0.36),
			inset 0 -1px rgb(134 93 25 / 0.12);
	}
	/* A narrow reflected edge on the upturned corner. */
	.sheet::before {
		content: '';
		position: absolute;
		inset: auto 0 0 0;
		height: calc(var(--curl) * 1.5);
		border-radius: 0 0 38% 0 / 0 0 100% 0;
		box-shadow:
			0 1px rgb(255 255 255 / 0.72),
			0 2px 2px rgb(96 65 14 / 0.18);
	}
	.portrait {
		--turn: 8deg;
		--flip: -1;
		--curl: 0.36em;
		--angle: 148deg;
		padding: var(--space-3) var(--space-5) var(--space-4);
		font-size: clamp(1.25rem, 2.1vw, 1.75rem);
	}
	.rack {
		--turn: -5deg;
		--curl: 0.49em;
		--angle: 143deg;
		--drop: 0.3em;
		padding: var(--space-3);
		max-width: min(39%, 8.5em);
	}
	.tape {
		position: absolute;
		top: -0.39em;
		left: 23%;
		width: 48%;
		height: 0.66em;
		rotate: calc(var(--turn) * -0.6);
	}
	.portrait .tape {
		left: 32%;
		width: 42%;
		rotate: -4deg;
	}
	.rack .tape {
		top: -0.38em;
		left: 25%;
		width: 50%;
		height: 0.82em;
		rotate: 3deg;
	}
	.degree .tape {
		left: 28%;
		width: 37%;
		rotate: -2deg;
	}
	.estimate .tape {
		left: 32%;
		width: 44%;
	}
	.luck .tape {
		left: 20%;
		width: 58%;
	}
	.degree {
		--paper: var(--paper-blue);
		width: min(100%, 10.5em);
		--turn: 3.5deg;
		--flip: -1;
		--curl: 0.28em;
		--angle: 161deg;
		--drop: 0.16em;
		padding: 0;
	}
	.aside {
		--turn: var(--slant, -4.5deg);
		--flip: var(--side, 1);
		padding: var(--space-3) var(--space-4);
		max-width: min(100%, 11em);
	}
	.estimate {
		--paper: var(--paper-pink);
		--turn: -6deg;
		--curl: 0.23em;
		--drop: 0.14em;
		padding: var(--space-3);
		font-size: clamp(1.16rem, 1.7vw, 1.55rem);
		max-width: 45%;
	}
	.luck {
		--turn: 6deg;
		--curl: 0.25em;
		--angle: 140deg;
		--drop: 0.12em;
		padding: var(--space-2);
		width: min(30%, 3.65em);
	}
	@media screen {
		/* Hold the first paint until hydration. If the bundle fails, reveal the notes anyway. */
		:global(html[data-js='true']) .post-it:not(:global(.waiting), :global(.landing)) {
			animation: await-placement 0s 2s backwards;
		}
		.post-it:global(.waiting):not(:focus-within) {
			opacity: 0;
			pointer-events: none;
		}
	}
	@media screen and (prefers-reduced-motion: no-preference) {
		.post-it:global(.landing) {
			animation: press var(--motion-note) ease-in-out var(--place-delay) backwards;
		}
		.post-it:global(.landing)::before {
			animation: settle var(--motion-note) ease-out var(--place-delay) backwards;
		}
		.post-it:global(.landing) .tape {
			animation: stick var(--motion-note) var(--ease) var(--place-delay) backwards;
		}
		.post-it:focus-within {
			opacity: 1 !important;
			transform: none !important;
		}
	}
	@keyframes await-placement {
		from {
			opacity: 0;
		}
	}
	@keyframes stick {
		0%,
		55% {
			opacity: 0;
			transform: translateY(-0.5em) rotate(-10deg);
		}
		72% {
			opacity: 1;
			transform: translateY(0) rotate(-4deg);
		}
		to {
			transform: none;
		}
	}
	@keyframes settle {
		0%,
		44% {
			opacity: 0;
		}
		60% {
			opacity: 1;
			translate: 0 calc(var(--drop) * 3.2);
		}
		78% {
			translate: 0 0.01em;
		}
		to {
			translate: 0 var(--drop);
		}
	}
	@keyframes press {
		from {
			opacity: 0;
			transform: perspective(600px) translateY(-64px) rotateX(-42deg) rotateZ(-12deg) scale(1.12);
			box-shadow: 0 36px 32px -8px rgb(0 0 0 / 0.32);
		}
		22% {
			opacity: 1;
		}
		52% {
			transform: perspective(600px) translateY(0) rotateX(-26deg) rotateZ(1.5deg) scale(1);
			box-shadow: 0 14px 13px -6px rgb(0 0 0 / 0.25);
		}
		74% {
			transform: perspective(600px) rotateX(5deg) rotateZ(-0.8deg);
			box-shadow: 0 1px 2px rgb(0 0 0 / 0.18);
		}
		to {
			transform: perspective(600px) rotateX(0);
			box-shadow: none;
		}
	}
	@media (max-width: 820px) {
		.rack {
			padding: var(--space-2);
		}
		.estimate {
			padding-inline: var(--space-2);
		}
		.portrait {
			font-size: var(--text-lg);
			padding: var(--space-2) var(--space-4) var(--space-3);
		}
	}
</style>

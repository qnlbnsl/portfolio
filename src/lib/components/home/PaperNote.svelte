<script module>
	import { reducedMotion } from '$lib/utils/inview.js';

	/** Place notes in reading order even when several enter the viewport together.
	 * @param {HTMLElement} root
	 */
	export function placeNotes(root) {
		if (reducedMotion() || typeof IntersectionObserver === 'undefined') return;
		const notes = root.querySelectorAll('.post-it');
		let next = performance.now() + 320;
		const observer = new IntersectionObserver(
			(entries) => {
				const now = performance.now();
				for (const entry of entries) {
					if (entry.intersectionRatio < 0.7) continue;
					const note = /** @type {HTMLElement} */ (entry.target);
					observer.unobserve(note);
					next = Math.max(next, now + 100);
					note.style.setProperty('--place-delay', `${next - now}ms`);
					note.classList.replace('waiting', 'landing');
					next += 480;
				}
			},
			{ threshold: 0.7 }
		);
		for (const note of notes) {
			note.classList.add('waiting');
			observer.observe(note);
		}
		return { destroy: () => observer.disconnect() };
	}
</script>

<script>
	/** @type {{ kind: 'portrait' | 'rack' | 'degree' | 'estimate' | 'luck' | 'aside', children: import('svelte').Snippet }} */
	let { kind, children } = $props();
</script>

<div class="post-it {kind}">
	{#if kind === 'rack'}<span class="tape" aria-hidden="true"></span>{/if}
	{@render children()}
</div>

<style>
	.post-it {
		--turn: -4deg;
		--lift: 2.6deg;
		--bend: 2px 1px 40% 6% / 1px 1px 7% 2%;
		--light: 148deg;
		--paper: var(--paper-yellow);
		position: relative;
		isolation: isolate;
		width: fit-content;
		max-width: 100%;
		transform-origin: 50% 5%;
		rotate: var(--turn);
		border-radius: var(--bend);
		box-shadow: var(--paper-shadow);
		color: var(--pen-ink);
		font: 545 clamp(1.2rem, 1.5vw, 1.44rem) / 1.04 var(--font-note);
		flex: none;
		text-align: center;
		padding: var(--space-5);
	}
	/* The adhesive holds the top edge flush. Only the loose end casts a long shadow. */
	.post-it::before {
		content: '';
		position: absolute;
		z-index: -2;
		pointer-events: none;
		inset: 65% 4% 2px;
		border-radius: 45%;
		rotate: var(--lift);
		box-shadow: 0 0.46em 0.37em -0.15em rgb(15 12 6 / 0.33);
	}
	.post-it::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			var(--paper-grain),
			linear-gradient(to bottom, rgb(65 44 4 / 0.09), rgb(85 49 12 / 0.04) 17%, transparent 24%),
			linear-gradient(
				var(--light),
				transparent 43%,
				rgb(255 255 245 / 0.19) 68%,
				rgb(109 69 16 / 0.035) 86%,
				rgb(255 255 255 / 0.46)
			),
			var(--paper);
		background-blend-mode: overlay, normal, normal, normal;
		border-radius: inherit;
		box-shadow:
			inset 0 1px rgb(255 255 255 / 0.38),
			inset 0 -1px rgb(105 65 4 / 0.12);
		pointer-events: none;
	}
	.portrait {
		--turn: 8deg;
		--light: 203deg;
		--lift: -3deg;
		--bend: 1px 1px 5% 60% / 1px 1px 1% 7%;
		padding: var(--space-3) var(--space-5) var(--space-4);
		font-size: clamp(1.25rem, 2.1vw, 1.75rem);
	}
	.rack {
		--turn: -5deg;
		padding: var(--space-3);
		max-width: min(39%, 8.5em);
	}
	.tape {
		position: absolute;
		top: -0.38em;
		left: 25%;
		width: 50%;
		height: 0.82em;
		rotate: 3deg;
	}
	.degree {
		--paper: var(--paper-blue);
		width: min(100%, 10.5em);
		--turn: 3.5deg;
		--lift: -1.8deg;
		--light: 216deg;
		--bend: 1px 1px 15% 33% / 2px 1px 3% 8%;
		padding: 0;
	}
	.aside {
		--turn: -4.5deg;
		padding: var(--space-2) var(--space-4) var(--space-3);
		max-width: min(100%, 11em);
	}
	.estimate {
		--paper: var(--paper-pink);
		--turn: -6deg;
		--bend: 1px 2px 25% 20% / 1px 1px 13% 4%;
		padding: var(--space-2) var(--space-3) var(--space-3);
		font-size: clamp(1.16rem, 1.7vw, 1.55rem);
		max-width: 45%;
	}
	.luck {
		--turn: 6deg;
		--lift: 4deg;
		--bend: 1px 1px 58% 7% / 1px 1px 12% 3%;
		padding: var(--space-1) var(--space-2);
		width: min(30%, 3.65em);
	}
	@media screen and (prefers-reduced-motion: no-preference) {
		/* Hold the first paint until hydration. If the bundle fails, reveal the notes anyway. */
		:global(html[data-js='true']) .post-it:not(:global(.waiting), :global(.landing)) {
			animation: await-placement 0s 2s backwards;
		}
		.post-it:global(.waiting):not(:focus-within) {
			opacity: 0;
		}
		.post-it:global(.landing) {
			animation: press var(--motion-note) ease-in-out var(--place-delay) backwards;
		}
		.post-it:global(.landing)::before {
			animation: settle var(--motion-note) ease-out var(--place-delay) backwards;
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
	@keyframes settle {
		0%,
		44% {
			opacity: 0;
		}
		60% {
			opacity: 1;
			translate: 0 0.32em;
		}
		78% {
			translate: 0 -0.14em;
		}
		to {
			translate: 0;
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
			box-shadow: var(--paper-shadow);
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

<script>
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Count from '$lib/components/home/Count.svelte';
	import TitleRoll from '$lib/components/home/TitleRoll.svelte';
	import BugRunner from '$lib/components/variants/BugRunner.svelte';
	import VariantBar from '$lib/components/variants/VariantBar.svelte';
	import { reducedMotion } from '$lib/utils/inview.js';
	import {
		titles,
		years,
		intro,
		jobs,
		proof,
		team,
		beliefs,
		more,
		closing
	} from '$lib/data/home.js';

	// Variant C, "playful story": warmer and more hands-on. A squiggle draws
	// itself under my name, the portrait is a photo you can tilt, the seven
	// jobs are stops on a winding road that draws as you scroll, the facts are
	// tiles that straighten when you touch them, and there's a small game.

	let { data } = $props();
	// Oldest first, so the road runs from where I started to where I am.
	const road = $derived(data.timeline.rows);

	// The road's centre line: stops alternate between 12% and 88% across, one
	// per 100 units down, joined by S-bends.
	const path = $derived(
		road
			.map((_, k) => {
				const x = k % 2 ? 88 : 12;
				const y = k * 100 + 50;
				if (k === 0) return `M ${x} ${y}`;
				const from = (k - 1) % 2 ? 88 : 12;
				return `C ${from} ${y - 50}, ${x} ${y - 50}, ${x} ${y}`;
			})
			.join(' ')
	);

	// The photo leans toward the pointer.
	let rx = $state(0);
	let ry = $state(0);
	/** @param {PointerEvent} event */
	function tilt(event) {
		if (reducedMotion() || event.pointerType !== 'mouse') return;
		const box = /** @type {HTMLElement} */ (event.currentTarget).getBoundingClientRect();
		ry = ((event.clientX - box.left) / box.width - 0.5) * 16;
		rx = -((event.clientY - box.top) / box.height - 0.5) * 16;
	}
</script>

<Seo title="Home — playful story" description="Design variant of the home page." noindex />

<VariantBar />

<section class="hero container" aria-labelledby="hero-title">
	<div class="hero-copy">
		<h1 id="hero-title">
			Hi. I’m <span class="nowrap"
				><span class="name"
					>Kunal<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"
						><path d="M3 13 C 30 3, 50 19, 80 10 S 130 3, 160 11 S 190 14, 197 7" /></svg
					></span
				>.</span
			> Welcome.
		</h1>
		<div class="intro">
			<p>
				Right now my job title says <TitleRoll {titles} /><br />
				{intro.titles}
			</p>
			<p>{intro.notBest}</p>
			<p class="thesis"><mark>{intro.thesis}</mark></p>
			<p>{intro.execute}</p>
		</div>
		<div class="cta">
			<p>{intro.cta}</p>
			<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
		</div>
	</div>
	<figure
		class="photo"
		style="--rx: {rx}deg; --ry: {ry}deg"
		onpointermove={tilt}
		onpointerleave={() => ((rx = 0), (ry = 0))}
	>
		<span class="tape" aria-hidden="true"></span>
		<picture>
			<source
				type="image/webp"
				srcset="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w, /images/portrait-1122.webp 1122w"
				sizes="(max-width: 820px) 100vw, 400px"
			/>
			<img
				src="/images/portrait-800.jpg"
				alt="Kunal Bansal, smiling, in a navy suit"
				width="800"
				height="1000"
				fetchpriority="high"
			/>
		</picture>
		<figcaption>That’s me.</figcaption>
	</figure>
</section>

<section class="container section" aria-labelledby="jobs-title">
	<h2 class="heading" id="jobs-title">{jobs.title}</h2>
	<div class="body">
		{#each jobs.story as paragraph, i (i)}
			<p>{paragraph}</p>
		{/each}
	</div>

	<!-- The road: one stop per job, oldest at the top, switching sides. -->
	<div class="road" style="--stops: {road.length}">
		<svg viewBox="0 0 100 {road.length * 100}" preserveAspectRatio="none" aria-hidden="true">
			<path class="asphalt" d={path} />
			<path class="lane" d={path} />
		</svg>
		<!-- The red line is drawn in full and uncovered from the top as you scroll. -->
		<svg
			class="drawn"
			viewBox="0 0 100 {road.length * 100}"
			preserveAspectRatio="none"
			aria-hidden="true"
		>
			<path d={path} />
		</svg>
		<ol>
			{#each road as role, k (role.id)}
				<li class:right={k % 2 === 1} class:current={role.current}>
					<span class="pin" aria-hidden="true"></span>
					<a href="/experience#{role.id}">
						<span class="stop-title">{role.title}</span>
						<span class="meta">{years(role.period)}</span>
					</a>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="container section" aria-labelledby="proof-title">
	<h2 class="heading" id="proof-title">What that looks like.</h2>
	<ul class="tiles">
		{#each proof as item (item.label)}
			<li>
				<span class="meta">{item.label}</span>
				<strong class="figure">
					{#if item.count}<Count {...item.count} />{:else}{item.figure}{/if}
				</strong>
				<p>{item.text}</p>
			</li>
		{/each}
		<li>
			<span class="meta">{team.label}</span>
			<strong class="figure">{team.figure}</strong>
			<p>
				Our engineering team peaked at eleven people. Today it’s me and twenty or thirty AI agents,
				and every agent’s work is tested and reviewed by another in
				<a href={team.href}>LGTM Studio</a>, which I built.
			</p>
		</li>
	</ul>
</section>

<section class="panel" aria-labelledby="beliefs-title">
	<div class="container panel-inner">
		<h2 class="heading" id="beliefs-title">What I believe.</h2>
		<ol class="beliefs">
			{#each beliefs as belief, i (belief.title)}
				<li>
					<span class="big-num" aria-hidden="true">{i + 1}</span>
					<h3>{belief.title}</h3>
					<p>{belief.text}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="container section" aria-labelledby="more-title">
	<h2 class="heading" id="more-title">If you want more.</h2>
	<ul class="more">
		{#each more as item (item.href)}
			<li>
				<a href={item.href}>
					<span class="more-name">{item.name} <Icon name="arrow-right" size={20} /></span>
					<span class="more-text">{item.text}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section class="container section game" aria-labelledby="game-title">
	<h2 class="meta" id="game-title">Psst. Need a break? Jump the bugs.</h2>
	<BugRunner />
</section>

<section class="container closing" aria-labelledby="talk-title">
	<h2 class="heading" id="talk-title">{closing}</h2>
	<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 380px);
		gap: var(--space-7) var(--space-8);
		align-items: start;
		padding-block: var(--space-7) var(--section-y);
	}
	h1 {
		font-size: var(--text-hero);
		line-height: 1.05;
		letter-spacing: var(--tracking-display);
	}
	/* The full stop stays with the name. */
	.nowrap {
		white-space: nowrap;
	}
	/* A red squiggle draws itself under my name. */
	.name {
		position: relative;
		display: inline-block;
		color: var(--color-accent);
	}
	.name svg {
		position: absolute;
		left: -2%;
		bottom: -0.16em;
		width: 104%;
		height: 0.28em;
		overflow: visible;
	}
	.name path {
		fill: none;
		stroke: var(--color-accent);
		stroke-width: 5;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
		stroke-dasharray: 260;
		animation: squiggle 900ms var(--ease) 400ms both;
	}
	@keyframes squiggle {
		from {
			stroke-dashoffset: 260;
		}
	}
	.intro {
		display: grid;
		gap: var(--space-4);
		max-width: 40rem;
		margin-top: var(--space-6);
		font-size: var(--text-lg);
		line-height: 1.55;
	}
	/* The thesis gets a highlighter pass, swept in from the left. */
	.thesis {
		font-size: var(--text-2xl);
		font-weight: var(--weight-display);
		line-height: 1.35;
		letter-spacing: var(--tracking-heading);
	}
	mark {
		padding-inline: 0.1em;
		color: inherit;
		background: linear-gradient(
				transparent 55%,
				color-mix(in srgb, var(--color-accent) 30%, transparent) 55%
			)
			0 0 / 100% 100% no-repeat;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
		animation: highlight 1100ms var(--ease) 900ms both;
	}
	@keyframes highlight {
		from {
			background-size: 0% 100%;
		}
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-4) var(--space-5);
		max-width: 40rem;
		margin-top: var(--space-6);
	}
	.cta p {
		flex: 1 1 18rem;
		font-size: var(--text-lg);
		font-weight: var(--weight-medium);
		line-height: 1.45;
	}

	/* The portrait as a print, taped down, leaning toward the pointer. */
	.photo {
		position: relative;
		margin: var(--space-4) 0 0;
		padding: var(--space-3) var(--space-3) 0;
		border-radius: 6px;
		background: #fff;
		box-shadow:
			0 1px 2px rgb(0 0 0 / 0.12),
			0 18px 40px -12px rgb(0 0 0 / 0.3);
		transform: perspective(900px) rotate(-3deg) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 200ms var(--ease);
	}
	.photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		border-radius: 3px;
	}
	.photo figcaption {
		padding: var(--space-3) 0 var(--space-4);
		color: #1b2230;
		font-size: var(--text-lg);
		font-style: italic;
		text-align: center;
	}
	.tape {
		position: absolute;
		top: -14px;
		left: 50%;
		z-index: 1;
		width: 120px;
		height: 30px;
		margin-left: -60px;
		background: rgb(255 255 255 / 0.55);
		box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
		backdrop-filter: blur(1px);
		transform: rotate(4deg);
	}

	.body {
		display: grid;
		gap: var(--space-4);
		max-width: var(--measure);
		margin-top: var(--space-5);
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}

	/* The winding road. The SVG stretches to fit; the stops sit on top. */
	.road {
		position: relative;
		margin-top: var(--space-7);
	}
	.road svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.road path {
		fill: none;
		vector-effect: non-scaling-stroke;
		stroke-linecap: round;
	}
	.asphalt {
		stroke: var(--color-wash);
		stroke-width: 26;
	}
	.lane {
		stroke: var(--color-bg);
		stroke-width: 2;
		stroke-dasharray: 10 12;
	}
	.drawn path {
		stroke: var(--color-accent);
		stroke-width: 4;
	}
	@supports (animation-timeline: view()) {
		.road .drawn {
			animation: drive linear both;
			animation-timeline: view();
			animation-range: entry 40% cover 80%;
		}
		@keyframes drive {
			from {
				clip-path: inset(0 0 100% 0);
			}
			to {
				clip-path: inset(0 0 0 0);
			}
		}
	}
	.road ol {
		position: relative;
		display: grid;
		grid-auto-rows: 8.5rem;
		list-style: none;
	}
	.road li {
		position: relative;
		display: flex;
		align-items: center;
		padding-left: calc(12% + 2.25rem);
	}
	.road li.right {
		justify-content: flex-end;
		padding-left: 0;
		padding-right: calc(12% + 2.25rem);
		text-align: right;
	}
	.pin {
		position: absolute;
		top: 50%;
		left: 12%;
		width: 22px;
		height: 22px;
		margin: -11px 0 0 -11px;
		border: 4px solid var(--color-accent);
		border-radius: 50%;
		background: var(--color-bg);
	}
	.right .pin {
		left: 88%;
	}
	.current .pin {
		background: var(--color-accent);
		box-shadow: 0 0 0 6px color-mix(in srgb, var(--color-accent) 25%, transparent);
	}
	.road a {
		display: grid;
		gap: var(--space-1);
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-sm);
		background: var(--color-bg);
		text-decoration: none;
		transition: transform var(--motion-fast) var(--ease);
	}
	.road a:hover {
		transform: scale(1.04);
	}
	.road a:hover .stop-title {
		color: var(--color-accent);
	}
	.stop-title {
		font-size: var(--text-xl);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
		line-height: 1.2;
	}

	/* The facts, as tiles laid down a little crooked. Touch one and it straightens. */
	.tiles {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: var(--space-6);
		margin-top: var(--space-7);
		list-style: none;
	}
	.tiles li {
		display: grid;
		grid-column: span 2;
		align-content: start;
		gap: var(--space-3);
		padding: var(--space-5);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		box-shadow: 0 10px 30px -18px rgb(0 0 0 / 0.35);
		transform: rotate(var(--r, -1.2deg));
		transition:
			transform var(--motion-slow) cubic-bezier(0.3, 1.6, 0.5, 1),
			box-shadow var(--motion-slow) var(--ease);
	}
	.tiles li:nth-child(2) {
		--r: 1.4deg;
	}
	.tiles li:nth-child(3) {
		--r: -0.6deg;
	}
	.tiles li:nth-child(4) {
		--r: 0.9deg;
		grid-column: span 3;
	}
	.tiles li:nth-child(5) {
		--r: -1.6deg;
		grid-column: span 3;
	}
	.tiles li:hover {
		transform: rotate(0) translateY(-6px);
		box-shadow: 0 20px 40px -18px rgb(0 0 0 / 0.4);
	}
	.tiles .meta {
		color: var(--color-accent);
	}
	.figure {
		font-size: clamp(2rem, 1.3rem + 2vw, 3rem);
		font-weight: var(--weight-display);
		line-height: 1;
		letter-spacing: var(--tracking-display);
		font-variant-numeric: tabular-nums;
	}
	.tiles p {
		font-size: var(--text-md);
		line-height: var(--leading-body);
	}
	.tiles a {
		text-decoration-color: var(--color-accent);
	}

	.panel {
		background: var(--color-panel);
		color: var(--color-on-panel);
	}
	.panel-inner {
		padding-block: var(--section-y);
	}
	.beliefs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-7) var(--space-8);
		margin-top: var(--space-7);
		list-style: none;
	}
	/* Hollow numbers that fill in when you hover their belief. */
	.big-num {
		display: block;
		font-size: 5rem;
		font-weight: var(--weight-display);
		line-height: 0.9;
		color: transparent;
		-webkit-text-stroke: 2px var(--color-panel-accent);
		transition: color var(--motion-slow) var(--ease);
	}
	.beliefs li:hover .big-num {
		color: var(--color-panel-accent);
	}
	.beliefs h3 {
		margin-top: var(--space-4);
		font-size: var(--text-xl);
		line-height: var(--leading-heading);
		letter-spacing: var(--tracking-heading);
	}
	.beliefs p {
		margin-top: var(--space-3);
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}

	/* Four chunky doors that hop when you point at them. */
	.more {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-4);
		margin-top: var(--space-6);
		list-style: none;
	}
	.more a {
		display: grid;
		gap: var(--space-2);
		height: 100%;
		padding: var(--space-5);
		border: 2px solid var(--color-text);
		border-radius: var(--radius-md);
		text-decoration: none;
		box-shadow: 4px 4px 0 var(--color-text);
		transition:
			transform var(--motion-fast) var(--ease),
			box-shadow var(--motion-fast) var(--ease),
			background var(--motion-fast) var(--ease);
	}
	.more a:hover {
		background: var(--color-accent);
		color: var(--color-primary-contrast);
		transform: translate(-2px, -3px);
		box-shadow: 6px 7px 0 var(--color-text);
	}
	.more a:active {
		transform: translate(2px, 2px);
		box-shadow: 1px 1px 0 var(--color-text);
	}
	.more-name {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: var(--text-xl);
		font-weight: var(--weight-display);
	}
	.more-text {
		font-size: var(--text-md);
		line-height: 1.5;
	}

	.game {
		padding-top: 0;
	}
	.game h2 {
		margin-bottom: var(--space-3);
		color: var(--color-muted);
	}

	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-6) var(--space-8);
		align-items: end;
		padding-block: var(--space-7) var(--section-y);
		border-top: 1px solid var(--color-border);
	}

	@media (prefers-reduced-motion: reduce) {
		.name path,
		mark {
			animation: none;
		}
	}

	@media (max-width: 820px) {
		.hero {
			grid-template-columns: 1fr;
			padding-top: var(--space-6);
		}
		.photo {
			grid-row: 1;
			width: min(100%, 300px);
			justify-self: center;
		}
		.road ol {
			grid-auto-rows: 7.5rem;
		}
		.road li {
			padding-left: calc(12% + 1.25rem);
		}
		.road li.right {
			padding-right: calc(12% + 1.25rem);
		}
		.stop-title {
			font-size: var(--text-lg);
		}
		.tiles {
			grid-template-columns: 1fr;
		}
		.tiles li,
		.tiles li:nth-child(4),
		.tiles li:nth-child(5) {
			grid-column: auto;
		}
		.beliefs,
		.more {
			grid-template-columns: 1fr;
		}
		.closing {
			grid-template-columns: 1fr;
			justify-items: start;
		}
	}
</style>

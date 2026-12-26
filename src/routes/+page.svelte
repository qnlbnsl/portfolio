<script>
	import { onMount } from 'svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { site } from '$lib/site.js';
	import PlayDoor from '$lib/components/home/PlayDoor.svelte';
	import SplitFlap from '$lib/components/variants/SplitFlap.svelte';
	import YearByYear from '$lib/components/variants/YearByYear.svelte';
	import { reducedMotion } from '$lib/utils/inview.js';
	import {
		titles,
		captions,
		intro,
		jobs,
		proof,
		team,
		beliefs,
		more,
		closing,
		started,
		duties,
		yearBeats
	} from '$lib/data/home.js';

	// Home: the mix of the instrument panel and the playful story (it began
	// as /variants/mix). One rule decides which style each part takes:
	// anything that shows data or status is the instrument panel (status bar,
	// the title board, the proof board, the cursor); anything about me as a
	// person is the playful story (the squiggle, the photo, the highlighter,
	// the beliefs, the doors, the game). The seven jobs are told year by year.

	let { data } = $props();

	// The title board shows today's title on the server, then runs through them all.
	const last = titles.length - 1;
	let index = $state(last);
	function next() {
		if (index < last) setTimeout(() => (index += 1), 1500);
	}

	// How long I've been at Immertec, ticking.
	let clock = $state('');
	function tickClock() {
		const s = Math.floor((Date.now() - started.getTime()) / 1000);
		const y = Math.floor(s / (365.25 * 86400));
		const d = Math.floor((s - y * 365.25 * 86400) / 86400);
		const rest = s % 86400;
		const two = (/** @type {number} */ n) => String(n).padStart(2, '0');
		clock = `${y}Y ${String(d).padStart(3, '0')}D ${two(Math.floor(rest / 3600))}:${two(Math.floor((rest % 3600) / 60))}:${two(rest % 60)}`;
	}

	// The line under the photo, at random on each visit. Picked in the browser,
	// because the page is built once and would otherwise always say the same thing.
	let caption = $state('');

	onMount(() => {
		caption = captions[Math.floor(Math.random() * captions.length)];
		tickClock();
		const timer = setInterval(tickClock, 1000);
		if (!reducedMotion()) index = 0;
		return () => clearInterval(timer);
	});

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

	const board = [...proof, { ...team, text: '' }];
	const pad = (/** @type {number} */ n) => String(n).padStart(2, '0');
</script>

<Seo description={site.description} />

<div class="status">
	<div class="container status-inner meta">
		<span>KB-01 · Kunal Bansal</span>
		<span class="live"><span class="led" aria-hidden="true"></span>At Immertec since Dec 2018</span>
		<span class="clock" aria-label="Time at Immertec">{clock || '—'}</span>
	</div>
</div>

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
		<div class="title-board">
			<p class="meta">Right now my job title says</p>
			<SplitFlap text={titles[index]} cells={25} now tick={16} onsettle={next} />
		</div>
		<div class="intro">
			<p>{intro.titles}</p>
			<p class="jack">{intro.jack[0]}<s>{intro.jack[1]}</s>{intro.jack[2]}</p>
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
		<figcaption>
			{#if caption}<span>{caption}</span>{/if}
			<noscript>{captions[0]}</noscript>
		</figcaption>
	</figure>
</section>

<section class="container section rule-top" aria-labelledby="jobs-title">
	<p class="meta index">01 / 04</p>
	<h2 class="heading" id="jobs-title">{jobs.title}</h2>
	<div class="body">
		{#each jobs.story as paragraph, i (i)}
			<p>{paragraph}</p>
		{/each}
	</div>

	<YearByYear steps={data.years} {duties} beats={yearBeats} href={(id) => `/experience#${id}`} />
</section>

<section class="panel" aria-labelledby="proof-title">
	<div class="container panel-inner">
		<p class="meta index">02 / 04</p>
		<h2 class="heading" id="proof-title">What that looks like.</h2>
		<ol class="departures">
			<li class="head meta" aria-hidden="true">
				<span>Line</span><span>Reading</span><span>Detail</span>
			</li>
			{#each board as row, i (row.label)}
				<li>
					<span class="meta line">{pad(i + 1)} {row.label}</span>
					<span class="reading"><SplitFlap text={row.figure} cells={13} /></span>
					{#if row.text}
						<p>{row.text}</p>
					{:else}
						<p>
							Our engineering team peaked at eleven people. Today it’s me and twenty or thirty AI
							agents, and every agent’s work is tested and reviewed by another in
							<a href={team.href}>LGTM Studio</a>, which I built.
						</p>
					{/if}
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="container section" aria-labelledby="beliefs-title">
	<p class="meta index">03 / 04</p>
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
</section>

<section class="container section rule-top" aria-labelledby="more-title">
	<p class="meta index">04 / 04</p>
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
	<h2 class="meta" id="game-title">Psst. Need a break? Play Kunal’s life simulator.</h2>
	<PlayDoor />
</section>

<section class="container closing" aria-labelledby="talk-title">
	<h2 class="heading" id="talk-title">
		<span class="prompt meta" aria-hidden="true">&gt;</span>
		{closing}<span class="cursor" aria-hidden="true"></span>
	</h2>
	<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
</section>

<style>
	/* ---- Instrument: the status line ---- */
	.status {
		border-bottom: 1px solid var(--color-border);
	}
	.status-inner {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-6);
		justify-content: space-between;
		padding-block: var(--space-3);
		color: var(--color-muted);
	}
	.live {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}
	.clock {
		color: var(--color-text);
		font-variant-numeric: tabular-nums;
	}
	.led {
		display: inline-block;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--color-accent);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 25%, transparent);
		animation: blink 1.6s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0.25;
		}
	}

	/* ---- The opening ---- */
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
	/* Playful: the full stop stays with the name, and a squiggle draws under it. */
	.nowrap {
		white-space: nowrap;
	}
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
	/* Instrument: the job title on a departures board. */
	.title-board {
		display: grid;
		gap: var(--space-2);
		margin-top: var(--space-6);
		font-size: clamp(0.875rem, 0.6rem + 1.1vw, 1.375rem);
	}
	.title-board .meta {
		font-size: var(--text-xs);
		color: var(--color-muted);
	}
	.intro {
		display: grid;
		gap: var(--space-4);
		max-width: 40rem;
		margin-top: var(--space-6);
		font-size: var(--text-lg);
		line-height: 1.55;
	}
	/* Playful: the old saying, with its insult crossed out in red. */
	.jack {
		font-size: var(--text-xl);
		font-weight: var(--weight-display);
		line-height: 1.35;
		letter-spacing: var(--tracking-heading);
	}
	s {
		text-decoration: none;
		color: var(--color-muted);
		background: linear-gradient(var(--color-accent), var(--color-accent)) 0 58% / 100% 3px no-repeat;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
		animation: strike 600ms var(--ease) 600ms both;
	}
	@keyframes strike {
		from {
			background-size: 0% 3px;
		}
	}
	/* Playful: a highlighter pass over the thesis. */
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
		padding-top: var(--space-5);
		border-top: 1px solid var(--color-border);
	}
	.cta p {
		flex: 1 1 18rem;
		font-size: var(--text-lg);
		font-weight: var(--weight-medium);
		line-height: 1.45;
	}
	/* Playful: the portrait as a taped-down print that leans toward the pointer. */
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
		display: grid;
		align-content: center;
		/* Room for the longest line, so the card keeps its size when one is picked. */
		min-height: calc(2lh + var(--space-3) + var(--space-4));
		padding: var(--space-3) 0 var(--space-4);
		color: #1b2230;
		font-size: var(--text-lg);
		font-style: italic;
		text-align: center;
		text-wrap: balance;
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

	/* Instrument: numbered sections. */
	.index {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.body {
		display: grid;
		gap: var(--space-4);
		max-width: var(--measure);
		margin-top: var(--space-5);
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}

	/* ---- Instrument: the proof as a departures board, the one dark panel ---- */
	.panel {
		background: var(--color-panel);
		color: var(--color-on-panel);
		--flap-bg: #151b27;
		--flap-ink: #f7f8f9;
	}
	.panel .index {
		color: var(--color-panel-accent);
	}
	.panel-inner {
		padding-block: var(--section-y);
	}
	/* One grid for the whole board, shared by every row, so the columns line up. */
	.departures {
		display: grid;
		grid-template-columns: 11rem auto minmax(0, 1fr);
		margin-top: var(--space-7);
		list-style: none;
	}
	.departures li {
		display: grid;
		grid-column: 1 / -1;
		grid-template-columns: subgrid;
		gap: var(--space-3) var(--space-6);
		align-items: center;
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-panel-border);
	}
	.departures .head {
		padding-block: 0 var(--space-3);
		color: var(--color-panel-muted);
	}
	.line {
		color: var(--color-panel-accent);
	}
	.reading {
		font-size: clamp(1.25rem, 0.9rem + 1.2vw, 2rem);
	}
	.departures p {
		font-size: var(--text-md);
		line-height: var(--leading-body);
		color: var(--color-panel-muted);
	}
	.departures a {
		color: var(--color-on-panel);
		text-decoration-color: var(--color-panel-accent);
	}

	/* ---- Playful: hollow numbers that fill in when you hover their belief ---- */
	.beliefs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-7) var(--space-8);
		margin-top: var(--space-7);
		list-style: none;
	}
	.big-num {
		display: block;
		font-size: 5rem;
		font-weight: var(--weight-display);
		line-height: 0.9;
		color: transparent;
		-webkit-text-stroke: 2px var(--color-accent);
		transition: color var(--motion-slow) var(--ease);
	}
	.beliefs li:hover .big-num {
		color: var(--color-accent);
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

	/* ---- Playful: four chunky doors that hop when you point at them ---- */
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

	/* ---- Instrument: the close, with a prompt and a blinking cursor ---- */
	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-6) var(--space-8);
		align-items: end;
		padding-block: var(--space-7) var(--section-y);
		border-top: 1px solid var(--color-border);
	}
	.prompt {
		margin-right: var(--space-2);
		font-size: 0.8em;
		color: var(--color-accent);
	}
	.cursor {
		display: inline-block;
		width: 0.5em;
		height: 1em;
		margin-left: 0.15em;
		vertical-align: -0.12em;
		background: var(--color-accent);
		animation: blink 1.1s steps(1) infinite;
	}

	@media (prefers-reduced-motion: reduce) {
		.led,
		.cursor,
		.name path,
		mark,
		s {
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
		.photo figcaption {
			min-height: calc(3lh + var(--space-3) + var(--space-4));
		}
		.departures {
			grid-template-columns: minmax(0, 1fr);
		}
		.departures .head {
			display: none;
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

<script>
	import { onMount } from 'svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import RoleChart from '$lib/components/home/RoleChart.svelte';
	import SplitFlap from '$lib/components/variants/SplitFlap.svelte';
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
		closing,
		started
	} from '$lib/data/home.js';

	// Variant A, "instrument panel": the page reads like the console of a
	// system that's running. Departures-board figures, mono labels, a live
	// clock and a camera viewfinder around the portrait.

	let { data } = $props();

	// The board shows today's title on the server, then runs through them all.
	const last = titles.length - 1;
	let index = $state(last);
	function next() {
		if (index < last) setTimeout(() => (index += 1), 1500);
	}

	// How long I've been at Immertec, ticking.
	let clock = $state('');
	function tickClock() {
		const ms = Date.now() - started.getTime();
		const s = Math.floor(ms / 1000);
		const y = Math.floor(s / (365.25 * 86400));
		const d = Math.floor((s - y * 365.25 * 86400) / 86400);
		const rest = s % 86400;
		const two = (/** @type {number} */ n) => String(n).padStart(2, '0');
		clock = `${y}Y ${String(d).padStart(3, '0')}D ${two(Math.floor(rest / 3600))}:${two(Math.floor((rest % 3600) / 60))}:${two(rest % 60)}`;
	}

	onMount(() => {
		tickClock();
		const timer = setInterval(tickClock, 1000);
		if (!reducedMotion()) index = 0;
		return () => clearInterval(timer);
	});

	const board = [...proof.map((p) => ({ ...p, href: '' })), { ...team, text: '', href: team.href }];
	const pad = (/** @type {number} */ n) => String(n).padStart(2, '0');
</script>

<Seo title="Home — instrument panel" description="Design variant of the home page." noindex />

<VariantBar />

<div class="status">
	<div class="container status-inner meta">
		<span>KB-01 · Kunal Bansal</span>
		<span class="live"><span class="led" aria-hidden="true"></span>At Immertec since Dec 2018</span>
		<span class="clock" aria-label="Time at Immertec">{clock || '—'}</span>
	</div>
</div>

<section class="hero container" aria-labelledby="hero-title">
	<div class="hero-copy">
		<h1 id="hero-title">{intro.greeting}</h1>
		<div class="title-board">
			<p class="meta">Right now my job title says</p>
			<SplitFlap text={titles[index]} cells={25} now onsettle={next} />
		</div>
		<div class="intro">
			<p>{intro.titles}</p>
			<p>{intro.notBest}</p>
			<p class="thesis">{intro.thesis}</p>
			<p>{intro.execute}</p>
		</div>
		<div class="cta">
			<p>{intro.cta}</p>
			<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
		</div>
	</div>
	<figure class="viewfinder">
		<picture>
			<source
				type="image/webp"
				srcset="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w, /images/portrait-1122.webp 1122w"
				sizes="(max-width: 820px) 100vw, 420px"
			/>
			<img
				src="/images/portrait-800.jpg"
				alt="Kunal Bansal, smiling, in a navy suit"
				width="800"
				height="1000"
				fetchpriority="high"
			/>
		</picture>
		<span class="corner tl" aria-hidden="true"></span>
		<span class="corner tr" aria-hidden="true"></span>
		<span class="corner bl" aria-hidden="true"></span>
		<span class="corner br" aria-hidden="true"></span>
		<figcaption class="meta">
			<span>CAM 01</span>
			<span class="rec"><span class="led" aria-hidden="true"></span>REC</span>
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
	<RoleChart timeline={data.timeline} label={years} href={(id) => `/experience#${id}`} />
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
							<a href={row.href}>LGTM Studio</a>, which I built.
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
				<span class="meta num"><span class="led" aria-hidden="true"></span>[{pad(i + 1)}]</span>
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
					<span class="meta path">{item.href}</span>
					<span class="more-name">{item.name}</span>
					<span class="more-text">{item.text}</span>
					<span class="arrow"><Icon name="arrow-right" size={20} /></span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section class="container closing" aria-labelledby="talk-title">
	<h2 class="heading" id="talk-title">
		<span class="prompt meta" aria-hidden="true">&gt;</span>
		{closing}<span class="cursor" aria-hidden="true"></span>
	</h2>
	<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
</section>

<style>
	/* The status line: a running system's header. */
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

	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 400px);
		gap: var(--space-7) var(--space-8);
		align-items: start;
		padding-block: var(--space-7) var(--section-y);
	}
	h1 {
		font-size: var(--text-hero);
		line-height: 1;
		letter-spacing: var(--tracking-display);
	}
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
	.thesis {
		margin-block: var(--space-2);
		padding: var(--space-4) var(--space-5);
		border: 1px solid var(--color-border-strong);
		border-radius: var(--radius-sm);
		font-size: var(--text-2xl);
		font-weight: var(--weight-display);
		line-height: var(--leading-heading);
		letter-spacing: var(--tracking-heading);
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

	/* The portrait, seen through a camera: corner marks and a REC light. */
	.viewfinder {
		position: relative;
		margin: 0;
		aspect-ratio: 4 / 5;
		padding: var(--space-4);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
	}
	.viewfinder picture {
		display: block;
		height: 100%;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 4px;
	}
	.corner {
		position: absolute;
		width: 22px;
		height: 22px;
		border: 0 solid var(--color-accent);
	}
	.tl {
		top: 6px;
		left: 6px;
		border-width: 2px 0 0 2px;
	}
	.tr {
		top: 6px;
		right: 6px;
		border-width: 2px 2px 0 0;
	}
	.bl {
		bottom: 6px;
		left: 6px;
		border-width: 0 0 2px 2px;
	}
	.br {
		right: 6px;
		bottom: 6px;
		border-width: 0 2px 2px 0;
	}
	figcaption {
		position: absolute;
		inset: calc(var(--space-4) + var(--space-3)) calc(var(--space-4) + var(--space-3)) auto;
		display: flex;
		justify-content: space-between;
		color: #fff;
		text-shadow: 0 1px 3px rgb(0 0 0 / 0.6);
	}
	.rec {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}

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

	/* The proof, as a departures board. */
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

	.beliefs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-7) var(--space-8);
		margin-top: var(--space-7);
		list-style: none;
	}
	.beliefs li {
		padding-top: var(--space-4);
		border-top: 1px solid var(--color-border);
	}
	.num {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		color: var(--color-accent);
	}
	.num .led {
		animation: none;
	}
	.beliefs h3 {
		margin-top: var(--space-3);
		font-size: var(--text-xl);
		line-height: var(--leading-heading);
		letter-spacing: var(--tracking-heading);
	}
	.beliefs p {
		margin-top: var(--space-4);
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}

	/* Where to go next, as an index of paths. A scan line sweeps the row on hover. */
	.more {
		margin-top: var(--space-6);
		list-style: none;
		border-top: 1px solid var(--color-border-strong);
	}
	.more li {
		border-bottom: 1px solid var(--color-border);
	}
	.more a {
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template-columns: 9rem 12rem minmax(0, 1fr) auto;
		gap: var(--space-2) var(--space-5);
		align-items: center;
		padding: var(--space-4) var(--space-3);
		margin-inline: calc(-1 * var(--space-3));
		text-decoration: none;
	}
	.more a::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--color-wash);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform var(--motion-slow) var(--ease);
	}
	.more a:hover::before {
		transform: scaleX(1);
	}
	.path {
		color: var(--color-accent);
	}
	.more-name {
		font-size: var(--text-xl);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
	}
	.more-text {
		color: var(--color-muted);
		font-size: var(--text-md);
	}
	.arrow {
		display: grid;
		color: var(--color-muted);
		transition: transform var(--motion-fast) var(--ease);
	}
	.more a:hover .arrow {
		color: var(--color-accent);
		transform: translateX(4px);
	}

	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-6) var(--space-8);
		align-items: end;
		padding-block: var(--space-8) var(--section-y);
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
		.cursor {
			animation: none;
		}
	}

	@media (max-width: 820px) {
		.hero {
			grid-template-columns: 1fr;
			padding-top: var(--space-6);
		}
		.viewfinder {
			grid-row: 1;
			aspect-ratio: 5 / 4;
		}
		img {
			object-position: 50% 12%;
		}
		.departures {
			grid-template-columns: minmax(0, 1fr);
		}
		.departures .head {
			display: none;
		}
		.beliefs {
			grid-template-columns: 1fr;
		}
		.more a {
			grid-template-columns: minmax(0, 1fr) auto;
		}
		.path {
			grid-column: 1 / -1;
		}
		.more-text {
			grid-column: 1;
		}
		.more .arrow {
			grid-column: 2;
			grid-row: 2 / span 2;
		}
		.closing {
			grid-template-columns: 1fr;
			justify-items: start;
		}
	}
</style>

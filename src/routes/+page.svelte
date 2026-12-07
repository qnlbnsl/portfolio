<script>
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Count from '$lib/components/home/Count.svelte';
	import RoleChart from '$lib/components/home/RoleChart.svelte';
	import TitleRoll from '$lib/components/home/TitleRoll.svelte';
	import { site } from '$lib/site.js';
	import { inview } from '$lib/utils/inview.js';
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

	// Home answers "who am I, and why am I the one?" The words live in
	// $lib/data/home.js so the design variants say exactly the same thing.

	let { data } = $props();
</script>

<Seo description={site.description} />

<section class="hero container" aria-labelledby="hero-title">
	<div class="hero-copy">
		<h1 id="hero-title">{intro.greeting}</h1>
		<div class="intro">
			<p>
				Right now my job title says <TitleRoll {titles} /><br />
				{intro.titles}
			</p>
			<p>{intro.notBest}</p>
			<p class="thesis">{intro.thesis}</p>
			<p>{intro.execute}</p>
		</div>
		<div class="cta">
			<p>{intro.cta}</p>
			<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
		</div>
	</div>
	<figure>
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
	</figure>
</section>

<section class="container section rule-top" aria-labelledby="jobs-title">
	<h2 class="heading" id="jobs-title">{jobs.title}</h2>
	<div class="body">
		{#each jobs.story as paragraph, i (i)}
			<p>{paragraph}</p>
		{/each}
	</div>

	<RoleChart timeline={data.timeline} label={years} href={(id) => `/experience#${id}`} />
</section>

<section class="container section rule-top" aria-labelledby="proof-title">
	<h2 class="heading" id="proof-title">What that looks like.</h2>
	<ul class="stats">
		{#each proof as item (item.label)}
			<li>
				<span class="meta">{item.label}</span>
				{#if item.count}
					<strong class="figure"><Count {...item.count} /></strong>
				{:else}
					<strong class="figure stamp" use:inview>{item.figure}</strong>
				{/if}
				<p>{item.text}</p>
			</li>
		{/each}
		<li>
			<span class="meta">{team.label}</span>
			<div class="team" use:inview>
				<strong class="figure">{team.figure}</strong>
				<span class="dots" aria-hidden="true">
					{#each Array.from({ length: 11 }, (_, i) => i) as i (i)}
						<span class="dot" style="--n: {i}"></span>
					{/each}
				</span>
			</div>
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
					<span class="meta num">{String(i + 1).padStart(2, '0')}</span>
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
					<span class="more-name">{item.name}</span>
					<span class="more-text">{item.text}</span>
					<span class="arrow"><Icon name="arrow-right" size={20} /></span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section class="container closing" aria-labelledby="talk-title">
	<h2 class="heading" id="talk-title">{closing}</h2>
	<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
</section>

<style>
	/* The opening: who I am on the left, the portrait on the right, both
	   starting at the same line. */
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
		animation: rise var(--motion-enter) var(--ease) both;
	}
	.intro {
		display: grid;
		gap: var(--space-4);
		max-width: 40rem;
		margin-top: var(--space-6);
		font-size: var(--text-lg);
		line-height: 1.55;
	}
	/* The one sentence the whole page argues for. */
	.thesis {
		margin-block: var(--space-2);
		padding-left: var(--space-5);
		border-left: 3px solid var(--color-accent);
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
		border-top: 1px solid var(--color-border-strong);
	}
	.cta p {
		flex: 1 1 18rem;
		font-size: var(--text-lg);
		font-weight: var(--weight-medium);
		line-height: 1.45;
	}
	figure {
		margin: 0;
		aspect-ratio: 4 / 5;
		overflow: hidden;
		border-radius: var(--radius-lg);
		background: var(--color-wash);
		animation: rise var(--motion-enter) var(--ease) 120ms both;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Seven jobs: the story, then every role as a bar on one axis of years,
	   so the overlap, the "running at the same time", is visible. */
	.body {
		display: grid;
		gap: var(--space-4);
		max-width: var(--measure);
		margin-top: var(--space-5);
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}
	/* Proof: each fact leads with its figure. Five facts on a six-column grid:
	   three across, then two halves. */
	.stats {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: var(--space-7) var(--space-6);
		margin-top: var(--space-7);
		list-style: none;
	}
	.stats li {
		display: grid;
		grid-column: span 2;
		align-content: start;
		gap: var(--space-3);
		padding-top: var(--space-4);
		border-top: 1px solid var(--color-border-strong);
	}
	.stats li:nth-child(n + 4) {
		grid-column: span 3;
	}
	.stats .meta {
		color: var(--color-accent);
	}
	.figure {
		font-size: clamp(2rem, 1.3rem + 2vw, 3rem);
		font-weight: var(--weight-display);
		line-height: 1;
		letter-spacing: var(--tracking-display);
		font-variant-numeric: tabular-nums;
	}
	.stats p {
		max-width: var(--measure);
		font-size: var(--text-md);
		line-height: var(--leading-body);
	}
	.stats a {
		text-decoration-color: var(--color-accent);
		text-underline-offset: 0.2em;
	}

	/* SOC 2 lands like a stamp on a form. */
	:global(.armed).stamp {
		opacity: 0;
		transform: scale(1.8) rotate(-6deg);
	}
	:global(.armed.in).stamp {
		opacity: 1;
		transform: rotate(-2deg);
		transition:
			opacity 180ms ease-in,
			transform 420ms cubic-bezier(0.2, 1.6, 0.4, 1);
	}
	.stamp {
		display: inline-block;
		justify-self: start;
		transform-origin: 30% 60%;
		color: var(--color-accent);
	}

	/* Eleven engineers become one: ten dots fall away, one stays, in red. */
	.team {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3) var(--space-5);
	}
	.dots {
		display: flex;
		gap: 6px;
	}
	.dot {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: var(--color-text);
		opacity: 0.18;
	}
	/* Five in QA, three on the frontend, three on the backend. */
	.dot:nth-child(5),
	.dot:nth-child(8) {
		margin-right: 8px;
	}
	.dot:first-child {
		background: var(--color-accent);
		opacity: 1;
	}
	:global(.armed) .dot {
		opacity: 1;
	}
	:global(.armed.in) .dot:not(:first-child) {
		opacity: 0.18;
		transform: translateY(10px) scale(0.6);
		transition:
			opacity 500ms var(--ease) calc(400ms + var(--n) * 90ms),
			transform 500ms var(--ease) calc(400ms + var(--n) * 90ms);
	}
	:global(.armed.in) .dot:first-child {
		animation: pulse 900ms var(--ease) 1500ms both;
	}
	@keyframes pulse {
		50% {
			transform: scale(1.5);
		}
	}

	/* Beliefs: the one inverted surface on the page. */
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
	.beliefs li {
		padding-top: var(--space-4);
		border-top: 1px solid var(--color-panel-accent);
	}
	.num {
		color: var(--color-panel-accent);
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

	/* Where to go next: four doors side by side. */
	.more {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		margin-top: var(--space-6);
		list-style: none;
		border-top: 1px solid var(--color-border-strong);
	}
	.more li + li {
		border-left: 1px solid var(--color-border);
	}
	.more a {
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template-rows: auto 1fr auto;
		gap: var(--space-3);
		height: 100%;
		padding: var(--space-5) var(--space-5) var(--space-4);
		text-decoration: none;
	}
	/* A wash rises behind a door on hover. */
	.more a::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--color-wash);
		transform: scaleY(0);
		transform-origin: bottom;
		transition: transform var(--motion-slow) var(--ease);
	}
	.more a:hover::before {
		transform: scaleY(1);
	}
	.more-name {
		font-size: var(--text-2xl);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
	}
	.more-text {
		font-size: var(--text-md);
		line-height: 1.5;
		color: var(--color-muted);
	}
	.arrow {
		display: grid;
		color: var(--color-muted);
		transition: transform var(--motion-fast) var(--ease);
	}
	.more a:hover .more-name,
	.more a:hover .arrow {
		color: var(--color-accent);
	}
	.more a:hover .arrow {
		transform: translateX(4px);
	}

	/* The close: the ask, with its button at the end of the line. */
	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-6) var(--space-8);
		align-items: end;
		padding-block: var(--space-8) var(--section-y);
		border-top: 1px solid var(--color-border);
	}
	.closing h2 {
		max-width: 24ch;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(18px);
		}
	}

	@media (max-width: 820px) {
		.hero {
			grid-template-columns: 1fr;
			padding-top: var(--space-6);
		}
		/* On a phone the portrait is a wide crop of the face, above the words. */
		figure {
			grid-row: 1;
			aspect-ratio: 5 / 4;
		}
		img {
			object-position: 50% 12%;
		}
		.thesis {
			padding-left: var(--space-4);
		}
		.stats {
			grid-template-columns: 1fr;
			gap: var(--space-6);
		}
		.stats li,
		.stats li:nth-child(n + 4) {
			grid-column: auto;
		}
		.beliefs {
			grid-template-columns: 1fr;
		}
		.more {
			grid-template-columns: 1fr;
		}
		.more li + li {
			border-left: 0;
		}
		.more li {
			border-bottom: 1px solid var(--color-border);
		}
		.more a {
			grid-template-columns: minmax(0, 1fr) auto;
			grid-template-rows: auto;
			padding-inline: var(--space-3);
			margin-inline: calc(-1 * var(--space-3));
		}
		.more-text {
			grid-column: 1;
		}
		.more .arrow {
			grid-column: 2;
			grid-row: 1 / span 2;
			align-self: center;
		}
		.closing {
			grid-template-columns: 1fr;
			justify-items: start;
		}
	}
</style>

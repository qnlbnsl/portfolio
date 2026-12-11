<script>
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Count from '$lib/components/home/Count.svelte';
	import TitleRoll from '$lib/components/home/TitleRoll.svelte';
	import VariantBar from '$lib/components/variants/VariantBar.svelte';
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

	// Variant B, "editorial": the page reads like a magazine profile. Big
	// serif type, a drop cap, a pull quote that inks in as you scroll, the
	// roles as "the road so far" with a red line that draws down the page,
	// and a contents list with dotted leaders.

	let { data } = $props();
	// Oldest first: the road so far runs down the page.
	const road = $derived(data.timeline.rows);
	const roman = ['I', 'II', 'III', 'IV'];
</script>

<Seo title="Home — editorial" description="Design variant of the home page." noindex />

<VariantBar />

<div class="ed">
	<header class="container masthead meta">
		<span>Kunal Bansal</span>
		<span>A profile</span>
		<span>Issue 01</span>
	</header>

	<section class="container hero" aria-labelledby="hero-title">
		<h1 id="hero-title">
			<span>Hi. I’m Kunal.</span>
			<em>Welcome.</em>
		</h1>

		<div class="spread">
			<figure>
				<picture>
					<source
						type="image/webp"
						srcset="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w, /images/portrait-1122.webp 1122w"
						sizes="(max-width: 820px) 100vw, 360px"
					/>
					<img
						src="/images/portrait-800.jpg"
						alt="Kunal Bansal, smiling, in a navy suit"
						width="800"
						height="1000"
						fetchpriority="high"
					/>
				</picture>
				<figcaption class="meta">Fig. 1 — Kunal Bansal.</figcaption>
			</figure>

			<div class="column">
				<p class="dropcap">
					Right now my job title says <TitleRoll {titles} /><br />
					{intro.titles}
				</p>
				<p>{intro.notBest}</p>
				<p>{intro.execute}</p>
				<div class="cta">
					<p>{intro.cta}</p>
					<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
				</div>
			</div>
		</div>
	</section>

	<!-- The one sentence the page argues for, inked in as it scrolls past. -->
	<section class="container pull" aria-label="The short version">
		<blockquote>
			<p class="ink">{intro.thesis}</p>
		</blockquote>
	</section>

	<section class="container section" aria-labelledby="jobs-title">
		<p class="kicker meta">Chapter one</p>
		<h2 id="jobs-title">{jobs.title}</h2>
		<div class="column narrow">
			{#each jobs.story as paragraph, i (i)}
				<p>{paragraph}</p>
			{/each}
		</div>

		<ol class="road" aria-label="The road so far">
			{#each road as role (role.id)}
				<li class:current={role.current}>
					<span class="when">{years(role.period)}</span>
					<a href="/experience#{role.id}">{role.title}</a>
				</li>
			{/each}
		</ol>
	</section>

	<section class="container section" aria-labelledby="proof-title">
		<p class="kicker meta">Chapter two</p>
		<h2 id="proof-title">What that looks like.</h2>
		<dl class="figures">
			{#each proof as item (item.label)}
				<div>
					<dt class="meta">{item.label}</dt>
					<dd class="big">
						{#if item.count}<Count {...item.count} />{:else}<em>{item.figure}</em>{/if}
					</dd>
					<dd>{item.text}</dd>
				</div>
			{/each}
			<div>
				<dt class="meta">{team.label}</dt>
				<dd class="big">{team.figure}</dd>
				<dd>
					Our engineering team peaked at eleven people. Today it’s me and twenty or thirty AI
					agents, and every agent’s work is tested and reviewed by another in
					<a href={team.href}>LGTM Studio</a>, which I built.
				</dd>
			</div>
		</dl>
	</section>

	<section class="panel" aria-labelledby="beliefs-title">
		<div class="container panel-inner">
			<p class="kicker meta">Chapter three</p>
			<h2 id="beliefs-title">What I believe.</h2>
			<ol class="beliefs">
				{#each beliefs as belief, i (belief.title)}
					<li>
						<span class="numeral" aria-hidden="true">{roman[i]}</span>
						<div>
							<h3>{belief.title}</h3>
							<p>{belief.text}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="container section" aria-labelledby="more-title">
		<p class="kicker meta">Also in this issue</p>
		<h2 id="more-title">If you want more.</h2>
		<ol class="contents">
			{#each more as item, i (item.href)}
				<li>
					<a href={item.href}>
						<span class="c-name">{item.name}</span>
						<span class="leader" aria-hidden="true"></span>
						<span class="c-num meta">{String(i + 2).padStart(2, '0')}</span>
						<span class="c-text">{item.text}</span>
					</a>
				</li>
			{/each}
		</ol>
	</section>

	<section class="container closing" aria-labelledby="talk-title">
		<h2 id="talk-title"><em>{closing}</em></h2>
		<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
	</section>
</div>

<style>
	.ed {
		--serif: 'Iowan Old Style', 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
	}
	.ed h1,
	.ed h2,
	.ed h3,
	.big,
	.numeral,
	.c-name,
	.when,
	blockquote {
		font-family: var(--serif);
		font-weight: 400;
	}
	em {
		font-style: italic;
		color: var(--color-accent);
	}

	.masthead {
		display: flex;
		justify-content: space-between;
		gap: var(--space-4);
		padding-block: var(--space-4) var(--space-3);
		border-bottom: 3px double var(--color-text);
		color: var(--color-muted);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	/* The name, set as big as the page allows. */
	.hero {
		padding-block: var(--space-7) var(--space-8);
	}
	h1 {
		display: grid;
		font-size: clamp(3.25rem, 0.8rem + 9.6vw, 9.5rem);
		line-height: 0.92;
		letter-spacing: -0.035em;
	}
	h1 em {
		justify-self: end;
	}

	.spread {
		display: grid;
		grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
		gap: var(--space-8);
		margin-top: var(--space-8);
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-text);
	}
	figure {
		margin: 0;
	}
	img {
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		filter: grayscale(0.2) contrast(1.05);
	}
	figcaption {
		margin-top: var(--space-3);
		color: var(--color-muted);
	}
	.column {
		display: grid;
		align-content: start;
		gap: var(--space-4);
		max-width: 38rem;
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}
	.column.narrow {
		margin-top: var(--space-5);
	}
	.dropcap::first-letter {
		float: left;
		margin: 0.06em 0.1em 0 0;
		font-family: var(--serif);
		font-size: 4.4em;
		line-height: 0.8;
		color: var(--color-accent);
	}
	.cta {
		display: grid;
		gap: var(--space-4);
		justify-items: start;
		margin-top: var(--space-4);
		padding-top: var(--space-5);
		border-top: 1px solid var(--color-border);
	}
	.cta p {
		font-weight: var(--weight-medium);
	}

	/* The pull quote. Where the browser can tie animation to scrolling, the
	   words start pale and fill with ink as they pass; elsewhere they're inked. */
	.pull {
		padding-block: var(--space-8);
		border-block: 1px solid var(--color-text);
	}
	blockquote {
		margin: 0;
		font-size: clamp(2rem, 1rem + 4vw, 4.25rem);
		line-height: 1.08;
		letter-spacing: -0.02em;
	}
	blockquote::before {
		content: '“';
		display: block;
		height: 0.55em;
		color: var(--color-accent);
		font-size: 1.6em;
		line-height: 1;
	}
	@supports (animation-timeline: view()) {
		.ink {
			background: linear-gradient(to right, var(--color-text) 50%, var(--color-border) 50%) 100% 0 /
				200% 100% no-repeat;
			-webkit-background-clip: text;
			background-clip: text;
			color: transparent;
			animation: ink linear both;
			animation-timeline: view();
			animation-range: entry 40% cover 55%;
		}
		@keyframes ink {
			to {
				background-position: 0 0;
			}
		}
	}

	.kicker {
		color: var(--color-accent);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	h2 {
		margin-top: var(--space-2);
		font-size: clamp(2.25rem, 1.2rem + 3.4vw, 4rem);
		line-height: 1.02;
		letter-spacing: -0.025em;
	}

	/* The road so far: oldest first, a red line drawing down beside it. */
	.road {
		position: relative;
		margin-top: var(--space-7);
		padding-left: var(--space-6);
		list-style: none;
		border-left: 1px solid var(--color-border);
	}
	.road::before {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: -2px;
		width: 3px;
		background: var(--color-accent);
		transform-origin: top;
	}
	@supports (animation-timeline: view()) {
		.road::before {
			animation: draw linear both;
			animation-timeline: view();
			animation-range: entry 30% exit 60%;
		}
		@keyframes draw {
			from {
				transform: scaleY(0);
			}
		}
	}
	.road li {
		position: relative;
		display: grid;
		grid-template-columns: 12rem minmax(0, 1fr);
		gap: var(--space-2) var(--space-6);
		align-items: baseline;
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-border);
	}
	.road li::before {
		content: '';
		position: absolute;
		top: calc(var(--space-4) + 0.6em);
		left: calc(-1 * var(--space-6) - 6px);
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--color-bg);
		border: 2px solid var(--color-accent);
	}
	.road li.current::before {
		background: var(--color-accent);
	}
	.when {
		font-size: var(--text-xl);
		font-style: italic;
		color: var(--color-muted);
	}
	.road a {
		font-size: var(--text-2xl);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
		text-decoration: none;
	}
	.road a:hover {
		color: var(--color-accent);
	}

	/* The figures, set like a magazine's numbers page. */
	.figures {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 var(--space-8);
		margin-top: var(--space-7);
	}
	.figures dd {
		margin: 0;
	}
	.figures > div {
		display: grid;
		align-content: start;
		gap: var(--space-2);
		padding-block: var(--space-5);
		border-top: 1px solid var(--color-text);
	}
	.figures > div:last-child {
		grid-column: 1 / -1;
	}
	.figures dt {
		color: var(--color-accent);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	.big {
		font-size: clamp(3rem, 1.6rem + 4.4vw, 5.5rem);
		line-height: 1;
		letter-spacing: -0.03em;
		font-variant-numeric: lining-nums tabular-nums;
	}
	.figures dd:not(.big) {
		max-width: var(--measure);
		font-size: var(--text-md);
		line-height: var(--leading-body);
	}
	.figures a {
		text-decoration-color: var(--color-accent);
	}

	.panel {
		background: var(--color-panel);
		color: var(--color-on-panel);
	}
	.panel .kicker {
		color: var(--color-panel-accent);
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
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr);
		gap: var(--space-4);
		padding-top: var(--space-5);
		border-top: 1px solid var(--color-panel-border);
	}
	.numeral {
		font-size: 3rem;
		font-style: italic;
		line-height: 0.9;
		color: var(--color-panel-accent);
	}
	.beliefs h3 {
		font-size: var(--text-2xl);
		line-height: var(--leading-heading);
	}
	.beliefs p {
		margin-top: var(--space-3);
		font-size: var(--text-read);
		line-height: var(--leading-body);
		color: var(--color-panel-muted);
	}

	/* Contents, with dotted leaders out to the number. */
	.contents {
		margin-top: var(--space-6);
		list-style: none;
		border-top: 1px solid var(--color-text);
	}
	.contents a {
		display: grid;
		grid-template-columns: auto minmax(2rem, 1fr) auto;
		gap: var(--space-1) var(--space-4);
		align-items: baseline;
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-border);
		text-decoration: none;
	}
	.c-name {
		font-size: var(--text-3xl);
		transition: color var(--motion-fast) var(--ease);
	}
	.leader {
		border-bottom: 2px dotted var(--color-muted);
		transform: translateY(-0.3em);
	}
	.c-num {
		color: var(--color-accent);
	}
	.c-text {
		grid-column: 1 / -1;
		color: var(--color-muted);
		font-size: var(--text-md);
	}
	.contents a:hover .c-name {
		color: var(--color-accent);
		font-style: italic;
	}

	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-6) var(--space-8);
		align-items: end;
		padding-block: var(--space-8) var(--section-y);
		border-top: 3px double var(--color-text);
	}
	.closing h2 {
		max-width: 22ch;
		font-size: var(--text-3xl);
	}

	@media (max-width: 820px) {
		.masthead span:nth-child(2) {
			display: none;
		}
		h1 em {
			justify-self: start;
		}
		.spread {
			grid-template-columns: 1fr;
			gap: var(--space-6);
			margin-top: var(--space-6);
		}
		img {
			aspect-ratio: 5 / 4;
			object-position: 50% 12%;
		}
		.road li {
			grid-template-columns: 1fr;
		}
		.figures,
		.beliefs {
			grid-template-columns: 1fr;
		}
		.beliefs li {
			grid-template-columns: 3rem minmax(0, 1fr);
		}
		.numeral {
			font-size: 2.25rem;
		}
		.closing {
			grid-template-columns: 1fr;
			justify-items: start;
		}
	}
</style>

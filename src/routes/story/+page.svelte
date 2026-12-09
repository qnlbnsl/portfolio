<script>
	import { onMount } from 'svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { beliefs, chapters, closing, opening } from '$lib/data/story.js';

	/**
	 * The long story, in chapters. Beside it on a computer is the list of
	 * chapters, and a small Logo turtle (it was a triangle, he insists) that
	 * draws a red line down the list as you read. On a phone the list goes,
	 * and each chapter carries its own place and years.
	 */

	const total = chapters.length;
	const pad = (/** @type {number} */ n) => String(n).padStart(2, '0');

	/** How far down the chapter list the turtle has got, in pixels. */
	let y = $state(0);
	let active = $state(-1);
	/** @type {HTMLElement | undefined} */
	let body = $state();
	/** @type {HTMLOListElement | undefined} */
	let list = $state();

	onMount(() => {
		if (!body || !list) return;
		const sections = /** @type {HTMLElement[]} */ ([...body.querySelectorAll('.chapter')]);
		const items = /** @type {HTMLElement[]} */ ([...list.children]);
		// The turtle walks from one chapter's name to the next as that chapter
		// is read, and off the end of the list after the last.
		const read = () => {
			if (!list) return;
			const middle = innerHeight / 2;
			active = sections.findLastIndex((s) => s.getBoundingClientRect().top <= middle);
			const stops = [...items.map((item) => item.offsetTop + 8), list.offsetHeight];
			if (active < 0) return void (y = stops[0]);
			const box = sections[active].getBoundingClientRect();
			const next = sections[active + 1]?.getBoundingClientRect().top ?? box.bottom;
			const part = Math.min(1, Math.max(0, (middle - box.top) / (next - box.top)));
			y = stops[active] + part * (stops[active + 1] - stops[active]);
		};
		addEventListener('scroll', read, { passive: true });
		addEventListener('resize', read);
		read();
		return () => {
			removeEventListener('scroll', read);
			removeEventListener('resize', read);
		};
	});
</script>

<Seo
	title="My story"
	description="How Kunal Bansal got here: a turtle on a school computer in New Delhi, a headset he couldn’t build, and an operating room at six in the morning."
/>

<header class="container head">
	<p class="meta kicker">My story</p>
	<h1 class="display">{opening.title}</h1>
	<p class="lede">{opening.lede}</p>
</header>

<div class="container layout">
	<nav class="rail" aria-label="Chapters">
		<div class="track" aria-hidden="true">
			<span class="trail" style="height: {y}px"></span>
			<svg class="turtle" style="top: {y}px" viewBox="0 0 20 20">
				<path d="M10 18 L3 4 L17 4 Z" />
			</svg>
		</div>
		<ol bind:this={list}>
			{#each chapters as chapter, i (chapter.id)}
				<li class:on={i === active} class:done={i < active}>
					<a href="#{chapter.id}">
						<span class="meta">{chapter.when}</span>
						<span class="rail-title">{chapter.title}</span>
					</a>
				</li>
			{/each}
		</ol>
	</nav>

	<div class="chapters" bind:this={body}>
		{#each chapters as chapter, i (chapter.id)}
			<section class="chapter" id={chapter.id} aria-labelledby="{chapter.id}-title">
				<p class="meta index">
					{pad(i + 1)} / {pad(total)}{' · '}{chapter.place}{' · '}{chapter.when}
				</p>
				<h2 class="heading" id="{chapter.id}-title">{chapter.title}</h2>
				<div class="text">
					{#each chapter.body as block, b (b)}
						{#if typeof block === 'string'}
							<p>{block}</p>
						{:else}
							<p class="pull"><mark>{block.pull}</mark></p>
						{/if}
					{/each}
				</div>
			</section>
		{/each}
	</div>
</div>

<section class="panel" aria-labelledby="beliefs-title">
	<div class="container panel-inner">
		<h2 class="heading" id="beliefs-title">{beliefs.title}</h2>
		<p class="beliefs-intro">{beliefs.intro}</p>
		<ol class="beliefs">
			{#each beliefs.items as item, i (item.title)}
				<li>
					<span class="meta n">{pad(i + 1)}</span>
					<div>
						<h3>{item.title}</h3>
						{#if item.text}<p>{item.text}</p>{/if}
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="container section closing" aria-labelledby="closing-title">
	<h2 class="heading" id="closing-title">{closing.title}</h2>
	<div class="text">
		{#each closing.body as paragraph, i (i)}<p>{paragraph}</p>{/each}
	</div>
	<div class="cta">
		<p>{closing.cta}</p>
		<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
	</div>
</section>

<style>
	.head {
		padding-block: var(--space-8) var(--space-7);
	}
	.kicker {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.head .lede {
		max-width: 40ch;
		margin-top: var(--space-5);
	}

	.layout {
		display: grid;
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: var(--space-8);
		padding-bottom: var(--section-y);
		border-top: 1px solid var(--color-border);
		padding-top: var(--space-7);
	}

	/* The chapter list, with the turtle drawing its line down the left side. */
	.rail {
		position: sticky;
		top: var(--space-6);
		align-self: start;
		display: grid;
		grid-template-columns: 20px minmax(0, 1fr);
		gap: var(--space-4);
	}
	.track {
		position: relative;
		border-left: 2px solid var(--color-border);
		margin-left: 9px;
	}
	.trail {
		position: absolute;
		top: 0;
		left: -2px;
		width: 2px;
		background: var(--color-accent);
	}
	.turtle {
		position: absolute;
		left: -11px;
		width: 20px;
		height: 20px;
		margin-top: -10px;
		fill: var(--color-accent);
	}
	.rail ol {
		display: grid;
		gap: var(--space-4);
		list-style: none;
	}
	.rail a {
		display: grid;
		gap: 2px;
		text-decoration: none;
		color: var(--color-muted);
		transition: color var(--motion-fast) var(--ease);
	}
	.rail-title {
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
		line-height: 1.35;
	}
	.rail li.done a {
		color: var(--color-text);
	}
	.rail li.on a {
		color: var(--color-accent);
	}
	.rail li.on .meta {
		color: inherit;
	}
	.rail a:hover {
		color: var(--color-accent);
	}

	/* The chapters, at a reading measure. */
	.chapters {
		display: grid;
		gap: var(--space-9);
	}
	.chapter {
		scroll-margin-top: var(--space-6);
	}
	.index {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.text {
		display: grid;
		gap: var(--space-5);
		max-width: var(--measure);
		margin-top: var(--space-5);
		font-size: var(--text-read);
		line-height: 1.7;
	}
	.pull {
		margin-block: var(--space-3);
		font-size: var(--text-2xl);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
		line-height: 1.3;
	}
	mark {
		padding-inline: 0.1em;
		color: inherit;
		background: linear-gradient(
			transparent 55%,
			color-mix(in srgb, var(--color-accent) 30%, transparent) 55%
		);
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
	}

	/* What I believe: the one inverted section. */
	.panel {
		background: var(--color-panel);
		color: var(--color-on-panel);
	}
	.panel-inner {
		padding-block: var(--section-y);
	}
	.beliefs-intro {
		max-width: var(--measure);
		margin-top: var(--space-5);
		font-size: var(--text-lg);
		line-height: 1.6;
		color: var(--color-panel-muted);
	}
	.beliefs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 var(--space-8);
		margin-top: var(--space-7);
		list-style: none;
	}
	.beliefs li {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 1fr);
		padding-block: var(--space-5);
		border-top: 1px solid var(--color-panel-border);
	}
	.n {
		padding-top: 0.3rem;
		color: var(--color-panel-accent);
	}
	.beliefs h3 {
		font-size: var(--text-xl);
		letter-spacing: var(--tracking-heading);
		line-height: 1.3;
	}
	.beliefs p {
		margin-top: var(--space-2);
		color: var(--color-panel-muted);
		line-height: 1.6;
	}

	.closing .cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-4) var(--space-5);
		max-width: var(--measure);
		margin-top: var(--space-7);
		padding-top: var(--space-5);
		border-top: 1px solid var(--color-border);
	}
	.cta p {
		flex: 1 1 18rem;
		font-size: var(--text-lg);
		font-weight: var(--weight-medium);
		line-height: 1.45;
	}

	@media (prefers-reduced-motion: reduce) {
		.rail a {
			transition: none;
		}
	}

	@media (max-width: 820px) {
		.head {
			padding-block: var(--space-7) var(--space-6);
		}
		.layout {
			grid-template-columns: 1fr;
		}
		.rail {
			display: none;
		}
		.chapters {
			gap: var(--space-8);
		}
		.beliefs {
			grid-template-columns: 1fr;
		}
	}
</style>

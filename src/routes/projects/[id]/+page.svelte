<script>
	import Icon from '$lib/components/Icon.svelte';
	import Picture from '$lib/components/Picture.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import Seo from '$lib/components/Seo.svelte';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();
	let project = $derived(data.project);
	let lead = $derived(project.media?.[0]);
	let more = $derived(project.media?.slice(1) ?? []);
</script>

<Seo title={project.name} description={project.tagline} />

<article class="container">
	<header class="project-head">
		<a class="link-arrow back" href="/projects"><Icon name="arrow-left" /> All projects</a>
		<h1 class="display">{project.name}</h1>
		<p class="lede">{project.tagline}</p>
	</header>

	<dl class="facts">
		<div class="facts-main">
			<div>
				<dt class="meta">Status</dt>
				<dd><span class="chip" data-status={project.status}>{project.statusLabel}</span></dd>
			</div>
			<div>
				<dt class="meta">When</dt>
				<dd>{project.period}</dd>
			</div>
			<div>
				<dt class="meta">My part</dt>
				<dd>{project.role}</dd>
			</div>
		</div>
		<div>
			<dt class="meta">Built with</dt>
			<dd>{project.stack.join(', ')}</dd>
		</div>
	</dl>

	{#if project.figures?.length}
		<ul class="figures" aria-label="In numbers">
			{#each project.figures as item (item.figure)}
				<li>
					<span class="figure">{item.figure}</span>
					<span class="figure-label">{item.label}</span>
				</li>
			{/each}
		</ul>
	{/if}

	{#if lead}
		<figure class="lead">
			<Picture
				id={lead.id}
				alt={lead.alt}
				sizes="(min-width: 1280px) 1200px, calc(100vw - 2.5rem)"
				eager
				link
			/>
			<figcaption class="muted">{lead.caption}</figcaption>
		</figure>
	{/if}

	<div class="body">
		<section aria-labelledby="about-title">
			<h2 id="about-title">What it is</h2>
			<div class="summary">
				{#each project.summary as paragraph (paragraph)}<p>{paragraph}</p>{/each}
			</div>
			{#if project.links?.length}
				<ul class="links">
					{#each project.links as link (link.href)}
						<li>
							{#if link.href.startsWith('/')}
								<a class="link-arrow" href={link.href}>{link.label} <Icon name="arrow-right" /></a>
							{:else}
								<a class="link-arrow" href={link.href} rel="noopener"
									>{link.label} <Icon name="arrow-up-right" /></a
								>
							{/if}
						</li>
					{/each}
				</ul>
			{/if}
		</section>

		{#if project.learned.length}
			<section aria-labelledby="learned-title">
				<h2 id="learned-title">What it taught me</h2>
				<ol class="learned">
					{#each project.learned as lesson (lesson)}<li>{lesson}</li>{/each}
				</ol>
			</section>
		{/if}
	</div>

	{#if project.built?.length}
		<section class="built" aria-labelledby="built-title">
			<h2 id="built-title">{project.group === 'work' ? 'What we built' : 'What I built'}</h2>
			<ul>
				{#each project.built as line (line)}<li>{line}</li>{/each}
			</ul>
		</section>
	{/if}

	{#if more.length}
		<ul class="pictures" aria-label="More pictures of {project.name}">
			{#each more as picture (picture.id)}
				<li>
					<figure>
						<Picture
							id={picture.id}
							alt={picture.alt}
							sizes="(min-width: 1280px) 584px, (min-width: 821px) 50vw, calc(100vw - 2.5rem)"
							link
						/>
						<figcaption class="muted">{picture.caption}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	{/if}

	{#if data.posts.length}
		<section class="writing" aria-labelledby="writing-title">
			<h2 id="writing-title">Writing about {project.name}</h2>
			<PostList posts={data.posts} />
		</section>
	{/if}

	<a class="next" href="/projects/{data.next.id}">
		<span class="meta">Next project</span>
		<span class="next-name">{data.next.name} <Icon name="arrow-right" size={28} /></span>
		<span class="muted">{data.next.tagline}</span>
	</a>
</article>

<style>
	.project-head {
		padding-block: var(--space-5) var(--space-7);
	}
	.back {
		margin-bottom: var(--space-5);
		color: var(--color-muted);
	}
	.project-head .lede {
		max-width: 52ch;
		margin-top: var(--space-5);
	}

	/* The facts of the project, in one ruled band on the same columns as the body. */
	.facts {
		display: grid;
		grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
		gap: var(--space-5) var(--space-8);
		margin: 0;
		padding-block: var(--space-5);
		border-block: 1px solid var(--color-border-strong);
	}
	.facts-main {
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr);
		gap: var(--space-5) var(--space-7);
	}
	.facts dt {
		margin-bottom: var(--space-2);
	}
	.facts dd {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.5;
	}

	/* Pictures sit on the page with a hairline, not inside a box of their own. */
	figure {
		display: grid;
		gap: var(--space-3);
		margin: 0;
	}
	figcaption {
		max-width: 62ch;
		font-size: var(--text-sm);
		line-height: 1.5;
	}
	.lead {
		padding-top: var(--space-7);
	}
	.pictures {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-6);
		padding-bottom: var(--space-8);
		list-style: none;
	}
	/* One picture alone keeps the width of the text column beside it. */
	.pictures > li:only-child {
		grid-column: 1 / -1;
		max-width: 44rem;
	}

	.body {
		display: grid;
		grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
		gap: var(--space-7) var(--space-8);
		padding-block: var(--space-8);
	}
	h2 {
		margin-bottom: var(--space-5);
		font-size: var(--text-xl);
	}
	.summary {
		display: grid;
		gap: var(--space-4);
		max-width: 62ch;
		font-size: var(--text-lg);
		line-height: 1.6;
	}
	.links {
		display: grid;
		margin-top: var(--space-5);
		list-style: none;
	}
	.learned {
		list-style: none;
		counter-reset: lesson;
		border-top: 1px solid var(--color-border);
	}
	.learned li {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 1fr);
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-border);
		counter-increment: lesson;
		line-height: 1.55;
	}
	.learned li::before {
		content: counter(lesson, decimal-leading-zero);
		padding-top: 0.2em;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-accent);
	}
	.writing {
		padding-bottom: var(--space-8);
	}

	/* The numbers, in one band under the facts. */
	.figures {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: var(--space-5) var(--space-6);
		padding-block: var(--space-6);
		list-style: none;
		border-bottom: 1px solid var(--color-border);
	}
	.figures li {
		display: grid;
		align-content: start;
		gap: var(--space-2);
	}
	.figure {
		font-family: var(--font-mono);
		font-size: var(--text-3xl);
		font-weight: var(--weight-medium);
		line-height: 1.1;
		color: var(--color-accent);
		font-variant-numeric: tabular-nums;
	}
	.figure-label {
		max-width: 30ch;
		font-size: var(--text-sm);
		line-height: 1.45;
		color: var(--color-muted);
	}

	/* What I built: résumé lines, under the two columns. */
	.built {
		padding-bottom: var(--space-8);
	}
	.built ul {
		display: grid;
		gap: var(--space-4);
		max-width: 76ch;
		padding-left: 1.1em;
		line-height: 1.6;
	}
	.built li::marker {
		color: var(--color-accent);
	}

	.next {
		display: grid;
		gap: var(--space-2);
		padding-block: var(--space-6);
		border-top: 1px solid var(--color-border-strong);
		text-decoration: none;
	}
	.next-name {
		display: inline-flex;
		align-items: center;
		gap: var(--space-4);
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--weight-display);
		line-height: 1.1;
		letter-spacing: var(--tracking-display);
	}
	.next:hover .next-name {
		color: var(--color-accent);
	}
	.next :global(svg) {
		transition: transform var(--motion-fast) var(--ease);
	}
	.next:hover :global(svg) {
		transform: translateX(6px);
	}

	@media (max-width: 820px) {
		.facts,
		.body,
		.pictures {
			grid-template-columns: minmax(0, 1fr);
		}
		.figures {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.figure {
			font-size: var(--text-2xl);
		}
		/* Status and dates share a row; the role gets the full width under them. */
		.facts-main {
			grid-template-columns: auto minmax(0, 1fr);
		}
		.facts-main > div:last-child {
			grid-column: 1 / -1;
		}
	}
</style>

<script>
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Resume from './Resume.svelte';

	/**
	 * What I’ve built, by area of work. The roles I held run along a timeline
	 * at the top (Home links to them by id); under it, each area of work with
	 * its résumé lines and tools; then patents, the paper,
	 * education and skills. It prints as a résumé.
	 */

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();

	/** "Jan 2019 - Present" in the data reads "Jan 2019 – Present" on the page. */
	const dash = (/** @type {string} */ period) => period.replace(' - ', ' – ');
	const pad = (/** @type {number} */ n) => String(n).padStart(2, '0');
</script>

<Seo
	title="Experience"
	description="Kunal Bansal’s work on real-time surgical video and cloud infrastructure at Immertec, AI agent orchestration in LGTM Studio and speech recognition in Alice."
/>

<Resume {data} />

<div class="container">
	<header class="page-head">
		<div>
			<p class="meta kicker">Experience</p>
			<h1 class="display">What it takes to build a company.</h1>
		</div>
		<div>
			<p class="lede">{data.summary}</p>
			<div class="resume-actions">
				<a class="button" href="/resume.pdf" data-sveltekit-reload>
					Résumé PDF · US Letter <Icon name="arrow-up-right" />
				</a>
				<a class="link-arrow" href="/resume-a4.pdf" data-sveltekit-reload>
					A4 PDF <Icon name="arrow-up-right" />
				</a>
				<a class="link-arrow" href="/contact">Get in touch <Icon name="arrow-right" /></a>
			</div>
		</div>
	</header>

	<ul class="highlights" aria-label="In numbers">
		{#each data.highlights as item (item.figure)}
			<li>
				<span class="figure">{item.figure}</span>
				<span class="figure-label">{item.label}</span>
			</li>
		{/each}
	</ul>

	{#each data.companies as company (company.name)}
		<section class="block" aria-labelledby="company-title">
			<div class="block-head">
				<h2 id="company-title">{company.displayName}</h2>
				<p class="meta">{company.location} · {dash(company.duration)}</p>
			</div>
			<p class="note">
				{company.about} I’ve held seven roles there, several at once.
				<a class="link-arrow" href="/projects/immertec"
					>The work behind the roles <Icon name="arrow-right" /></a
				>
			</p>
			<ol class="chart" style="--year: {company.timeline.yearWidth}%">
				<li class="axis" aria-hidden="true">
					<span></span>
					<span class="track">
						{#each company.timeline.years as tick (tick.year)}
							<span class="tick meta" style="--at: {tick.at}%">{tick.year}</span>
						{/each}
					</span>
				</li>
				{#each company.timeline.rows as role (role.id)}
					<li id={role.id}>
						<span class="chart-label">
							<span class="chart-title">{role.title}</span>
							<span class="meta"
								>{dash(role.period)}{role.qualifier ? ` · ${role.qualifier}` : ''}</span
							>
						</span>
						<span class="track" aria-hidden="true">
							<span
								class="bar"
								class:current={role.current}
								style="left: {role.at}%; width: {role.span}%"
							></span>
						</span>
					</li>
				{/each}
			</ol>
			<p class="legend meta" aria-hidden="true">
				<span class="key current"></span>Current
				<span class="key"></span>Earlier
			</p>
			<article class="project">
				<h3>{data.recording.title}</h3>
				<div>
					{#each data.recording.work as line (line)}<p>{line}</p>{/each}
				</div>
			</article>
		</section>
	{/each}

	<section class="block" aria-labelledby="side-title">
		<div class="block-head"><h2 id="side-title">Side Projects</h2></div>
		{#each data.sideProjects as project (project.href)}
			<article class="project">
				<h3><a href={project.href}>{project.name}</a></h3>
				<div>
					<p>{project.story}</p>
					<p>{project.evidence}</p>
					<a class="link-arrow" href={project.post}
						>Read the {project.name} case study <Icon name="arrow-right" /></a
					>
				</div>
			</article>
		{/each}
	</section>

	<div class="block">
		<h2>More from Immertec</h2>
	</div>
	{#each data.areas as area, i (area.id)}
		<section class="block area" id={area.id} aria-labelledby="{area.id}-title">
			<div class="area-head">
				<p class="meta index">{pad(i + 1)} / {pad(data.areas.length)}</p>
				<h2 id="{area.id}-title">{area.name}</h2>
				<p class="area-summary">{area.summary}</p>
				<p class="tools meta">{area.tools.join(' · ')}</p>
			</div>
			<ul class="work">
				{#each area.work as line (line)}<li>{line}</li>{/each}
			</ul>
		</section>
	{/each}

	<section class="block" aria-labelledby="record-title">
		<div class="block-head">
			<h2 id="record-title">Patents, paper and degree</h2>
		</div>
		<dl class="record">
			<div>
				<dt>Granted patents</dt>
				<dd>
					<ul>
						{#each data.patents.granted as patent (patent.number)}
							<li>
								<a href={patent.href} rel="noopener">{patent.title}</a>
								<span class="meta">{patent.number}</span>
							</li>
						{/each}
					</ul>
				</dd>
			</div>
			<div>
				<dt>Filed</dt>
				<dd>
					<ul>
						{#each data.patents.provisional as patent (patent.number)}
							<li>{patent.title} <span class="meta">Provisional {patent.number}</span></li>
						{/each}
					</ul>
				</dd>
			</div>
			<div>
				<dt>Paper</dt>
				<dd>
					<a href={data.publication.href}>{data.publication.citation}</a>
					<span class="muted">{data.publication.venue}.</span>
					{data.publication.finding}
				</dd>
			</div>
			<div>
				<dt>Education</dt>
				<dd>
					{data.education.degree}
					<span class="meta">{data.education.school} · {data.education.year}</span>
				</dd>
			</div>
		</dl>
	</section>

	<section class="block" aria-labelledby="skills-title">
		<div class="block-head">
			<h2 id="skills-title">Tools of the trade</h2>
			<a class="link-arrow" href="/projects">What I build for myself <Icon name="arrow-right" /></a>
		</div>
		<dl class="record">
			{#each data.skills as group (group.name)}
				<div>
					<dt>{group.name}</dt>
					<dd>{group.items}</dd>
				</div>
			{/each}
		</dl>
	</section>
</div>

<style>
	/* One left column runs down the whole page: labels sit in it, and bars,
	   résumé lines and details start on the same edge to its right. */
	.container {
		--label: 19rem;
		--gutter: var(--space-6);
		padding-bottom: var(--section-y);
	}
	.page-head {
		padding-block: var(--space-8) var(--space-7);
	}
	.kicker {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.page-head .lede {
		max-width: 62ch;
		margin-top: var(--space-5);
	}
	.resume-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3) var(--space-5);
		margin-top: var(--space-6);
	}

	.project {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: var(--space-2) var(--gutter);
		margin-top: var(--space-5);
		padding-top: var(--space-4);
		border-top: 1px solid var(--color-border);
	}
	.block-head + .project {
		border: none;
		margin-top: 0;
	}
	.project div {
		display: grid;
		gap: var(--space-3);
		max-width: 72ch;
	}
	.project h3 a {
		color: var(--color-accent);
	}

	/* The numbers, in one ruled band. */
	.highlights {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		list-style: none;
		border-block: 1px solid var(--color-border-strong);
	}
	.highlights li {
		display: grid;
		align-content: start;
		gap: var(--space-2);
		padding: var(--space-5) var(--space-5) var(--space-5) 0;
		border-bottom: 1px solid var(--color-border);
	}
	.highlights li:nth-last-child(-n + 3) {
		border-bottom: 0;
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

	.block {
		padding-top: var(--space-8);
	}
	.block-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-2) var(--space-5);
		padding-bottom: var(--space-4);
		border-bottom: 1px solid var(--color-border-strong);
	}
	h2 {
		font-size: var(--text-xl);
	}
	.note {
		max-width: 68ch;
		margin-top: var(--space-4);
		font-size: var(--text-sm);
		line-height: 1.55;
	}
	.note .link-arrow {
		display: flex;
		width: fit-content;
		margin-top: var(--space-2);
	}

	/* Roles over time: one bar per role on a shared axis of years. */
	.legend {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-top: var(--space-3);
	}
	.key {
		width: 1.5rem;
		height: 0.625rem;
		border-radius: var(--radius-sm);
		background: var(--color-text);
	}
	.key.current {
		background: var(--color-accent);
	}
	.key:not(:first-child) {
		margin-left: var(--space-4);
	}
	.chart {
		margin-top: var(--space-5);
		list-style: none;
	}
	.chart li {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: 0 var(--gutter);
		border-bottom: 1px solid var(--color-border);
		scroll-margin-top: var(--space-6);
	}
	.chart li:target {
		background: var(--color-wash);
	}
	.chart-label {
		display: grid;
		gap: var(--space-1);
		padding-block: var(--space-3);
	}
	.chart-title {
		font-weight: var(--weight-medium);
		line-height: 1.3;
	}
	/* A hairline at every January, drawn by the track itself. */
	.track {
		position: relative;
		min-height: 1.75rem;
		background-image: linear-gradient(to right, var(--color-border) 1px, transparent 1px);
		background-size: var(--year) 100%;
	}
	.axis .track {
		min-height: 2rem;
	}
	.tick {
		position: absolute;
		top: 0;
		/* Keep each January inside its label, including a short final year. */
		left: var(--at);
		transform: translateX(calc(-1 * var(--at)));
		line-height: 2rem;
	}
	.bar {
		position: absolute;
		top: 50%;
		height: 0.75rem;
		margin-top: -0.375rem;
		border-radius: var(--radius-sm);
		background: var(--color-text);
	}
	.bar.current {
		background: var(--color-accent);
	}

	/* An area of work: what it is on the left, the lines on the right. */
	.area {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: var(--space-5) var(--gutter);
		margin-top: var(--space-8);
		padding-top: var(--space-5);
		border-top: 1px solid var(--color-border-strong);
		scroll-margin-top: var(--space-5);
	}
	.area-head {
		position: sticky;
		top: var(--space-6);
		align-self: start;
		display: grid;
		gap: var(--space-2);
	}
	.index {
		color: var(--color-accent);
	}
	.area h2 {
		font-size: var(--text-2xl);
		line-height: 1.2;
	}
	.area-summary {
		font-size: var(--text-sm);
		line-height: 1.55;
		color: var(--color-muted);
	}
	.tools {
		margin-top: var(--space-2);
		line-height: 1.7;
	}
	.work {
		margin-left: 1.1em;
		max-width: 72ch;
		line-height: 1.6;
	}
	.work li {
		padding-bottom: var(--space-4);
	}
	.work li::marker {
		color: var(--color-accent);
	}

	/* Patents, paper, degree and skills: label left, detail right. */
	.record {
		margin: 0;
	}
	.record > div {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: var(--space-2) var(--gutter);
		align-items: baseline;
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-border);
	}
	.record dt {
		font-weight: var(--weight-medium);
	}
	.record dd {
		margin: 0;
		max-width: 72ch;
		line-height: 1.6;
	}
	.record ul {
		display: grid;
		gap: var(--space-2);
		list-style: none;
	}
	.record .meta {
		margin-left: var(--space-2);
	}
	.record a {
		color: var(--color-accent);
	}
	.record a:hover {
		color: var(--color-text);
	}

	@media screen and (min-width: 821px) {
		.page-head {
			display: grid;
			grid-template-columns: 0.9fr 1.1fr;
			gap: var(--gutter);
			align-items: start;
			padding-block: var(--space-7);
		}
		.page-head .lede {
			margin-top: 0;
		}
		.resume-actions {
			margin-top: var(--space-5);
		}
		.note {
			display: flex;
			justify-content: space-between;
			align-items: baseline;
			gap: var(--gutter);
			max-width: none;
		}
		.note .link-arrow {
			flex: none;
			margin-top: 0;
		}
		.block:not(.area) {
			padding-top: var(--space-7);
		}
		.area {
			margin-top: var(--space-7);
		}
		.chart-label {
			padding-block: var(--space-2);
		}
	}
	@media screen and (min-width: 68rem) {
		.highlights {
			grid-template-columns: repeat(6, minmax(0, 1fr));
		}
		.highlights li {
			border-bottom: 0;
		}
	}
	@media (max-width: 820px) {
		.page-head {
			padding-block: var(--space-7) var(--space-6);
		}
		.highlights {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.highlights li:nth-last-child(-n + 3) {
			border-bottom: 1px solid var(--color-border);
		}
		.highlights li:nth-last-child(-n + 2) {
			border-bottom: 0;
		}
		.figure {
			font-size: var(--text-2xl);
		}
		.block {
			padding-top: var(--space-7);
		}
		.project,
		.chart li,
		.area,
		.record > div {
			grid-template-columns: minmax(0, 1fr);
		}
		.area {
			margin-top: var(--space-7);
		}
		.area-head {
			position: static;
		}
		.chart li:not(.axis) .track {
			margin-bottom: var(--space-3);
		}
		.chart-label {
			padding-bottom: var(--space-1);
		}
		/* A phone has room for every other year. */
		.tick:nth-child(even) {
			display: none;
		}
		.record .meta {
			display: block;
			margin-left: 0;
		}
	}

	@media print {
		.container {
			display: none;
		}
	}
</style>

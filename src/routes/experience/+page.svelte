<script>
	import { onMount } from 'svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { site } from '$lib/site.js';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();
	let interactive = $state(false);

	/** "Jan 2019 - Present" in the data reads "Jan 2019 – Present" on the page. */
	const dash = (/** @type {string} */ period) => period.replace(' - ', ' – ');

	const counts = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
	/** @param {number} count */
	const inWords = (count) => counts[count] ?? String(count);

	let roleCount = $derived(data.companies.reduce((sum, company) => sum + company.roles.length, 0));
	let currentCount = $derived(
		data.companies.reduce((sum, company) => sum + company.current.length, 0)
	);

	onMount(() => {
		interactive = true;
	});
</script>

<Seo
	title="Experience"
	description="Kunal Bansal’s experience across software, infrastructure, research, product development and security at Immertec."
/>

<div class="container">
	<div class="print-contact">
		<p class="print-name">{site.name}</p>
		<p>{site.email} · github.com/qnlbnsl · linkedin.com/in/qnlbnsl</p>
	</div>
	<header class="page-head">
		<h1 class="display">Experience</h1>
		<p class="lede">
			{inWords(roleCount)} roles at one company since 2019, across security, product, software, infrastructure
			and research. {inWords(currentCount)} of them are current.
		</p>
		<div class="resume-actions">
			{#if interactive}
				<button class="button" type="button" onclick={() => window.print()}>
					Print résumé <Icon name="printer" />
				</button>
			{/if}
			<a class="link-arrow" href="/contact">Get in touch <Icon name="arrow-right" /></a>
		</div>
	</header>

	{#each data.companies as company (company.name)}
		<dl class="facts">
			<div>
				<dt class="meta">Company</dt>
				<dd>
					<strong>{company.displayName}</strong>
					<span class="muted">{company.name}</span>
				</dd>
			</div>
			<div>
				<dt class="meta">Where</dt>
				<dd>{company.location}</dd>
			</div>
			<div>
				<dt class="meta">When</dt>
				<dd>{dash(company.duration)}</dd>
			</div>
			<div class="facts-about">
				<dt class="meta">What it does</dt>
				<dd>
					{company.about}
					<a class="link-arrow" href="/projects/immertec"
						>The work behind the roles <Icon name="arrow-right" /></a
					>
				</dd>
			</div>
		</dl>

		<section class="block chart-block" aria-labelledby="chart-title">
			<div class="block-head">
				<h2 id="chart-title">Roles over time</h2>
				<p class="legend meta">
					<span class="key current"></span>Current
					<span class="key"></span>Earlier
				</p>
			</div>
			<p class="note muted">
				Several roles overlap. Research, security and infrastructure responsibilities have continued
				alongside the engineering work.
			</p>
			<ol class="chart" style="--year: {company.timeline.yearWidth}%">
				<li class="axis" aria-hidden="true">
					<span></span>
					<span class="track">
						{#each company.timeline.years as tick (tick.year)}
							<span class="tick meta" style="left: {tick.at}%">{tick.year}</span>
						{/each}
					</span>
				</li>
				{#each company.timeline.rows as role (role.id)}
					<li>
						<a class="chart-label" href="#{role.id}">
							<span class="chart-title">{role.title}</span>
							<span class="meta">{dash(role.period)}</span>
						</a>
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
		</section>

		{#each [{ id: 'current', title: 'Current roles', roles: company.current }, { id: 'earlier', title: 'Earlier roles', roles: company.earlier }] as group (group.id)}
			{#if group.roles.length}
				<section class="block" aria-labelledby="{group.id}-title">
					<div class="block-head">
						<h2 id="{group.id}-title">{group.title}</h2>
						<p class="print-only meta">{company.displayName} · {company.location}</p>
					</div>
					{#each group.roles as role (role.id)}
						<article class="role" id={role.id}>
							<div class="role-when">
								<p class="meta">{dash(role.period)}</p>
								{#if role.qualifier}<p class="meta">{role.qualifier}</p>{/if}
							</div>
							<div class="role-body">
								<h3>{role.title}</h3>
								<ul class="achievements">
									{#each role.achievements as achievement (achievement)}<li>
											{achievement}
										</li>{/each}
								</ul>
								<p class="technologies meta">{role.technologies.join(' · ')}</p>
								{#if role.link}
									<a class="link-arrow role-post" href={role.link}
										>A post about this work <Icon name="arrow-right" /></a
									>
								{/if}
							</div>
						</article>
					{/each}
				</section>
			{/if}
		{/each}
	{/each}

	<section class="block" aria-labelledby="tools-title">
		<div class="block-head">
			<h2 id="tools-title">What I work with</h2>
		</div>
		<dl class="areas">
			{#each data.areas as area (area.id)}
				<div>
					<dt>{area.name}</dt>
					<dd class="meta">{area.tools.join(' · ')}</dd>
				</div>
			{/each}
		</dl>
	</section>
</div>

<style>
	/* One left column runs down the whole page: labels and dates sit in it,
	   and bars, role text and tools start on the same edge to its right. */
	.container {
		--label: 19rem;
		--gutter: var(--space-6);
	}
	.page-head {
		padding-block: var(--space-7);
	}
	.page-head .lede {
		margin-top: var(--space-5);
	}
	.resume-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3) var(--space-5);
		margin-top: var(--space-6);
	}

	.facts {
		display: grid;
		grid-template-columns: var(--label) auto auto minmax(0, 1fr);
		gap: var(--space-5) var(--gutter);
		margin: 0;
		padding-block: var(--space-5);
		border-block: 1px solid var(--color-border-strong);
	}
	.facts dt {
		margin-bottom: var(--space-2);
	}
	.facts dd {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.5;
	}
	.facts dd > * {
		display: block;
	}
	.facts strong {
		font-weight: var(--weight-medium);
	}
	.facts-about dd {
		max-width: 52ch;
	}
	.facts .link-arrow {
		display: flex;
		width: fit-content;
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

	/* Roles over time: one bar per role on a shared axis of years. */
	.legend {
		display: flex;
		align-items: center;
		gap: var(--space-2);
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
	}
	.chart-label {
		display: grid;
		gap: var(--space-1);
		padding-block: var(--space-3);
		text-decoration: none;
	}
	.chart-title {
		font-weight: var(--weight-medium);
		line-height: 1.3;
	}
	.chart-label:hover .chart-title {
		color: var(--color-accent);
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
		padding-left: var(--space-2);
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

	/* A role: when on the left, what on the right. */
	.role {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: var(--space-3) var(--gutter);
		padding-block: var(--space-6);
		border-bottom: 1px solid var(--color-border);
		scroll-margin-top: var(--space-5);
	}
	.role-when {
		display: grid;
		align-content: start;
		gap: var(--space-1);
		padding-top: 0.3rem;
	}
	.role-when .meta:first-child {
		color: var(--color-text);
	}
	.role-body {
		max-width: 68ch;
	}
	.role h3 {
		margin-bottom: var(--space-4);
		font-size: var(--text-xl);
		font-weight: var(--weight-medium);
		line-height: 1.25;
	}
	.achievements {
		display: grid;
		gap: var(--space-3);
		padding-left: 1.1em;
		line-height: 1.55;
	}
	.achievements li::marker {
		color: var(--color-accent);
	}
	.technologies {
		margin-top: var(--space-5);
		line-height: 1.7;
	}
	.role-post {
		margin-top: var(--space-3);
	}

	.areas {
		margin: 0;
	}
	.areas > div {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: var(--space-2) var(--gutter);
		align-items: baseline;
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-border);
	}
	.areas dt {
		font-weight: var(--weight-medium);
	}
	.areas dd {
		margin: 0;
		line-height: 1.7;
	}

	.print-contact,
	.print-only {
		display: none;
	}

	@media (max-width: 820px) {
		.facts {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}
		.facts > div:first-child,
		.facts-about {
			grid-column: 1 / -1;
		}
		.block {
			padding-top: var(--space-7);
		}
		.chart li,
		.role,
		.areas > div {
			grid-template-columns: minmax(0, 1fr);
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
		.role-when {
			padding-top: 0;
		}
	}

	@media print {
		.print-contact {
			display: block;
			margin-bottom: 14pt;
		}
		.print-contact .print-name {
			font-size: 24pt;
			font-weight: 600;
			line-height: 1.2;
		}
		.print-only {
			display: block;
			font-size: 9pt;
		}
		.page-head {
			padding-block: 0 8pt;
		}
		h1 {
			font-size: 15pt;
			letter-spacing: 0;
		}
		.page-head .lede {
			max-width: none;
			margin-top: 4pt;
			font-size: 10pt;
		}
		.resume-actions,
		.facts,
		.chart-block,
		.role-post {
			display: none !important;
		}
		.block {
			padding-top: 12pt;
		}
		.block-head {
			padding-bottom: 3pt;
		}
		h2 {
			font-size: 12pt;
		}
		.role {
			grid-template-columns: 38mm minmax(0, 1fr);
			gap: 0 6mm;
			padding-block: 7pt;
			break-inside: avoid;
		}
		.role h3 {
			margin-bottom: 3pt;
			font-size: 11pt;
		}
		.role-body {
			max-width: none;
		}
		.achievements {
			gap: 2pt;
			font-size: 10pt;
			line-height: 1.4;
		}
		.technologies {
			margin-top: 4pt;
			line-height: 1.4;
		}
		.technologies,
		.role-when .meta,
		.areas dd {
			font-size: 9pt;
		}
		.areas > div {
			grid-template-columns: 38mm minmax(0, 1fr);
			gap: 0 6mm;
			padding-block: 4pt;
		}
		.areas dt {
			font-size: 10pt;
		}
	}
</style>

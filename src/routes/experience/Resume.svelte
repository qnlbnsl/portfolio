<script>
	import { cloudMigration, medopticCart, platformMigration } from '$lib/data/experience.js';
	import { site } from '$lib/site.js';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();
	const company = $derived(data.companies[0]);
	const current = $derived(company.roles[0]);
	const period = (/** @type {string} */ dates) => dates.replace(' - ', ' – ');
	const address = (/** @type {string} */ url) => url.replace('https://', '');
</script>

<div class="resume">
	<section class="resume-sheet" aria-label="Experience and side projects">
		<div class="identity">
			<h1>{site.name}</h1>
			<p class="subtitle">{current.title} · Real-time video, cloud infrastructure and AI agents</p>
			<p class="links">
				<a href="mailto:{site.email}">{site.email}</a> ·
				<a href={site.origin}>{address(site.origin)}</a> ·
				<a href={site.github}>{address(site.github)}</a> ·
				<a href={site.linkedin}>{address(site.linkedin)}</a>
			</p>
		</div>
		<p class="lead">{data.summary}</p>

		<h2>Experience</h2>
		<h3 class="company">
			{company.displayName} <span> · {company.location} · {period(company.duration)}</span>
		</h3>
		<p class="role">{current.title} · {period(current.period)}</p>
		<p>
			{medopticCart} I tested camera setups and helped troubleshoot live streams during surgery. Our
			WebRTC platform supports more than 100 viewers per procedure.
		</p>
		<h4>{data.recording.title}</h4>
		<p>{data.recording.work.join(' ')}</p>

		<h4>Cloud migration</h4>
		<p>
			{cloudMigration} Our team maintained <b>99.9% uptime</b> over six months while managing more than
			1,200 resources across both clouds.
		</p>
		<h4>Research and product development</h4>
		<p>
			I co-wrote proposals that secured <b>over $2.5 million</b> from the National Institutes of
			Health for medical training. I’m named on <b>three U.S. patents</b> for video transmission, camera
			calibration and image correction.
		</p>
		<h2>Side Projects</h2>
		{#each data.sideProjects as project (project.href)}
			<h3>
				<a href={site.origin + project.href}>{project.name}</a> <span> · {project.title}</span>
			</h3>
			<p>{project.story}</p>
			<p>{project.evidence} <a href={site.origin + project.post}>Case study</a></p>
		{/each}
	</section>

	<section class="resume-sheet" aria-label="Engineering, research and education">
		<p class="running">{site.name} · {address(site.origin)}</p>
		<h2>Engineering at {company.displayName}</h2>
		<h3>Live streaming and video playback</h3>
		<p>
			I worked on the WebRTC platform physicians use to talk to surgeons and annotate live video.
			For replay, our team used FFmpeg on Cloud Run to produce MPEG-DASH and MP4 versions at
			multiple bitrates.
		</p>
		<h3>Database migration and cloud operations</h3>
		<p>
			{platformMigration} We ran both databases in parallel through 143 SQL migrations and 24 data transformations.
		</p>
		<p>
			Across 56+ Terraform workspaces, our policy checks cut provisioning time by <b>85%</b>.
			Automated cost monitoring helped the team reduce spending by <b>30%</b>.
		</p>
		<h3>Security and compliance</h3>
		<p>
			I handled the engineering work for our 2022 and 2024 SOC 2 Type II audits, including employee
			sign-in and device policies. We completed both audits with zero incidents.
		</p>
		<h3>Additional roles at {company.displayName}</h3>
		<p>
			Several roles overlapped. I joined as an intern in December 2018 and went full time in July
			2019.
		</p>
		<ul class="roles">
			{#each company.timeline.rows.slice(1) as role (role.id)}
				<li>
					{role.title} · {period(role.period)}{role.current && role.qualifier
						? ' · ' + role.qualifier
						: ''}
				</li>
			{/each}
		</ul>

		<h2>Research and patents</h2>
		<h3>Measuring latency in surgical video</h3>

		<p>
			{data.publication.finding} I co-authored <a href={data.publication.href}>the 2021 study</a>
			on latency in remote medical training with K. Celebi, S. Bailey and M. Burns.
		</p>
		<h3>Granted patents</h3>
		<ul>
			{#each data.patents.granted as patent (patent.number)}
				<li><a href={patent.href}>{patent.title}</a> · {patent.number}</li>
			{/each}
		</ul>
		<h2>Technical skills</h2>
		<p>
			<b>Languages and media</b> · C++, Go, Python, TypeScript, SQL, CUDA, NVENC, WebRTC, FFmpeg
		</p>
		<p>
			<b>Infrastructure</b> · AWS, Google Cloud, Terraform, Docker, Kubernetes, GitHub Actions, PostgreSQL
		</p>
		<p>
			<b>AI systems</b> · Codex, Claude, Agent Client Protocol, multi-agent testing and review, Whisper
		</p>
		<h2>Education</h2>
		<p><b>{data.education.school}</b> · {data.education.year}<br />{data.education.degree}</p>
	</section>
</div>

<style>
	.resume {
		display: none;
	}
	@media print {
		@page resume {
			size: letter;
			margin: 0;
		}
		.resume {
			display: block;
			page: resume;
			font-size: 10.75pt;
			line-height: 1.34;
			font-variant-ligatures: none;
		}
		.resume a {
			text-decoration-thickness: 0.55pt;
			text-underline-offset: 0.14em;
		}
		.resume-sheet {
			min-height: 10.95in;
			padding: 0.46in 0.62in;
		}
		.resume-sheet + .resume-sheet {
			break-before: page;
		}
		h1 {
			font-size: 30pt;
			line-height: 1.07;
			letter-spacing: -0.035em;
		}
		.subtitle {
			font-size: 13pt;
			font-weight: 600;
			margin-top: 2pt;
		}
		.subtitle,
		h3 span,
		.role,
		.roles,
		li {
			word-spacing: 0.8pt;
			letter-spacing: normal;
		}
		.company {
			font-size: 14pt;
		}
		.links {
			margin-top: 5pt;
			font-size: 10pt;
			word-spacing: 2pt;
		}
		.lead {
			font-size: 11.5pt;
			margin-top: 10pt;
		}
		.running {
			font: 9pt/1.3 var(--font-mono);
			color: var(--color-muted);
			letter-spacing: 0.06em;
		}
		h2 {
			margin-top: 12pt;
			border-top: 1pt solid;
			padding-top: 6pt;
			font-size: 15pt;
			line-height: 1.2;
			margin-bottom: 4pt;
		}
		h3,
		h4 {
			line-height: 1.24;
			margin-bottom: 2pt;
		}
		h3 {
			font-size: 12.5pt;
		}
		h4 {
			font-size: 11.5pt;
		}
		h3 span {
			font-size: 10.75pt;
			font-weight: 500;
			color: var(--color-muted);
		}
		p + h3,
		p + h4 {
			margin-top: 8pt;
		}
		.role {
			font-weight: 600;
			margin-bottom: 3pt;
		}
		p + p:not(.subtitle, .links) {
			margin-top: 3pt;
		}
		ul {
			list-style: none;
			margin: 0;
			padding: 0;
		}
		.roles {
			font-size: 10pt;
			margin-top: 4pt;
		}
	}
</style>

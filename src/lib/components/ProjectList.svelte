<script>
	import Icon from './Icon.svelte';
	import Picture from './Picture.svelte';

	/**
	 * Projects as rows: the name, story headline and intro, a small picture when the
	 * project has one, and where it stands. Home leaves the status out.
	 * @type {{projects: import('$lib/data/projects.js').Project[], headingLevel?: 2 | 3, status?: boolean}}
	 */
	let { projects, headingLevel = 3, status = true } = $props();
</script>

<ul class="rows">
	{#each projects as project (project.id)}
		<li class="project" class:pictured={project.media?.length} class:plain={!status}>
			<p class="project-name meta">{project.name}</p>
			<div class="project-text">
				<svelte:element this={`h${headingLevel}`} class="project-title">
					<a href="/projects/{project.id}"
						><span class="sr-only">{project.name} · </span>{project.title}</a
					>
				</svelte:element>
				<p class="project-tagline muted">{project.tagline}</p>
				{#if status && project.figures?.length}
					<p class="project-figure">
						<span class="meta">{project.figures[0].figure}</span>
						{project.figures[0].label}
					</p>
				{/if}
			</div>
			{#if project.media?.length}
				<div class="project-picture">
					<!-- The page it leads to describes the picture; here it is decoration. -->
					<Picture
						id={project.media[0].id}
						alt=""
						sizes="(max-width: 820px) calc(100vw - 2.5rem), 240px"
						crop="16 / 10"
					/>
				</div>
			{/if}
			{#if status}
				<span class="chip" data-status={project.status}>{project.statusLabel}</span>
			{/if}
			<span class="project-arrow"><Icon name="arrow-right" size={20} /></span>
		</li>
	{/each}
</ul>

<style>
	.project {
		position: relative;
		display: grid;
		grid-template-columns: min(12rem, 19%) minmax(0, 1fr) auto auto;
		gap: var(--space-3) var(--space-4);
		align-items: center;
		min-height: 6.5rem;
		padding-block: var(--space-5);
	}
	.project.plain {
		grid-template-columns: min(12rem, 19%) minmax(0, 1fr) auto;
	}
	.project.pictured {
		grid-template-columns: min(12rem, 19%) minmax(0, 1fr) minmax(0, 20%) auto auto;
	}
	.project.pictured.plain {
		grid-template-columns: min(12rem, 19%) minmax(0, 1fr) minmax(0, 20%) auto;
	}
	.project-name {
		color: var(--color-accent);
		overflow-wrap: anywhere;
	}
	.project-title {
		font-size: var(--text-xl);
		font-weight: var(--weight-medium);
		line-height: 1.2;
		margin-bottom: var(--space-2);
	}
	.project-title a {
		text-decoration: none;
	}
	.project-title a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	.project-tagline {
		max-width: 56ch;
		font-size: var(--text-sm);
		line-height: 1.5;
	}
	.project-figure {
		max-width: 56ch;
		margin-top: var(--space-2);
		font-size: var(--text-sm);
		line-height: 1.45;
	}
	.project-figure .meta {
		margin-right: var(--space-2);
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
		color: var(--color-accent);
	}
	.project-arrow {
		display: grid;
		color: var(--color-muted);
		transition: transform var(--motion-fast) var(--ease);
	}
	.project:hover .project-title a,
	.project:hover .project-arrow {
		color: var(--color-accent);
	}
	.project:hover .project-arrow {
		transform: translateX(4px);
	}
	@media (max-width: 820px) {
		.project,
		.project.plain,
		.project.pictured,
		.project.pictured.plain {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: start;
		}
		.project-text {
			grid-column: 1 / -1;
			grid-row: 2;
		}
		/* The picture and the status take the next free rows, in that order.
		   A project without a picture gives up the row. */
		.project-picture {
			grid-column: 1 / -1;
		}
		.chip {
			grid-column: 1;
			justify-self: start;
		}
		.project-arrow {
			grid-column: 2;
			grid-row: 1;
			align-self: center;
		}
	}
</style>

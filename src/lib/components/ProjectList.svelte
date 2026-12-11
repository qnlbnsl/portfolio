<script>
	import Icon from './Icon.svelte';
	import Picture from './Picture.svelte';

	/**
	 * Projects as rows: the name, one sentence, a small picture when the
	 * project has one, and where it stands. Home leaves the status out.
	 * @type {{projects: import('$lib/data/projects.js').Project[], headingLevel?: 2 | 3, status?: boolean}}
	 */
	let { projects, headingLevel = 3, status = true } = $props();
	// The picture column exists only when a project in this list has a picture.
	let pictures = $derived(projects.some((project) => project.media?.length));
</script>

<ul class="rows" class:pictures>
	{#each projects as project (project.id)}
		<li class="project" class:plain={!status}>
			<svelte:element this={`h${headingLevel}`} class="project-name">
				<a href="/projects/{project.id}">{project.name}</a>
			</svelte:element>
			<div class="project-text">
				<p class="project-tagline muted">{project.tagline}</p>
				{#if status && project.figures?.length}
					<p class="project-figure">
						<span class="meta">{project.figures[0].figure}</span>
						{project.figures[0].label}
					</p>
				{/if}
			</div>
			{#if pictures}
				<div class="project-picture" class:none={!project.media?.length}>
					{#if project.media?.length}
						<!-- The page it leads to describes the picture; here it is decoration. -->
						<Picture
							id={project.media[0].id}
							alt=""
							sizes="(max-width: 820px) calc(100vw - 2.5rem), 240px"
							crop="16 / 10"
						/>
					{/if}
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
		grid-template-columns: minmax(0, 19rem) minmax(0, 1fr) auto auto;
		gap: var(--space-3) var(--space-6);
		align-items: center;
		min-height: 6.5rem;
		padding-block: var(--space-5);
	}
	.project.plain {
		grid-template-columns: minmax(0, 19rem) minmax(0, 1fr) auto;
	}
	.pictures .project {
		grid-template-columns: minmax(0, 19rem) minmax(0, 1fr) 15rem auto auto;
	}
	.pictures .project.plain {
		grid-template-columns: minmax(0, 19rem) minmax(0, 1fr) 15rem auto;
	}
	.project-name {
		font-size: var(--text-2xl);
		line-height: 1.1;
	}
	.project-name a {
		text-decoration: none;
	}
	.project-name a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	.project-tagline {
		max-width: 56ch;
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
	.project:hover .project-name a,
	.project:hover .project-arrow {
		color: var(--color-accent);
	}
	.project:hover .project-arrow {
		transform: translateX(4px);
	}
	@media (max-width: 820px) {
		.project,
		.project.plain,
		.pictures .project,
		.pictures .project.plain {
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
		.project-picture.none {
			display: none;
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

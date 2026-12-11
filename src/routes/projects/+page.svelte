<script>
	import ProjectList from '$lib/components/ProjectList.svelte';
	import Seo from '$lib/components/Seo.svelte';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();
</script>

<Seo
	title="Projects"
	description="Work and personal projects by Kunal Bansal: what each one is, where it stands, and what it taught him."
/>

<header class="container page-head">
	<p class="meta kicker">Projects</p>
	<h1 class="display">Things I’ve built, and what they taught me.</h1>
	<p class="lede">
		Every project here has a page: what it is, where it stands today, and the lessons I paid for.
	</p>
</header>

{#each data.groups as group (group.id)}
	<section class="container group" aria-labelledby="group-{group.id}">
		<div class="group-head">
			<h2 id="group-{group.id}">{group.title}</h2>
			<p class="muted">{group.intro}</p>
		</div>
		<ProjectList projects={group.projects} />
	</section>
{/each}

<style>
	.kicker {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.page-head {
		padding-block: var(--space-7) var(--space-8);
	}
	h1 {
		max-width: 16ch;
	}
	.page-head .lede {
		margin-top: var(--space-5);
	}
	.group {
		padding-bottom: var(--space-8);
	}
	.group-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-2) var(--space-5);
		margin-bottom: var(--space-4);
	}
	.group-head h2 {
		font-size: var(--text-xl);
	}
</style>

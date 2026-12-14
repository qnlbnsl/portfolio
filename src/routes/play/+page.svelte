<script>
	import Game from '$lib/components/game/Game.svelte';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Kunal’s Life Simulator"
	description="A small first-person shooter in the 1992 mould. You are Kunal, it is a normal week, and the enemies are the things he has had to deal with at work."
/>

<section class="container play">
	<h1 class="meta">Kunal’s Life Simulator</h1>
	<Game />
	<noscript><p>The game needs JavaScript to run.</p></noscript>
	<p class="meta how">
		Three levels. Bugs, pitch decks, an AWS bill, an audit, a grant, a cloud move, and one very bad
		Friday. All of it happened. None of it looked like this.
	</p>
</section>

<style>
	.play {
		padding-block: var(--space-5) var(--space-7);
	}
	h1 {
		margin-bottom: var(--space-3);
		color: var(--color-muted);
	}
	.how {
		max-width: var(--measure);
		margin-top: var(--space-4);
		color: var(--color-muted);
	}
</style>

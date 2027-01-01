<script>
	import { inview } from '$lib/utils/inview.js';
	let undone = $state(false);
</script>

{#snippet cursor(label = '')}
	<span class="cursor">
		<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M2 2 18 15 10 15 5 22Z" /></svg>
		<span>{label}</span>
	</span>
{/snippet}

<div class="experiment" use:inview>
	<p class="meta">One drawing · three editors</p>
	<div class="stage">
		<div class="layer">
			{#key undone}
				<span class="name">{undone ? 'Checkout' : 'Pay'}</span>
			{/key}
			<div class="width">{@render cursor('Wider')}</div>
			<div class="height">{@render cursor('Taller')}</div>
			<div class="mine" class:undone>{@render cursor('Me')}</div>
		</div>
	</div>
	<div class="action">
		<button onclick={() => (undone = !undone)}>{undone ? 'Redo my edit' : 'Undo my edit'}</button>
		<span class="meta">160 × 52</span>
	</div>
	<p aria-live="polite">
		{undone
			? '“Checkout” is back. The button’s still wider and taller. Both designers kept their work.'
			: 'One designer made the button wider. Another made it taller. I changed “Checkout” to “Pay”.'}
	</p>
</div>

<style>
	.stage {
		display: grid;
		place-items: center;
		min-height: calc(var(--space-9) * 2 + var(--space-8));
		margin-block: var(--space-3);
		background: radial-gradient(var(--color-panel-border) 1px, transparent 1px) center /
			var(--space-4) var(--space-4) var(--color-panel);
		border-block: 1px solid var(--color-panel-border);
	}
	.layer {
		display: grid;
		position: relative;
		place-items: center;
		background: var(--color-on-panel);
		border-radius: var(--radius-sm);
		color: var(--color-panel);
		width: min(10rem, 60%);
		aspect-ratio: 160/52;
		outline: 1px solid var(--paper-blue);
		outline-offset: var(--space-1);
		font-weight: var(--weight-medium);
	}
	.width,
	.height,
	.mine {
		position: absolute;
		font-size: var(--text-xs);
		line-height: 1.2;
	}
	.cursor {
		display: block;
		position: relative;
		padding: var(--space-1) var(--space-2);
		background: var(--ink);
		border-radius: var(--space-1);
	}
	svg {
		position: absolute;
		width: var(--space-4);
		height: auto;
		fill: var(--ink);
		stroke: var(--color-panel);
		bottom: 100%;
		right: 95%;
	}
	.width {
		--ink: var(--paper-blue);
		left: 90%;
		bottom: calc(100% + var(--space-5));
	}
	.width svg {
		bottom: auto;
		top: 95%;
		right: 60%;
		rotate: -90deg;
	}
	.height {
		--ink: var(--paper-yellow);
		left: 22%;
		top: calc(100% + var(--space-5));
	}
	.mine {
		--ink: var(--color-panel-accent);
		right: 79%;
		bottom: calc(100% + var(--space-5));
	}
	.mine svg {
		bottom: auto;
		top: 95%;
		left: 95%;
		rotate: 165deg;
	}
	.undone {
		opacity: 0;
	}
	.action {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: var(--space-3);
	}
	button {
		padding-inline: var(--space-3);
	}
	:global(html:not([data-js])) .action {
		display: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.experiment:global(.in) .cursor,
		.name {
			animation: place var(--motion-enter) var(--ease) backwards;
		}
		.height .cursor {
			animation-delay: var(--motion-slow);
		}
		.mine .cursor {
			animation-delay: var(--motion-enter);
		}
		.mine {
			transition: opacity var(--motion-slow);
		}
	}
	@keyframes place {
		from {
			opacity: 0;
			transform: translateY(var(--space-2));
		}
	}
</style>

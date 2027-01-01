<script>
	let talking = $state(false);
</script>

<div class="focus" class:talking>
	<div class="meta">My living room · illustration</div>
	<svg viewBox="0 0 400 200" aria-hidden="true">
		<!-- The acoustic focus moves. The speaker stays put. -->
		<g transform="translate(200 105)">
			<g class="aim">
				<path class="beam" d="M0 0L109 -57Q133 0 109 57Z" />
				<path class="signal" d="M96 -30q-22 30 0 60m11-79q-34 49 0 98" />
			</g>
			<circle r="70" class="base" />
			<circle r="54" />
			{#each Array(24).keys() as i (i)}
				<circle
					transform={'rotate(' + i * 15 + ')'}
					cx="62"
					r="2.6"
					class:lit={Math.cos((i * Math.PI) / 12) * (talking ? -1 : 1) > 0.94}
				/>
			{/each}
			{#each [0, 90, 180, 270] as deg (deg)}
				<circle transform={'rotate(' + deg + ')'} r="4" cx="-42" />
			{/each}
			<path d="M-26 0h6l4-11 6 25 8-39 6 45 6-30 5 16 5-6h6" class="signal" />
		</g>
		<g class:active={talking}>
			<circle cx="40" cy="90" r="13" />
			<path d="M16 134v-7a24 19 0 0 1 48 0v7Z" />
			{#if talking}<path class="signal" d="M61 84q6 6 0 12m6-18q12 12 0 24" />{/if}
		</g>
		<g class:active={!talking}>
			<rect x="327" y="80" width="66" height="43" rx="4" />
			<path d="M360 123v9m-15 0h30M334 101h7l5-11 5 22 6-17 7 13 5-18 7 11h9" />
		</g>
	</svg>
	<div class="labels"><span>Me</span><span>Satellite</span><span>TV</span></div>
	<button onclick={() => (talking = !talking)}
		>{talking ? 'End the conversation' : 'Say “Alice”'}</button
	>
	<p aria-live="polite">
		{#if talking}
			The microphones stay pointed my way until we’re done. The TV can keep talking.
		{:else}
			I’ve stopped talking. The TV hasn’t. If the speaker follows the loudest voice, guess who wins.
		{/if}
	</p>
</div>

<style>
	svg {
		display: block;
		width: 100%;
		max-width: 25rem;
		margin: auto;
		stroke: var(--color-panel-muted);
		stroke-width: 2;
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.base {
		fill: var(--color-panel);
	}
	.aim {
		transition: rotate var(--motion-enter) var(--ease);
	}
	.talking .aim {
		rotate: 180deg;
	}
	.beam {
		fill: var(--color-panel-accent);
		opacity: 0.15;
		stroke: none;
	}
	.active,
	.signal,
	.lit {
		stroke: var(--color-panel-accent);
	}
	.lit {
		fill: var(--color-panel-accent);
		filter: drop-shadow(0 0 4px var(--color-panel-accent));
	}
	.labels {
		display: grid;
		grid-template-columns: 1fr 3fr 1fr;
		text-align: center;
		max-width: 25rem;
		margin: auto;
	}
	.focus:not(.talking) .labels span:last-child,
	.talking .labels span:first-child {
		color: var(--color-panel-accent);
	}
	button {
		width: 100%;
		margin-block: var(--space-4);
	}
	:global(html:not([data-js])) button {
		display: none;
	}
</style>

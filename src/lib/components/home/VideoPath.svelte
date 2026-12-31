<script>
	import { medopticCart, publication } from '$lib/data/experience.js';
	import { inview } from '$lib/utils/inview.js';

	const stops = [
		{ label: 'Cart', detail: medopticCart },
		{
			label: 'Video',
			detail:
				'We patented a way to correct image distortion that made 4K VR transmission and rendering 98 times faster.'
		},
		{
			label: 'Cloud',
			detail:
				'Our WebRTC streams support 100+ viewers. I took over the move to Google Cloud midway. We kept 99.9% uptime over six months.'
		},
		{
			label: 'Headset',
			detail:
				'Could doctors learn this way? I co-wrote the proposals that secured over $2.5 million in NIH funding for our research.'
		}
	];
	let active = $state(0);
	let exploring = $state(false);
</script>

<div use:inview class="stream">
	<p class="meta">Operating room → remote physician</p>
	<div
		class="path"
		class:exploring
		style:--stage={active}
		role="group"
		aria-label="Explore the video stream"
	>
		{#each stops as stop, i (stop.label)}
			<button
				aria-pressed={i === active}
				onclick={() => {
					exploring = true;
					active = i;
				}}
			>
				<svg viewBox="0 0 80 80" aria-hidden="true">
					{#if i === 0}
						<path
							d="M32 15V8h16v7M24 16h32v21H24zM30 30l6-6 6 5 4-5 5 5M38 38v23m4-23v23M22 63h36M26 44h28v8H26zM15 20v19l9 5M11 13h8v8h-8zM56 44l9-5V20M61 13h8v8h-8z"
						/>
						<circle cx="26" cy="68" r="3" /><circle cx="54" cy="68" r="3" />
					{:else if i === 1}
						<path d="M14 20h52v40H14zM21 27h38v26H21zM35 32v16l13-8z" />
						{#each [24, 32, 40, 48, 56] as x (x)}<path d={'M' + x + ' 13v7m0 40v7'} />{/each}
					{:else if i === 2}
						<path
							d="M23 54a13 13 0 0 1-2-26 19 19 0 0 1 37 3 12 12 0 0 1-1 23M33 53V34l-6 6m6-6 6 6m8 4v19l-6-6m6 6 6-6"
						/>
					{:else}
						<path
							d="M14 35v-4a26 17 0 0 1 52 0v4M20 30a20 10 0 0 1 40 0M11 36Q40 26 69 36v17q0 7-9 7H49l-6-7h-6l-6 7H20q-9 0-9-7zM11 39H6v12h5M69 39h5v12h-5M20 43h11m-11 5h6"
						/>
					{/if}
				</svg>
				{stop.label}
			</button>
		{/each}
	</div>
	<div class="detail" aria-live="polite">
		{#each stops as stop, i (stop.label)}
			<p class:inactive={i !== active}>{stop.detail}</p>
		{/each}
	</div>
	<p class="finding">{publication.finding}</p>
</div>

<style>
	.path {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		margin-block: var(--space-5);
	}
	button {
		position: relative;
		padding: var(--space-2) 0;
	}
	svg {
		display: block;
		width: min(80%, 5rem);
		margin: 0 auto var(--space-1);
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.path::after {
		content: '';
		position: absolute;
		width: var(--space-2);
		height: var(--space-2);
		border-radius: 50%;
		background: var(--color-panel-accent);
		bottom: -3px;
		left: calc(12.5% + var(--stage) * 25% - var(--space-1));
		transition: left var(--motion-slow) var(--ease);
		pointer-events: none;
	}
	.stream:global(.armed.in) .path:not(.exploring)::after {
		animation: send calc(var(--motion-note) * 2) var(--ease);
	}
	@keyframes send {
		50% {
			left: calc(87.5% - var(--space-1));
		}
	}
	.detail {
		display: grid;
		padding-bottom: var(--space-4);
	}
	.detail p {
		grid-area: 1 / 1;
	}
	:global(html[data-js]) .inactive {
		visibility: hidden;
	}
	:global(html:not([data-js])) .detail {
		display: grid;
		gap: var(--space-3);
	}
	:global(html:not([data-js])) .detail p {
		grid-area: auto;
	}
	.finding {
		border-top: 1px solid var(--color-panel-border);
		padding-top: var(--space-4);
		color: var(--color-panel-accent);
	}
	:global(html:not([data-js])) .path {
		display: none;
	}
</style>

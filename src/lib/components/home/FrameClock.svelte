<script>
	import { sampleFrames } from '$lib/utils/frame-timing.js';
	import { inview } from '$lib/utils/inview.js';

	// Slow down one illustrative deadline when two, one and zero pictures arrive.
	const feeds = sampleFrames(6, false).sources.reverse();
	const labels = ['No new frame', 'One new frame', 'Two new frames'];
	let replay = $state(0);
</script>

{#snippet picture(camera = 0, frame = 0)}
	<svg viewBox="0 0 160 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
		{#if camera === 0}
			<!-- A surgeon leaning over the table. -->
			<rect width="160" height="96" fill="var(--color-panel-border)" />
			<path
				d="M14 0v96M22 0v96M127 0v96M136 0v96"
				stroke="var(--color-panel-raised)"
				stroke-width="4"
			/>
			<path d="M30 96q3-25 30-28l19-7 28 9q20 4 26 26" fill="var(--paper-blue)" />
			<path d="M54 72l26 21 26-22" fill="var(--color-panel)" />
			<g transform={'rotate(' + (frame - 10) * 5 + ' 80 72)'}>
				<path d="M55 31Q52 72 80 79Q105 76 105 28Z" fill="var(--color-panel-accent)" />
				<path
					d="M53 37Q38 16 61 11Q87 -4 103 13Q118 20 105 36Q78 28 53 37"
					fill="var(--paper-blue)"
				/>
				<path d="M53 35Q79 26 105 34" stroke="var(--color-panel)" fill="none" stroke-width="3" />
				<path
					d="M64 42l9 2m13 0 9-2"
					stroke="var(--color-panel)"
					stroke-linecap="round"
					stroke-width="3"
				/>
				<path d="M55 49L80 44 104 49 98 69 80 79 60 69Z" fill="var(--color-on-panel)" />
				<path d="M62 55h35m-33 6h31m-26 6h20" stroke="var(--paper-blue)" stroke-width="2" />
			</g>
		{:else if camera === 1}
			<rect width="160" height="96" fill="var(--color-panel-raised)" />
			<path d="M0 76L45 0M118 0l42 72" stroke="var(--color-panel-border)" stroke-width="5" />
			<g transform={'translate(' + (80 + (frame - 6) * 8) + ' 49)'}>
				<circle r="40" fill="var(--paper-blue)" />
				<circle r="35" fill="var(--color-panel)" />
				{#each Array(8).keys() as i (i)}
					<circle
						cy="-23"
						transform={'rotate(' + i * 45 + ')'}
						r="7"
						fill="var(--color-on-panel)"
					/>
				{/each}
				<circle r="10" fill="var(--paper-yellow)" />
			</g>
		{:else}
			<rect width="160" height="96" fill="var(--color-code-bg)" />
			{#each Array(7).keys() as i (i)}
				<path d={'M0 ' + i * 16 + 'h160M' + (i * 24 + 8) + ' 0v96'} stroke="var(--color-panel)" />
			{/each}
			<path
				d="M0 51h20l7-7 6 7h12l6 9 8-39 9 54 7-24h11q7-17 15 0h19l7-7 6 7h27"
				stroke="var(--color-panel-accent)"
				stroke-width="3"
				fill="none"
				stroke-linejoin="round"
			/>
		{/if}
	</svg>
{/snippet}

<div class="recording" use:inview>
	<div class="meta">Three cameras · in slow motion</div>
	{#key replay}
		<div class="inputs">
			{#each feeds as feed, camera (feed.rate)}
				<div class:held={!feed.arrivals.length}>
					<div class="pictures" aria-hidden="true">
						{#each feed.arrivals as index, i (index)}
							<div class="incoming" style:--step={i + 2 - feed.arrivals.length}>
								{@render picture(camera, index)}
							</div>
						{:else}
							<span>...</span>
						{/each}
					</div>
					{labels[feed.arrivals.length]}
				</div>
			{/each}
		</div>
		<div class="captions">
			<span>Take the newest</span>
			<span class="held">Use the last one</span>
		</div>
		<div class="output" aria-hidden="true">
			{#each feeds as feed, camera (feed.rate)}
				<div class:held={!feed.arrivals.length}>{@render picture(camera, feed.index)}</div>
			{/each}
		</div>
	{/key}
	<div class="footer">
		<span>One recording</span>
		<button onclick={() => replay++}>Replay</button>
	</div>
	<p>
		The third camera’s running late. I keep its last picture in a buffer so the other two don’t have
		to wait.
	</p>
</div>

<style>
	.inputs,
	.captions {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-2);
		text-align: center;
		font-size: var(--text-sm);
		line-height: 1.2;
		text-wrap: balance;
	}
	.inputs {
		margin-block: var(--space-5) var(--space-3);
	}
	.pictures {
		position: relative;
		margin: 0 var(--space-1) var(--space-2);
		aspect-ratio: 5/3;
		display: grid;
		place-items: center;
	}
	.incoming {
		position: absolute;
		inset: 0;
		border: 1px solid var(--color-panel-muted);
	}
	.incoming:first-child:not(:last-child) {
		translate: var(--space-1) calc(-1 * var(--space-1));
		rotate: 3deg;
	}
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
	.held {
		color: var(--color-panel-accent);
	}
	.held .pictures {
		border: 1px dashed currentColor;
		font: var(--weight-medium) var(--text-xl) / 1 var(--font-mono);
		padding-bottom: var(--space-3);
	}
	.captions {
		align-items: start;
		font-size: var(--text-xs);
		color: var(--color-panel-muted);
		margin-bottom: var(--space-2);
	}
	.captions span {
		border-top: 1px solid;
		padding-top: var(--space-2);
	}
	.captions span:first-child {
		grid-column: span 2;
	}
	.output {
		display: grid;
		grid-template-columns: 2fr 1fr;
		grid-template-rows: 1fr 1fr;
		aspect-ratio: 5/2;
		gap: 2px;
		outline: 1px solid var(--color-panel-muted);
	}
	.output div {
		min-width: 0;
		min-height: 0;
	}
	.output div:first-child {
		grid-row: span 2;
	}
	.output .held {
		outline: 2px solid;
		outline-offset: -2px;
	}
	.footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-block: var(--space-2);
	}
	.footer span::before {
		content: '';
		display: inline-block;
		width: var(--space-2);
		height: var(--space-2);
		background: var(--color-panel-accent);
		border-radius: 50%;
		margin-right: var(--space-2);
	}
	button {
		padding-inline: var(--space-3);
	}
	:global(html:not([data-js])) button {
		display: none;
	}
	@media (prefers-reduced-motion: reduce) {
		button {
			display: none;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.recording:global(.armed):not(:global(.in)) :is(.incoming, .output, .captions) {
			opacity: 0;
		}
		.recording:global(.in) :is(.incoming, .output, .captions) {
			animation: arrive var(--motion-enter) var(--ease) calc(var(--step, 2) * var(--motion-enter))
				backwards;
		}
		.output {
			--step: 3;
		}
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(calc(-1 * var(--space-3)));
		}
	}
</style>

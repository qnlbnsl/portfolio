<script>
	import { sampleFrames } from '$lib/utils/frame-timing.js';
	import { inview } from '$lib/utils/inview.js';

	// Slow down one illustrative deadline when two, one and zero pictures arrive.
	const [monitor, lamp, surgeon] = sampleFrames(6, false).sources;
	const examples = [
		{ view: 'surgeon', feed: surgeon },
		{ view: 'lamp', feed: lamp },
		{ view: 'monitor', feed: monitor }
	];
	const overlays = [
		{ view: 'lamp', feed: lamp },
		{ view: 'scan' },
		{ view: 'table' },
		{ view: 'drip' },
		{ view: 'tools' },
		{ view: 'breath' },
		{ view: 'xray' },
		{ view: 'monitor', feed: monitor }
	];
	const labels = ['No new frame', 'One frame', 'Two frames'];
	let replay = $state(0);
</script>

{#snippet picture(view = 'surgeon', frame = 0, eye = 0)}
	<svg viewBox="0 0 160 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
		{#if view === 'surgeon'}
			<!-- A surgeon leaning over the table. -->
			<rect width="160" height="96" fill="var(--color-panel-border)" />
			<path
				transform={'translate(' + -eye * 2 + ' 0)'}
				d="M14 0v96M22 0v96M127 0v96M136 0v96"
				stroke="var(--color-panel-raised)"
				stroke-width="4"
			/>
			<g transform={'translate(' + eye * 2 + ' 0)'}>
				<path d="M30 96q3-25 30-28l19-7 28 9q20 4 26 26" fill="var(--paper-blue)" />
				<path d="M54 72l26 21 26-22" fill="var(--color-panel)" />
				<g class="head"
					><g transform={'rotate(' + (frame - 10) * 5 + ' 80 72)'}>
						<path d="M55 31Q52 72 80 79Q105 76 105 28Z" fill="var(--color-panel-accent)" />
						<path
							d="M53 37Q38 16 61 11Q87 -4 103 13Q118 20 105 36Q78 28 53 37"
							fill="var(--paper-blue)"
						/>
						<path
							d="M53 35Q79 26 105 34"
							stroke="var(--color-panel)"
							fill="none"
							stroke-width="3"
						/>
						<path
							d="M64 42l9 2m13 0 9-2"
							stroke="var(--color-panel)"
							stroke-linecap="round"
							stroke-width="3"
						/>
						<path d="M55 49L80 44 104 49 98 69 80 79 60 69Z" fill="var(--color-on-panel)" />
						<path d="M62 55h35m-33 6h31m-26 6h20" stroke="var(--paper-blue)" stroke-width="2" />
					</g>
				</g></g
			>
			<path
				transform={'translate(' + eye * 6 + ' 0)'}
				d="M-8 86Q24 70 65 96H-8ZM115 96Q144 77 168 83V96Z"
				fill="var(--color-panel-raised)"
			/>
		{:else if view === 'lamp'}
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
		{:else if view === 'drip'}
			<rect width="160" height="96" fill="var(--color-panel-border)" />
			<path d="M45 0v96M45 9h35v9" fill="none" stroke="var(--paper-blue)" stroke-width="4" />
			<rect x="58" y="16" width="44" height="51" rx="8" fill="var(--color-on-panel)" />
			<path d="M63 37q8-5 17 0t17 0v23H63Z" fill="var(--paper-blue)" />
			<path d="M80 67v29" stroke="var(--color-on-panel)" stroke-width="4" />
			<circle class="drop" cx="80" cy="86" r="5" fill="var(--paper-blue)" />
		{:else if view === 'scan'}
			<path d="M80 7 14 61Q80 119 146 61Z" fill="var(--color-panel-border)" />
			<g fill="none" stroke="var(--paper-blue)" stroke-width="3">
				<path d="M51 32Q80 57 109 32M25 53Q80 101 135 53" stroke-dasharray="3 4" />
				<path d="M38 45q21 22 38 6t46-5M30 52q25 19 46 7t51-9" />
			</g>
			<path class="scan" d="M80 7v80" stroke="var(--color-on-panel)" stroke-width="2" />
		{:else if view === 'tools'}
			<rect
				x="8"
				y="10"
				width="144"
				height="76"
				rx="10"
				fill="var(--color-panel-raised)"
				stroke="var(--paper-blue)"
				stroke-width="3"
			/>
			<g stroke="var(--paper-blue)" stroke-width="4" fill="none">
				<circle cx="36" cy="29" r="9" /><circle cx="36" cy="55" r="9" />
				<path d="M45 29 129 54 100 40M45 55 129 30 100 43M32 71h92" />
			</g>
		{:else if view === 'breath'}
			<path
				d="M0 48h160M40 0v96M80 0v96M120 0v96"
				stroke="var(--color-panel-raised)"
				stroke-width="2"
			/>
			<path
				class="wave"
				d="M0 70q14 0 21-28t19-2 17 30h23q14 0 21-28t19-2 17 30h23q14 0 21-28t19-2 17 30h23"
				fill="none"
				stroke="var(--paper-blue)"
				stroke-width="4"
			/>
		{:else if view === 'xray'}
			<path d="M80 0v96" stroke="var(--color-panel-border)" stroke-width="11" />
			<g stroke="var(--paper-blue)" stroke-width="4" fill="none">
				{#each [1, -1] as side (side)}
					<g transform={'translate(80 0) scale(' + side + ' 1)'}>
						{#each [18, 30, 42, 54, 66] as y (y)}
							<path d={'M3 ' + y + 'q40-13 44 5t-33 6'} />
						{/each}
					</g>
				{/each}
			</g>
		{:else if view === 'table'}
			<rect width="160" height="96" fill="var(--color-panel-border)" />
			<rect x="15" y="23" width="130" height="50" rx="14" fill="var(--color-on-panel)" />
			<circle cx="37" cy="48" r="14" fill="var(--color-panel-raised)" />
			<rect x="53" y="26" width="88" height="44" rx="8" fill="var(--paper-blue)" />
			<path d="M62 0l26 32M132 96l-20-32" stroke="var(--color-panel)" stroke-width="13" />
			<circle cx="88" cy="32" r="9" fill="var(--paper-yellow)" />
			<circle cx="112" cy="64" r="9" fill="var(--paper-yellow)" />
		{:else if view === 'monitor'}
			<rect width="160" height="96" fill="var(--color-code-bg)" />
			{#each Array(7).keys() as i (i)}
				<path d={'M0 ' + i * 16 + 'h160M' + (i * 24 + 8) + ' 0v96'} stroke="var(--color-panel)" />
			{/each}
			<path
				transform={'translate(' + (frame % 8) * 4 + ' 0)'}
				d="M-32 51h36l7-7 6 7h12l6 9 8-39 9 54 7-24h11q7-17 15 0h19l7-7 6 7h43"
				stroke="var(--color-panel-accent)"
				stroke-width="3"
				fill="none"
				stroke-linejoin="round"
			/>
		{/if}
	</svg>
{/snippet}

<div class="recording" use:inview>
	<div class="meta">In 33 milliseconds...</div>
	{#key replay}
		<div class="inputs">
			{#each examples as { view, feed } (view)}
				<div class:held={!feed.arrivals.length}>
					<div class="pictures" aria-hidden="true">
						{#each feed.arrivals as index, i (index)}
							<div class="incoming" style:--step={i + 2 - feed.arrivals.length}>
								{@render picture(view, index)}
							</div>
						{:else}
							<span>...</span>
						{/each}
					</div>
					{labels[feed.arrivals.length]}
				</div>
			{/each}
		</div>
		<div class="output" aria-hidden="true">
			{#each ['Left eye', 'Right eye'] as label, i (label)}
				<div class="eye">
					{@render picture('surgeon', surgeon.index, i ? -1 : 1)}
					<span>{label}</span>
				</div>
			{/each}
			{#each overlays as { view, feed }, i (view)}
				<div class="overlay" class:held={feed?.arrivals.length === 0} style:--slot={i}>
					{@render picture(view, feed?.index)}
				</div>
			{/each}
		</div>
	{/key}
	<div class="footer">
		<span class="meta">Stereoscopic video + 8 overlays</span>
		<button onclick={() => replay++}>Replay</button>
	</div>
	<p>
		I take the newest frame from each feed. The heart monitor didn’t send one? I use its last frame
		from the buffer and keep recording.
	</p>
</div>

<style>
	.meta {
		text-wrap: balance;
	}
	.inputs {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-2);
		text-align: center;
		font-size: var(--text-sm);
		line-height: 1.2;
		text-wrap: balance;
		margin-block: var(--space-5) var(--space-4);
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
	.output {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		grid-template-rows: 2fr 1fr 1fr;
		aspect-ratio: 16/9;
		gap: 2px;
		margin-top: var(--space-2);
		background: var(--color-code-bg);
		outline: 1px solid var(--color-panel-muted);
	}
	.output > div {
		min-height: 0;
		overflow: hidden;
	}
	.eye {
		grid-column: span 2;
		position: relative;
	}
	.eye span {
		position: absolute;
		left: 0;
		bottom: 0;
		padding-inline: var(--space-1);
		background: var(--color-code-bg);
		font: var(--text-xs) / 1.3 var(--font-body);
	}
	.output .held {
		outline: 2px solid;
		outline-offset: -2px;
	}
	.footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		margin-block: var(--space-2);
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
		.recording:global(.armed):not(:global(.in)) :is(.incoming, .eye, .overlay) {
			opacity: 0;
		}
		.recording:global(.in) :is(.incoming, .eye, .overlay) {
			animation: arrive var(--motion-enter) var(--ease) calc(var(--step) * var(--motion-enter))
				backwards;
		}
		.eye {
			--step: 3;
		}
		.overlay {
			--step: calc(3.5 + var(--slot) / 6);
		}
		/* Both eyes sample the same motion. Only the viewpoint changes. */
		.recording:global(.in) .eye .head {
			transform-origin: 80px 72px;
			animation: lean calc(4 * var(--motion-enter)) ease-in-out calc(3 * var(--motion-enter))
				backwards;
		}
		.recording:global(.in) .overlay :is(.scan, .drop, .wave) {
			animation: feed calc(3 * var(--motion-enter)) linear calc(4 * var(--motion-enter)) backwards;
		}
		.scan {
			transform-origin: 80px 7px;
			--start: rotate(-45deg);
			transform: rotate(45deg);
		}
		.drop {
			--start: translateY(-16px);
		}
		.wave {
			transform: translateX(-80px);
		}
	}
	@keyframes feed {
		from {
			transform: var(--start, none);
		}
	}
	@keyframes lean {
		0% {
			transform: rotate(-5deg);
		}
		55% {
			transform: rotate(-14deg);
		}
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(calc(-1 * var(--space-3)));
		}
	}
</style>

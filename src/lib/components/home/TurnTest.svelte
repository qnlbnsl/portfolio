<script>
	let turns = $state(0);
	const angle = $derived(turns * 45);
	const led = $derived((24 - ((turns * 3) % 24)) % 24);
</script>

<div class="turn">
	<p class="meta">Direction test · illustration</p>
	<svg
		viewBox="0 0 400 242"
		role="img"
		aria-label="A phone stays on the left. A four-microphone speaker turns beside the wall on the right."
	>
		<defs>
			<pattern id="hatching" width="8" height="8" patternUnits="userSpaceOnUse">
				<path d="M0 8L8 0" />
			</pattern>
		</defs>
		<path d="M375 16v210" />
		<path class="wall" fill="url(#hatching)" d="M375 16h21v210h-21Z" />
		<path d="M375 56h-28v26h28m-19-15h10m-10 5h10" />
		<path d="M359 70C328 27 288 10 274 46" />
		<g transform="translate(18 76)">
			<rect width="50" height="91" rx="9" />
			<path d="M19 8h12M18 83h14" />
			<path class="signal" d="M9 46h5l3-10 5 24 6-36 5 30 3-8h5" />
		</g>
		<path class="signal" d="M90 105q12 16 0 32m14-44q22 28 0 56m15-69q31 41 0 82" />
		<path class="line" d="M145 121H182" />
		<g transform="translate(263 121)">
			<circle r="85" class="base" />
			<g class="disk" style:rotate={angle + 'deg'}>
				{#each Array(24).keys() as i (i)}
					<circle
						transform={'rotate(' + i * 15 + ')'}
						cx="-74"
						r={i === led ? 5 : 2.7}
						class:lit={i === led}
					/>
				{/each}
				<circle r="60" />
				{#each [0, 90, 180, 270] as deg (deg)}
					<circle transform={'rotate(' + deg + ')'} r="5" cx="-49" />
				{/each}
				<path class="marker" d="M-37 0l14-7v14Z" />
				<circle r="13" class="center" />
				<path d="M-5 0H5M0 -5V5" />
			</g>
		</g>
	</svg>
	<p class="reading" aria-live="polite">Light {led + 1} of 24 <span>{led * 15}°</span></p>
	<div class="controls">
		<button onclick={() => turns--}>↶ Turn left 45°</button>
		<button onclick={() => turns++}>Turn right 45° ↷</button>
	</div>
	<p>
		The light facing the phone tells me where the voice should be coming from. I compare that with
		where the microphones think it is.
	</p>
</div>

<style>
	svg {
		display: block;
		width: 100%;
		max-width: 25rem;
		margin: var(--space-2) auto;
		stroke: var(--color-panel-muted);
		stroke-width: 1.8;
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.base {
		fill: var(--color-panel);
	}
	.center {
		fill: var(--color-panel-raised);
	}
	.disk {
		transition: rotate var(--motion-slow) var(--ease);
	}
	.wall {
		stroke: none;
	}
	.signal,
	.line {
		stroke: var(--color-panel-accent);
		stroke-width: 2.5;
	}
	.line {
		stroke-dasharray: 3 6;
	}
	.lit,
	.marker {
		fill: var(--color-panel-accent);
		stroke: var(--color-panel-accent);
	}
	.lit {
		filter: drop-shadow(0 0 5px var(--color-panel-accent));
	}
	.reading,
	.controls {
		display: flex;
		gap: var(--space-2);
		justify-content: space-between;
	}
	.reading {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--color-panel-accent);
	}
	.controls {
		margin-block: var(--space-2) var(--space-4);
	}
	button {
		flex: 1;
		padding: var(--space-1);
	}
	:global(html:not([data-js])) .controls {
		display: none;
	}
</style>

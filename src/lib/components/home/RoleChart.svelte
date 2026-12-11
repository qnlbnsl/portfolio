<script>
	import { inview } from '$lib/utils/inview.js';

	/**
	 * Every role as a bar on one axis of years. Move a pointer (or a finger)
	 * across it and a line follows: the roles held that month light up and a
	 * readout counts them. At rest the line sits on today.
	 *
	 * @type {{
	 *   timeline: {yearWidth: number, years: {year: number, at: number}[], rows: {id: string, title: string, period: string, current: boolean, at: number, span: number}[]},
	 *   label: (period: string) => string,
	 *   href: (id: string) => string
	 * }}
	 */
	let { timeline, label, href } = $props();

	const MONTHS = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec'
	];
	const origin = $derived(timeline.years[0].year * 12);
	const total = $derived((12 * 100) / timeline.yearWidth);

	/** Where the line is, as a percentage of the axis. */
	let at = $state(99.5);
	let scrubbing = $state(false);
	/** @type {HTMLElement | undefined} */
	let axis = $state();

	/** @param {{at: number, span: number}} row */
	const holds = (row) => at >= row.at && at < row.at + row.span;
	const count = $derived(timeline.rows.filter(holds).length);
	const month = $derived.by(() => {
		const m = Math.min(origin + total - 1, Math.floor(origin + (at / 100) * total));
		return `${MONTHS[m % 12]} ${Math.floor(m / 12)}`;
	});

	/** @param {PointerEvent} event */
	function move(event) {
		if (!axis) return;
		const box = axis.getBoundingClientRect();
		const x = (event.clientX - box.left) / box.width;
		if (x < 0 || x > 1) return rest();
		at = Math.min(99.5, x * 100);
		scrubbing = true;
	}
	function rest() {
		at = 99.5;
		scrubbing = false;
	}
</script>

<div class="chart-wrap" use:inview>
	<div class="chart-head">
		<p class="hint meta">Move across the years to see how many I held at once.</p>
		<p class="legend meta">
			<span class="key current"></span>Current
			<span class="key"></span>Earlier
		</p>
	</div>
	<ol
		class="chart"
		class:scrubbing
		style="--year: {timeline.yearWidth}%; --at: {at}%"
		onpointermove={move}
		onpointerleave={rest}
		onpointercancel={rest}
	>
		<li class="axis" aria-hidden="true">
			<span></span>
			<span class="track" bind:this={axis}>
				{#each timeline.years as tick (tick.year)}
					<span class="tick meta" style="left: {tick.at}%">{tick.year}</span>
				{/each}
				<span class="readout meta" class:flip={at > 62}>
					{scrubbing ? month : 'Today'} · <strong>{count}</strong>
					{count === 1 ? 'job' : 'jobs'}
				</span>
			</span>
		</li>
		{#each timeline.rows as role, i (role.id)}
			<li class:on={holds(role)} style="--n: {i}">
				<a class="chart-label" href={href(role.id)}>
					<span class="chart-title">{role.title}</span>
					<span class="meta">{label(role.period)}</span>
				</a>
				<span class="track" aria-hidden="true">
					<span
						class="bar"
						class:current={role.current}
						style="left: {role.at}%; width: {role.span}%"
					></span>
					<span class="line"></span>
				</span>
			</li>
		{/each}
	</ol>
</div>

<style>
	.chart-wrap {
		--label: 18rem;
		margin-top: var(--space-7);
	}
	.chart-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-5);
		padding-bottom: var(--space-3);
		border-bottom: 1px solid var(--color-border-strong);
	}
	.legend {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}
	.key {
		width: 1.5rem;
		height: 0.625rem;
		border-radius: var(--radius-sm);
		background: var(--color-text);
	}
	.key.current {
		background: var(--color-accent);
	}
	.key:not(:first-child) {
		margin-left: var(--space-4);
	}
	.chart {
		list-style: none;
		touch-action: pan-y;
		cursor: col-resize;
	}
	.chart li {
		display: grid;
		grid-template-columns: var(--label) minmax(0, 1fr);
		gap: 0 var(--space-6);
		border-bottom: 1px solid var(--color-border);
	}
	.chart-label {
		display: grid;
		gap: var(--space-1);
		padding-block: var(--space-3);
		text-decoration: none;
		cursor: pointer;
	}
	.chart-title {
		font-size: var(--text-md);
		font-weight: var(--weight-medium);
		line-height: 1.3;
		transition: color var(--motion-fast) var(--ease);
	}
	.chart-label:hover .chart-title,
	.scrubbing li.on .chart-title {
		color: var(--color-accent);
	}
	/* A hairline at every January, drawn by the track itself. */
	.track {
		position: relative;
		min-height: 1.75rem;
		background-image: linear-gradient(to right, var(--color-border) 1px, transparent 1px);
		background-size: var(--year) 100%;
	}
	.axis .track {
		min-height: 2.25rem;
	}
	.tick {
		position: absolute;
		top: 0;
		padding-left: var(--space-2);
		line-height: 2.25rem;
	}
	.bar {
		position: absolute;
		top: 50%;
		height: 0.875rem;
		margin-top: -0.4375rem;
		border-radius: var(--radius-sm);
		background: var(--color-text);
		transform-origin: left center;
		transition:
			opacity var(--motion-fast) var(--ease),
			transform var(--motion-slow) var(--ease);
	}
	.bar.current {
		background: var(--color-accent);
	}
	.scrubbing li:not(.on) .bar {
		opacity: 0.22;
	}
	.scrubbing li.on .bar {
		transform: scaleY(1.35);
	}

	/* The line: one segment per row, so it reads as one rule down the chart. */
	.line {
		position: absolute;
		top: 0;
		bottom: -1px;
		left: var(--at);
		width: 2px;
		margin-left: -1px;
		background: var(--color-accent);
		pointer-events: none;
	}
	.readout {
		position: absolute;
		top: 50%;
		left: var(--at);
		z-index: 1;
		padding: 0.15rem var(--space-2);
		border-radius: var(--radius-sm);
		background: var(--color-accent);
		color: var(--color-primary-contrast);
		white-space: nowrap;
		transform: translate(0.5rem, -50%);
		pointer-events: none;
	}
	.readout.flip {
		transform: translate(calc(-100% - 0.5rem), -50%);
	}
	.readout strong {
		font-weight: var(--weight-medium);
	}

	/* On arrival, the bars draw themselves in, oldest first. */
	:global(.armed) .bar {
		transform: scaleX(0);
	}
	:global(.armed.in) .bar {
		transform: none;
		transition:
			transform 900ms var(--ease) calc(var(--n) * 110ms),
			opacity var(--motion-fast) var(--ease);
	}
	:global(.armed) .line,
	:global(.armed) .readout {
		opacity: 0;
	}
	:global(.armed.in) .line,
	:global(.armed.in) .readout {
		opacity: 1;
		transition: opacity var(--motion-slow) var(--ease) 1400ms;
	}

	@media (max-width: 820px) {
		.chart li {
			grid-template-columns: minmax(0, 1fr);
		}
		.chart li:not(.axis) .track {
			margin-bottom: var(--space-3);
		}
		.chart-label {
			padding-bottom: var(--space-1);
		}
		/* A phone has room for every other year. */
		.tick:nth-child(even) {
			display: none;
		}
	}
</style>

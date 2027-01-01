<script>
	/** @type {{kind: 'rack' | 'luck'}} */
	let { kind } = $props();
</script>

{#if kind === 'rack'}
	<svg viewBox="0 0 176 100" aria-hidden="true">
		<!-- A cabinet, its patch leads, and the plumbing next door. -->
		<path d="M41 10 96 8l2 80-55 2z M96 8l14 7 3 68-15 5 M96 12l12 6 M49 90v4h6v-4m33-1v4h6v-5" />
		<path
			d="M47 16l43-2v13l-43 1z M48 33l42-2 1 12-43 1z M48 49l43-1 1 12-43 1z M49 66l43-1 1 17-44 1z"
		/>
		<path
			d="M53 22h12m-12 2h8m-7 14 13-1m-13 18h14m-14 17h31m-31 5 30-1M103 25l1 19m1-15v17M48 87l44-1"
		/>
		<path
			class="red"
			d="M77 21h1m6-1h1m-7 17h1m6-1h1m-9 17h1m6 0h1M55 24C34 50 29 15 28 48S55 62 57 54M85 38q18 22 11 29"
		/>
		<path d="M122 9h14q6 0 6 7l1 18 5 1v8l-18-1v-7l5-1-2-16-11-1M127 6v14" />
		<path class="red" d="M140 48c-1 6-8 11-7 15 1 9 15 8 14 0-.5-4-5-11-7-15Zm-3 15 1 2" />
		<path d="M25 91q51 3 101-3M11 94h24m71-2 31-1" />
	</svg>
{:else}
	<svg viewBox="0 0 124 132" role="img" aria-label="Fingers crossed">
		<!-- Two fingers crossing above the curled fingers and thumb. -->
		<path
			d="M43 119c0-9-6-13-11-20-6-9-7-23-4-31l7-16c2-4 7-5 11-3l22 10c7 4 4 14-3 15-5 1-15-2-19-4M46 71c10 4 15 13 15 21"
		/>
		<path
			d="M40 49 58 12c4-8 16-6 14 3-1 6-19 37-19 37M64 34l12 26M46 34l-6-12c-4-10 8-14 13-5l2 4M52 50l-4-8"
		/>
		<path
			d="M72 62c0-8 12-11 16-3l4 13c2 9-10 13-14 6l-5-11M71 71c4 9 2 17-5 17-6 0-8-8-10-14M92 68c6-3 10 1 9 8l-2 13c-1 11-15 17-14 31M74 79c0 6 2 12 9 10 4-1 6-5 5-8m1 3q6 6 10 0"
		/>
		<path
			d="M43 111q18 7 42 1M40 118q23 6 49 1l1 8M40 119l-1 8M33 80q0 10 4 15m2 0 4 6M55 39l5 2m6-24-2 4M61 62l4 2"
		/>
		<path class="red" d="m16 22 11 8M15 42l9 1M84 29l12-9M89 40l14-1M77 106q-9 4-19 1" />
	</svg>
{/if}

<style>
	svg {
		display: block;
		width: 5.5em;
		max-width: 100%;
		margin-inline: auto;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	svg[role='img'] {
		width: 4.4em;
	}
	.red {
		stroke: var(--pen-red);
	}
</style>

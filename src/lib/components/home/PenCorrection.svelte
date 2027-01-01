<script>
	import { inview } from '$lib/utils/inview.js';
</script>

<span class="edit" use:inview>
	<s aria-hidden="true">expensive</s>
	<span class="sr-only">extensive</span>
	<span class="baseline" aria-hidden="true">
		<svg class="strike" viewBox="0 0 120 14" aria-hidden="true">
			<path
				pathLength="1"
				style="--at: 240ms; --speed: 210ms"
				d="M2 8.5C31 7 50 8 72 6.5S107 6 118 5.5"
			/>
			<path
				pathLength="1"
				style="--at: 455ms; --speed: 140ms"
				stroke-width="1.8"
				d="M117 6.5Q86 7 53 7.5T10 7"
			/>
		</svg>
	</span>
	<!-- Each continuous stroke gets its own clock. The writer returns to cross the t and dot the i. -->
	<svg class="word" viewBox="0 0 164 43" aria-hidden="true">
		<path
			pathLength="1"
			style="--at: 725ms; --speed: 140ms"
			d="M3 25C9 26 19 18 15 15C10 12 1 28 7 31Q11 34 21 26"
		/>
		<path
			pathLength="1"
			style="--at: 880ms; --speed: 85ms"
			stroke-width="3.1"
			d="M24 16C29 17 31 30 36 31"
		/>
		<path
			pathLength="1"
			style="--at: 990ms; --speed: 75ms"
			stroke-width="2.1"
			d="M38 15Q32 19 22 33"
		/>
		<path
			pathLength="1"
			style="--at: 1090ms; --speed: 135ms"
			d="M54 4C51 12 40 32 46 32Q49 33 57 25"
		/>
		<path
			pathLength="1"
			style="--at: 1225ms; --speed: 135ms"
			stroke-width="2.5"
			d="M57 25C66 24 73 14 67 15C61 16 53 32 62 32C67 33 73 27 78 19"
		/>
		<path
			pathLength="1"
			style="--at: 1360ms; --speed: 150ms"
			stroke-width="2.9"
			d="M79 17Q75 28 74 32C81 20 92 9 87 23C83 36 89 31 96 25"
		/>
		<path
			pathLength="1"
			style="--at: 1530ms; --speed: 115ms"
			d="M108 15C105 11 92 21 98 24C113 32 92 35 94 30"
		/>
		<path
			pathLength="1"
			style="--at: 1665ms; --speed: 90ms"
			stroke-width="3"
			d="M116 17C109 30 110 37 122 23"
		/>
		<path
			pathLength="1"
			style="--at: 1765ms; --speed: 125ms"
			d="M124 17C123 39 127 33 135 20Q139 11 136 18Q134 25 144 21"
		/>
		<path
			pathLength="1"
			style="--at: 1890ms; --speed: 145ms"
			stroke-width="2.4"
			d="M143 25C152 24 158 14 152 15C146 16 137 32 147 32Q153 32 162 25"
		/>
		<path
			pathLength="1"
			style="--at: 2140ms; --speed: 90ms"
			stroke-width="2.2"
			d="M40 17Q48 15 61 14"
		/>
		<path pathLength="1" style="--at: 2310ms; --speed: 35ms" stroke-width="3.6" d="M120 9l-1 1.8" />
	</svg>
</span>

<style>
	.edit {
		position: relative;
		display: inline-grid;
		align-items: baseline;
		padding-top: 1.38em;
	}
	s,
	.baseline {
		grid-area: 1/1;
	}
	/* Anchor the pen half an x-height above the text baseline. */
	.baseline {
		position: relative;
		height: 0;
	}
	s {
		text-decoration: none;
	}
	svg {
		position: absolute;
		fill: none;
		stroke: var(--color-accent);
		stroke-width: 2.75;
		stroke-linecap: round;
		stroke-linejoin: round;
		pointer-events: none;
	}
	.strike {
		left: -3%;
		width: 106%;
		bottom: 0.5ex;
		transform: translateY(50%);
	}
	.word {
		left: -9%;
		width: 120%;
		bottom: 1.35em;
		rotate: -5deg;
	}
	@media screen and (prefers-reduced-motion: no-preference) {
		.edit:global(.armed) path {
			stroke-dasharray: 1;
			stroke-dashoffset: 1;
		}
		.edit:global(.in) path {
			stroke-dashoffset: 0;
			transition: stroke-dashoffset var(--speed) cubic-bezier(0.36, 0.15, 0.5, 0.96) var(--at);
		}
	}
</style>

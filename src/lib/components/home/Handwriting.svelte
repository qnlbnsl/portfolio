<script>
	import { inkWord } from './note-ink.js';
	/** @type {{text: string}} */
	let { text } = $props();
</script>

<!-- Keep words whole, allow normal line breaks and retain the original text for readers. -->
{#each text.split(' ') as word, i (i)}
	{@const ink = inkWord(word)}
	{i ? ' ' : ''}<span class="word">
		{#if ink}
			<span class="sr-only">{word}</span>
			<svg
				viewBox={'0 0 ' + ink.width + ' 162'}
				style:width={ink.width / 108 + 'em'}
				aria-hidden="true"
			>
				{#each ink.letters as letter (letter.x)}
					<path transform={'translate(' + letter.x + ' ' + letter.y + ')'} d={letter.path} />
				{/each}
			</svg>
		{:else}
			{word}
		{/if}
	</span>
{/each}

<style>
	.word {
		display: inline-block;
		max-width: 100%;
		vertical-align: middle;
		rotate: -2.3deg;
	}
	svg {
		display: block;
		max-width: 100%;
		height: auto;
		margin-block: -0.15em;
		stroke: currentColor;
		stroke-width: 8.5;
		stroke-linejoin: round;
		stroke-linecap: round;
		fill: none;
	}
	.word:nth-of-type(4n + 2) {
		rotate: 1.1deg;
		translate: 0 0.035em;
	}
	.word:nth-of-type(4n + 3) {
		rotate: -3deg;
		transform: skewX(4deg);
	}
	.word:nth-of-type(4n) {
		rotate: -0.6deg;
		translate: 0 -0.044em;
	}
</style>

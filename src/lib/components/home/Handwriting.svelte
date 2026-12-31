<script>
	/** @type {{text: string}} */
	let { text } = $props();
</script>

<!-- Keep the pen lifts between words so the line can still wrap at any text size. -->
{#each text.split(' ') as word, i (i)}{i ? ' ' : ''}<span>{word}</span>{/each}

<style>
	span {
		display: inline-block;
		max-width: 100%;
		font-weight: 555;
		rotate: -2.3deg;
	}
	span:nth-of-type(4n + 2) {
		font-weight: 490;
		rotate: 1.1deg;
		translate: 0 0.035em;
	}
	span:nth-of-type(4n + 3) {
		font-weight: 590;
		rotate: -3deg;
		transform: skewX(4deg);
	}
	span:nth-of-type(4n) {
		font-weight: 520;
		rotate: -0.6deg;
		translate: 0 -0.044em;
	}
</style>

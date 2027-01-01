<script>
	// A simulation of how Hermes OS handles one ad. The prices and the limit are
	// made up. The rules are the real ones: an ask over the limit is refused
	// without a card, an ad waits for approval, and pausing the agent takes its
	// running ad down.
	const LIMIT = 50;
	const PRICES = [20, 200];

	/** @typedef {'ready' | 'asked' | 'refused' | 'denied' | 'running' | 'paused'} Step */
	let step = $state(/** @type {Step} */ ('ready'));
	let price = $state(PRICES[0]);
	let record = $state(/** @type {string[]} */ ([]));
	/** @type {HTMLButtonElement | undefined} */
	let main = $state();

	/** @type {Record<Step, {agent: string, ad: string, action: string, message: string}>} */
	const steps = {
		ready: {
			agent: 'Working',
			ad: 'Not launched',
			action: 'Let marketing ask',
			message: `Marketing wants to buy an ad. My limit is $${LIMIT}. Pick a price.`
		},
		asked: {
			agent: 'Waiting for me',
			ad: 'Not launched',
			action: 'Approve',
			message: 'It fits the limit, so now it’s up to me. Nothing launches until I answer.'
		},
		refused: {
			agent: 'Working',
			ad: 'Not launched',
			action: 'Start over',
			message: 'That’s over the limit. The answer’s no, and nobody had to ask me.'
		},
		denied: {
			agent: 'Working',
			ad: 'Not launched',
			action: 'Start over',
			message: 'I said no. The ad never launched.'
		},
		running: {
			agent: 'Working',
			ad: 'Running',
			action: 'Pause marketing',
			message: 'The ad’s running. Now pause the agent that bought it.'
		},
		paused: {
			agent: 'Paused',
			ad: 'Taken down',
			action: 'Start over',
			message: 'Marketing stopped, and its ad came down with it.'
		}
	};
	const now = $derived(steps[step]);

	function advance() {
		if (step === 'ready') {
			const fits = price <= LIMIT;
			record = [`Marketing asked for $${price}`];
			if (!fits) record.push(`Refused: over the $${LIMIT} limit`);
			step = fits ? 'asked' : 'refused';
		} else if (step === 'asked') {
			record.push(`Kunal approved $${price}`, 'Ad launched');
			step = 'running';
		} else if (step === 'running') {
			record.push('Kunal paused marketing', 'Ad taken down');
			step = 'paused';
		} else {
			record = [];
			step = 'ready';
		}
	}

	function deny() {
		record.push(`Kunal denied $${price}`);
		step = 'denied';
		// This button is about to go, so keep the keyboard on the one that stays.
		main?.focus();
	}
</script>

<p class="meta">Hermes OS · simulation</p>
<div class="states">
	<p>Marketing agent <strong class:quiet={step === 'paused'}>{now.agent}</strong></p>
	<p>Ad <strong class:quiet={step !== 'running'}>{now.ad}</strong></p>
</div>
<p class="message" aria-live="polite">{now.message}</p>
<div class="actions">
	<div class="prices" role="group" aria-label="Price of the ad">
		{#each PRICES as amount (amount)}
			<button
				aria-pressed={price === amount}
				disabled={step !== 'ready'}
				onclick={() => (price = amount)}>${amount}</button
			>
		{/each}
	</div>
	<button bind:this={main} onclick={advance}>{now.action}</button>
	{#if step === 'asked'}<button onclick={deny}>Deny</button>{/if}
</div>
<div class="record">
	<p class="meta">The record</p>
	{#if record.length}
		<ol>
			{#each record as line (line)}<li>{line}</li>{/each}
		</ol>
	{:else}
		<p class="quiet">Nothing yet</p>
	{/if}
</div>

<style>
	.states {
		margin-block: var(--space-4);
	}
	.states p {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		justify-content: space-between;
		border-bottom: 1px solid var(--color-panel-border);
		padding-block: var(--space-3);
	}
	strong {
		color: var(--color-panel-accent);
	}
	.quiet {
		color: var(--color-panel-muted);
	}
	.message {
		/* Room for the longest message, so the buttons stay put. */
		min-height: 3lh;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		align-items: center;
		margin-block: var(--space-3) var(--space-4);
	}
	.prices {
		display: flex;
	}
	.prices button {
		padding-inline: var(--space-3);
	}
	.prices button:disabled {
		cursor: default;
	}
	.record {
		/* Room for the longest run, so the page doesn't jump. */
		min-height: calc(6lh + var(--space-5));
	}
	.record > :last-child {
		margin-top: var(--space-2);
	}
	ol {
		padding-inline-start: var(--space-5);
	}
	:global(html:not([data-js])) :is(.actions, .message, .record) {
		display: none;
	}
</style>

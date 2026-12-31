<script>
	import { onMount } from 'svelte';
	import { flip } from 'svelte/animate';
	import { fade, fly } from 'svelte/transition';
	import SplitFlap from '$lib/components/variants/SplitFlap.svelte';
	import { reducedMotion } from '$lib/utils/inview.js';

	/**
	 * The jobs told one year at a time, to show the work piling up. A small
	 * card stays on screen while the years scroll past beside it: the year
	 * flips over on a board, a short line says why the pile grew, and under
	 * it is everything I was responsible for that year, new things in red.
	 * The years list the titles I held, new ones marked with a +.
	 *
	 * On a phone the card would push the years around as it grows, so it goes,
	 * and each year shows its line and what it added instead. Screen readers
	 * get that too. Without JavaScript the card shows today.
	 *
	 * @type {{
	 *   steps: {year: number, active: {id: string, title: string}[], started: {id: string}[]}[],
	 *   duties: ({label: string, roles: string[]} | {label: string, from: number, to: number | null})[],
	 *   beats: Record<number, string>,
	 *   href: (id: string) => string
	 * }}
	 */
	let { steps, duties, beats, href } = $props();

	/**
	 * The duties held in a year: one carried by roles stays while any of them
	 * is held; one with years stays for those years.
	 */
	const held = $derived(
		steps.map((s) => {
			const ids = new Set(s.active.map((role) => role.id));
			return duties
				.filter((duty) =>
					'roles' in duty
						? duty.roles.some((id) => ids.has(id))
						: s.year >= duty.from && (duty.to === null || s.year <= duty.to)
				)
				.map((d) => d.label);
		})
	);
	/** What each year added, for the phone and for screen readers. */
	const added = $derived(
		held.map((now, i) => now.filter((d) => i === 0 || !held[i - 1].includes(d)))
	);

	const last = $derived(steps.length - 1);
	let index = $state(-1);
	const at = $derived(index < 0 ? last : index);
	const step = $derived(steps[at]);
	const now = $derived(held[at]);
	const before = $derived(new Set(at > 0 ? held[at - 1] : []));
	let still = $state(false);
	const ms = (/** @type {number} */ n) => (still ? 0 : n);

	/** @type {HTMLOListElement | undefined} */
	let list = $state();

	onMount(() => {
		still = reducedMotion();
		index = 0;
		if (!list) return;
		// The year shown is the one whose block holds the middle of the screen.
		const items = /** @type {HTMLElement[]} */ ([...list.children]);
		const pick = () => {
			const middle = innerHeight / 2;
			const found = items.findIndex((item) => {
				const box = item.getBoundingClientRect();
				return box.top <= middle && box.bottom > middle;
			});
			if (found >= 0) index = found;
			// Already scrolled past the years: show where they ended.
			else if (items[items.length - 1].getBoundingClientRect().bottom <= middle)
				index = items.length - 1;
		};
		addEventListener('scroll', pick, { passive: true });
		pick();
		return () => removeEventListener('scroll', pick);
	});
</script>

<div class="yby">
	<div class="stage" aria-hidden="true">
		<span class="year"><SplitFlap text={String(step.year)} cells={4} now tick={22} /></span>
		<div class="beat">
			{#key at}
				<p in:fade={{ duration: ms(240) }}>{beats[step.year]}</p>
			{/key}
		</div>
		<ul class="duties">
			{#each now as duty (duty)}
				<li
					class:new={at > 0 && !before.has(duty)}
					animate:flip={{ duration: ms(300) }}
					in:fly={{ y: 12, duration: ms(260) }}
					out:fly={{ y: -8, duration: ms(180) }}
				>
					{duty}
				</li>
			{/each}
		</ul>
	</div>

	<ol class="years" bind:this={list}>
		{#each steps as s, i (s.year)}
			{@const fresh = new Set(s.started.map((role) => role.id))}
			<li class:on={i === index}>
				<h3 class="meta">{s.year}{i === last ? ' · today' : ''}</h3>
				<p class="inline-beat">{beats[s.year]}</p>
				<ul class="titles">
					{#each s.active as role (role.id)}
						<li class:new={fresh.has(role.id)}>
							<span class="sign" aria-hidden="true">{fresh.has(role.id) ? '+' : ''}</span>
							<a href={href(role.id)}>{role.title}</a>
						</li>
					{/each}
				</ul>
				{#if added[i].length}
					<ul class="duties added" aria-label="New on my plate">
						{#each added[i] as duty (duty)}<li class="new">{duty}</li>{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ol>
</div>

<style>
	.yby {
		display: grid;
		width: min(100%, 52rem);
		margin-inline: auto;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		margin-top: var(--space-7);
		overflow-wrap: anywhere;
	}

	/* The card that stays put while the years scroll past. */
	.stage {
		position: sticky;
		top: var(--space-6);
		align-self: start;
		margin-right: var(--space-6);
		display: grid;
		gap: var(--space-4);
		padding: var(--space-4) var(--space-5) var(--space-5);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}
	.year {
		font-size: var(--text-2xl);
	}
	/* One line, swapped in place: room for two lines so the pills don't jump. */
	.beat {
		display: grid;
		min-height: calc(2 * 1.3em);
		font-size: var(--text-lg);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
		line-height: 1.3;
	}
	.beat p {
		grid-area: 1 / 1;
	}
	.duties {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		list-style: none;
	}
	.duties li {
		padding: 0.25rem 0.65rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		background: var(--color-bg);
		font-size: var(--text-xs);
		font-weight: var(--weight-medium);
		line-height: 1.35;
		transition:
			background var(--motion-slow) var(--ease),
			color var(--motion-slow) var(--ease),
			border-color var(--motion-slow) var(--ease);
	}
	/* New this year. */
	.duties li.new {
		border-color: var(--color-accent);
		background: var(--color-accent);
		color: var(--color-primary-contrast);
	}

	/* The years, down a line: the titles held, new ones marked. */
	.years {
		list-style: none;
		margin-left: -1px;
		border-left: 2px solid var(--color-border);
	}
	.years > li {
		position: relative;
		min-height: clamp(9rem, 16vh, 12rem);
		padding: 0 0 var(--space-6) var(--space-6);
		opacity: 0.8;
		transition: opacity var(--motion-slow) var(--ease);
	}
	.years > li:last-child {
		min-height: 0;
		padding-bottom: 0;
	}
	.years > li::before {
		content: '';
		position: absolute;
		top: 0.3rem;
		left: -7px;
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--color-bg);
		border: 2px solid var(--color-border);
		transition:
			background var(--motion-fast) var(--ease),
			border-color var(--motion-fast) var(--ease);
	}
	.years > li.on {
		opacity: 1;
	}
	.years > li.on::before {
		border-color: var(--color-accent);
		background: var(--color-accent);
	}
	h3 {
		color: var(--color-accent);
	}
	.titles {
		display: grid;
		gap: var(--space-1);
		margin-top: var(--space-3);
		list-style: none;
	}
	.titles li {
		display: flex;
		gap: var(--space-3);
		align-items: baseline;
		font-size: var(--text-md);
		color: var(--color-muted);
		line-height: 1.4;
	}
	.titles li.new {
		font-size: var(--text-xl);
		font-weight: var(--weight-display);
		letter-spacing: var(--tracking-heading);
		color: var(--color-text);
		line-height: 1.25;
	}
	.sign {
		flex: none;
		width: 1ch;
		font-family: var(--font-mono);
		font-weight: var(--weight-medium);
		color: var(--color-accent);
	}
	.titles a {
		text-decoration: none;
	}
	.titles a:hover {
		color: var(--color-accent);
	}

	/* The card says these on a computer; read aloud there, shown on a phone. */
	.inline-beat,
	.added {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (prefers-reduced-motion: reduce) {
		.years > li,
		.duties li {
			transition: none;
		}
	}

	@media (max-width: 820px) {
		.yby {
			grid-template-columns: minmax(0, 1fr);
			max-width: 40rem;
		}
		.stage {
			display: none;
		}
		.inline-beat,
		.added {
			position: static;
			width: auto;
			height: auto;
			overflow: visible;
			clip-path: none;
			white-space: normal;
		}
		.inline-beat {
			margin-top: var(--space-2);
			font-size: var(--text-lg);
			font-weight: var(--weight-display);
			letter-spacing: var(--tracking-heading);
			line-height: 1.3;
		}
		.added {
			margin-top: var(--space-3);
		}
		.years > li {
			min-height: 0;
			opacity: 1;
			padding-left: 0;
		}
		.years {
			margin-left: 0;
			border-left: none;
		}
		.years > li::before {
			display: none;
		}
		.years h3 {
			display: flex;
			align-items: center;
			gap: var(--space-3);
		}
		.years h3::before,
		.years h3::after {
			content: '';
			flex: 1;
			height: 1px;
			background: var(--color-border);
		}
		.titles li.new {
			font-size: var(--text-lg);
		}
	}
</style>

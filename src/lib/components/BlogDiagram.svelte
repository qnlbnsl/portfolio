<figure class="diagram">
	<svg
		viewBox="0 0 300 292"
		role="img"
		aria-label="A troubleshooting path: check the device, confirm the DNS response, then inspect the access point and controller."
	>
		<path
			d="M150 55v38m0 58v38"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-dasharray="4 5"
		/>
		<rect x="58" y="13" width="184" height="48" rx="9" fill="var(--color-surface)" />
		<text x="150" y="43" text-anchor="middle" font-size="18" font-weight="500"
			>Device can’t connect</text
		>
		<rect x="70" y="94" width="160" height="62" rx="9" fill="var(--color-surface)" />
		<circle cx="98" cy="124" r="10" fill="none" stroke="currentColor" stroke-width="1.5" />
		<path d="m93 124 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.5" />
		<text x="118" y="122" font-size="18" font-weight="500">DNS replies</text>
		<text x="118" y="142" font-size="14">Keep looking.</text>
		<rect x="30" y="189" width="240" height="78" rx="9" fill="var(--color-surface)" />
		<text x="150" y="221" text-anchor="middle" font-size="18" font-weight="500"
			>Check the access point</text
		>
		<text x="150" y="245" text-anchor="middle" font-size="15">Check its controller</text>
	</svg>
</figure>

<style>
	.diagram {
		margin-inline: 0;
		padding: var(--space-5);
		border-radius: var(--radius-md);
		background: var(--color-wash);
		color: var(--color-text);
	}
	svg {
		display: block;
		width: 100%;
		max-width: 420px;
		height: auto;
		margin-inline: auto;
	}
	text {
		fill: currentColor;
		font-family: var(--font-body);
	}
</style>

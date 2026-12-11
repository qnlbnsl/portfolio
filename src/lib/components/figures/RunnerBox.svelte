<script>
	import Figure from './Figure.svelte';

	/**
	 * The self-hosted CI box from the Proxmox guide: which jobs go where,
	 * what lives in the container, and how its disk is split.
	 * @type {{caption: string}}
	 */
	let { caption } = $props();

	const disks = [
		{ name: 'Root', size: 20, kept: true },
		{ name: 'Home', size: 32, kept: true },
		{ name: 'Docker', size: 64, kept: false },
		{ name: 'Scratch, and /tmp', size: 140, kept: false }
	];
	const total = disks.reduce((sum, disk) => sum + disk.size, 0);
</script>

<Figure {caption}>
	<div class="routes">
		<span class="route">
			<span class="kind">Test jobs</span>
			<span class="mono">runs-on: [self-hosted, LABEL]</span>
			<span class="to">to the box below</span>
		</span>
		<span class="route">
			<span class="kind">Deploys</span>
			<span class="mono">runs-on: ubuntu-latest</span>
			<span class="to">stay on GitHub, with the cloud identity</span>
		</span>
	</div>

	<div class="box host">
		<span class="tag">Proxmox host</span>
		<div class="box ct">
			<span class="tag">Container · Debian 13 · 64 GB · Docker inside</span>

			<div class="band">
				<span class="head">Six runners, one job each</span>
				<div class="runners">
					{#each [1, 2, 3, 4, 5, 6] as n (n)}
						<span class="runner">
							<span class="n">{n}</span>
							<span class="small">2.5 cores</span>
						</span>
					{/each}
				</div>
				<span class="note">Each has its own pnpm folder. Go is told it has 2 cores.</span>
			</div>

			<div class="band">
				<span class="head">Shared by all six</span>
				<div class="shared">
					<span class="cache">Tool cache<span class="small">Node, Go, Java</span></span>
					<span class="cache">Go caches<span class="small">modules and builds</span></span>
					<span class="cache">pnpm store<span class="small">packages</span></span>
				</div>
			</div>

			<div class="band">
				<span class="head">Docker, at a lower CPU weight</span>
				<div class="shared">
					<span class="cache">Postgres</span>
					<span class="cache">Firestore emulator</span>
				</div>
				<span class="note">Started by the tests through testcontainers.</span>
			</div>

			<div class="band">
				<span class="head">Disk, {total} GB</span>
				<div class="disk" aria-hidden="true">
					{#each disks as disk (disk.name)}
						<span class="part" class:kept={disk.kept} style:flex-grow={disk.size}></span>
					{/each}
				</div>
				<div class="legend">
					{#each disks as disk (disk.name)}
						<span class="item">
							<span class="key" class:kept={disk.kept}></span>
							{disk.name}, {disk.size} GB{disk.kept ? ', backed up' : ''}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</div>
</Figure>

<style>
	.routes {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-3);
	}
	.route {
		display: grid;
		gap: 2px;
		padding: var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		font-size: var(--text-sm);
		line-height: 1.35;
	}
	.kind {
		font-weight: 700;
	}
	.mono {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		background: none;
		padding: 0;
		overflow-wrap: anywhere;
	}
	.to {
		color: var(--color-muted);
	}
	.box {
		display: grid;
		gap: var(--space-4);
		padding: var(--space-4);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}
	.host {
		background: var(--color-wash);
	}
	.ct {
		background: var(--color-surface);
		border-color: var(--color-text);
	}
	.tag {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.3;
		color: var(--color-muted);
	}
	.ct > .tag {
		color: var(--color-text);
		font-weight: 700;
	}
	.band {
		display: grid;
		gap: var(--space-2);
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-border);
	}
	.head {
		font-size: var(--text-sm);
		font-weight: 700;
	}
	.runners {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: var(--space-2);
	}
	.runner {
		display: grid;
		justify-items: center;
		padding: var(--space-2) 2px;
		border-radius: var(--radius-sm);
		background: var(--color-text);
		color: var(--color-surface);
	}
	.n {
		font-family: var(--font-mono);
		font-size: var(--text-md);
		font-weight: 700;
	}
	.runner .small {
		color: inherit;
		opacity: 0.85;
		text-align: center;
	}
	.shared {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}
	.cache {
		display: grid;
		padding: var(--space-2) var(--space-3);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		font-size: var(--text-sm);
		line-height: 1.3;
	}
	.small {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-muted);
	}
	.note {
		font-size: var(--text-xs);
		line-height: 1.4;
		color: var(--color-muted);
	}
	.disk {
		display: flex;
		gap: 2px;
		height: 1rem;
	}
	.part,
	.key {
		background: var(--color-wash);
		border: 1px solid var(--color-border);
		border-radius: 3px;
	}
	.part {
		flex-basis: 0;
	}
	.part.kept,
	.key.kept {
		background: var(--color-text);
		border-color: var(--color-text);
	}
	.legend {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-1) var(--space-3);
		font-size: var(--text-xs);
		line-height: 1.35;
	}
	.item {
		display: flex;
		gap: var(--space-2);
		align-items: baseline;
	}
	.key {
		flex: none;
		width: 0.75rem;
		height: 0.75rem;
	}
	@media (max-width: 560px) {
		.routes,
		.legend {
			grid-template-columns: minmax(0, 1fr);
		}
		.box {
			padding: var(--space-3);
		}
		.runners {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>

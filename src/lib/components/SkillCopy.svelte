<script>
	import { skillMarkdown } from '$lib/skills/investigate-first.js';
	import Icon from './Icon.svelte';
	let copied = $state(false);
	let message = $state('');
	/** @type {HTMLPreElement | undefined} */
	let source;
	async function copySkill() {
		try {
			await navigator.clipboard.writeText(skillMarkdown);
			copied = true;
			message = 'Skill copied. Paste it into your own Markdown file.';
		} catch {
			if (source) {
				const range = document.createRange();
				range.selectNodeContents(source);
				const selection = window.getSelection();
				selection?.removeAllRanges();
				selection?.addRange(range);
			}
			message =
				'Clipboard access is unavailable. The skill is selected for manual copying, or you can download it.';
		}
	}
</script>

<div class="skill">
	<div class="skill-bar">
		<span class="meta">investigate-first.md</span>
		<div class="skill-actions">
			<button type="button" class="copy-button" onclick={copySkill}>
				<Icon name={copied ? 'check' : 'copy'} size={16} />
				{copied ? 'Copied' : 'Copy skill'}
			</button>
			<a href="/blog/investigate-first/skill.md" download="investigate-first.md">
				<Icon name="download" size={16} /> Download
			</a>
		</div>
	</div>
	<pre bind:this={source} class="skill-source" aria-label="Skill Markdown">{skillMarkdown}</pre>
	<p class="copy-status" role="status" aria-live="polite">{message}</p>
</div>

<style>
	.skill {
		font-family: var(--font-body);
	}
	.skill-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-4);
		padding: var(--space-2) var(--space-2) var(--space-2) var(--space-5);
		border-radius: var(--radius-md) var(--radius-md) 0 0;
		background: var(--color-wash);
	}
	.skill-actions {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}
	.copy-button,
	.skill-actions a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-height: var(--row);
		padding: 0 var(--space-4);
		border: 0;
		border-radius: var(--radius-pill);
		font-size: var(--text-xs);
		font-weight: var(--weight-medium);
		text-decoration: none;
		color: var(--color-text);
		background: transparent;
	}
	.copy-button:hover,
	.skill-actions a:hover {
		color: var(--color-primary-contrast);
		background: var(--color-primary);
	}
	/* Copying needs a script; the download link works without one. */
	.copy-button {
		display: none;
	}
	:global(html[data-js='true']) .copy-button {
		display: inline-flex;
	}
	.skill-source {
		margin: 0;
		padding: var(--space-5);
		border-radius: 0 0 var(--radius-md) var(--radius-md);
		background: var(--color-code-bg);
		color: var(--color-code-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.8;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}
	.copy-status {
		min-height: 1.6em;
		margin-top: var(--space-2);
		font-size: var(--text-xs);
		color: var(--color-muted);
	}
</style>

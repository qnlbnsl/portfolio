<script>
	import { enhance } from '$app/forms';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { site } from '$lib/site.js';

	/** @type {{form: import('./$types').ActionData}} */
	let { form } = $props();
	let pending = $state(false);
	let localError = $state('');
	function actionDraft() {
		return {
			name: form?.name ?? '',
			email: form?.email ?? '',
			message: form?.message ?? ''
		};
	}
	let draft = $state(actionDraft());
	$effect(() => {
		draft = actionDraft();
	});
</script>

<Seo
	title="Contact"
	description="Get in touch with Kunal Bansal. Share an idea, ask about a project or a post, or say hello."
/>

<div class="container">
	<header class="page-head">
		<h1 class="display">Let’s talk.</h1>
		<p class="lede">
			A question about something I’ve made, an idea to compare notes on, or just a hello. I’d like
			to hear from you.
		</p>
	</header>

	<div class="layout">
		<aside aria-labelledby="direct-title">
			<h2 id="direct-title">Email me</h2>
			<a class="email" href="mailto:{site.email}">{site.email}</a>
			<p class="elsewhere">
				<a href={site.github} rel="me noopener">GitHub</a>
				<a href={site.linkedin} rel="me noopener">LinkedIn</a>
			</p>
		</aside>

		<section aria-labelledby="form-title">
			<h2 id="form-title">Send a message</h2>
			<p class="muted note">All three fields are required.</p>
			{#if localError || (!pending && form?.error)}
				<p class="feedback feedback-error" role="alert">{localError || form?.error}</p>
			{/if}
			<div role="status" aria-live="polite" aria-atomic="true">
				{#if pending}
					<p class="feedback">Sending your message…</p>
				{:else if form?.success && !localError}
					<p class="feedback feedback-success">{form.responseMessage}</p>
				{/if}
			</div>
			<form
				method="POST"
				aria-busy={pending}
				use:enhance={({ cancel }) => {
					if (pending) {
						cancel();
						return;
					}
					pending = true;
					localError = '';
					return async ({ result, update }) => {
						try {
							if (result.type === 'error') {
								localError = `Your message could not be sent. Please check your connection and try again, or email ${site.email}.`;
								return;
							}
							await update();
						} finally {
							pending = false;
						}
					};
				}}
			>
				<fieldset disabled={pending}>
					<legend class="sr-only">Your contact details and message</legend>
					<div class="field">
						<label for="contact-name">Your name</label>
						<input
							id="contact-name"
							name="name"
							type="text"
							autocomplete="name"
							required
							maxlength="120"
							bind:value={draft.name}
							aria-invalid={form?.fieldErrors?.name ? 'true' : undefined}
							aria-describedby={form?.fieldErrors?.name ? 'name-error' : undefined}
						/>
						{#if form?.fieldErrors?.name}
							<p class="field-error" id="name-error">{form.fieldErrors.name}</p>
						{/if}
					</div>
					<div class="field">
						<label for="contact-email">Your email</label>
						<input
							id="contact-email"
							name="email"
							type="email"
							autocomplete="email"
							required
							maxlength="254"
							placeholder="you@example.com"
							bind:value={draft.email}
							aria-invalid={form?.fieldErrors?.email ? 'true' : undefined}
							aria-describedby={form?.fieldErrors?.email ? 'email-error' : undefined}
						/>
						{#if form?.fieldErrors?.email}
							<p class="field-error" id="email-error">{form.fieldErrors.email}</p>
						{/if}
					</div>
					<!-- People never see this field. See src/lib/server/contact.js. -->
					<div class="trap" aria-hidden="true">
						<label for="contact-website">Leave this field empty</label>
						<input
							id="contact-website"
							name="website"
							type="text"
							tabindex="-1"
							autocomplete="off"
						/>
					</div>
					<div class="field">
						<label for="contact-message">What’s on your mind?</label>
						<textarea
							id="contact-message"
							name="message"
							rows="6"
							required
							maxlength="6000"
							bind:value={draft.message}
							aria-invalid={form?.fieldErrors?.message ? 'true' : undefined}
							aria-describedby={form?.fieldErrors?.message ? 'message-error' : undefined}
						></textarea>
						{#if form?.fieldErrors?.message}
							<p class="field-error" id="message-error">{form.fieldErrors.message}</p>
						{/if}
					</div>
					<button class="button" type="submit" disabled={pending}>
						{pending ? 'Sending…' : 'Send message'}
						<Icon name="arrow-right" />
					</button>
				</fieldset>
			</form>
		</section>
	</div>
</div>

<style>
	.page-head {
		padding-block: var(--space-7);
	}
	.page-head .lede {
		margin-top: var(--space-5);
	}
	.layout {
		display: grid;
		grid-template-columns: 16rem minmax(0, 36rem);
		gap: var(--space-7) var(--space-8);
		align-items: start;
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-border-strong);
	}
	h2 {
		margin-bottom: var(--space-3);
		font-size: var(--text-xl);
	}
	.email {
		display: inline-flex;
		align-items: center;
		min-height: var(--row);
		font-weight: var(--weight-medium);
		overflow-wrap: anywhere;
	}
	.email:hover {
		color: var(--color-accent);
	}
	.elsewhere {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-5);
	}
	.elsewhere a {
		display: inline-flex;
		align-items: center;
		min-height: var(--row);
		font-size: var(--text-sm);
		color: var(--color-muted);
	}
	.elsewhere a:hover {
		color: var(--color-accent);
	}
	.note {
		margin-bottom: var(--space-5);
		font-size: var(--text-sm);
	}
	fieldset {
		display: grid;
		gap: var(--space-5);
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}
	.field {
		display: grid;
		gap: var(--space-2);
	}
	label {
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
	}
	input,
	textarea {
		width: 100%;
		min-height: var(--control);
		padding: var(--space-3) var(--inset);
		border: 1px solid var(--color-muted);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}
	input:hover,
	textarea:hover {
		border-color: var(--color-border-strong);
	}
	input:focus-visible,
	textarea:focus-visible {
		border-color: var(--color-border-strong);
		outline-offset: 2px;
	}
	input::placeholder {
		color: var(--color-muted);
		opacity: 1;
	}
	textarea {
		resize: vertical;
		line-height: 1.6;
	}
	[aria-invalid='true'] {
		border-color: var(--color-error);
	}
	.field-error {
		font-size: var(--text-sm);
		color: var(--color-error);
	}
	.feedback {
		margin-bottom: var(--space-5);
		padding: var(--space-4) var(--inset);
		border-left: 3px solid var(--color-border-strong);
		background: var(--color-wash);
	}
	.feedback-error {
		border-left-color: var(--color-error);
		color: var(--color-error);
	}
	.feedback-success {
		border-left-color: var(--color-success);
	}
	.trap {
		position: absolute;
		left: -200vw;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}
	button {
		justify-self: start;
	}
	@media (max-width: 820px) {
		.layout {
			grid-template-columns: 1fr;
		}
	}
</style>

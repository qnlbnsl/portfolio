<script>
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { site } from '$lib/site.js';
</script>

<Seo
	title="About"
	description="Kunal Bansal on his work at Immertec, the things he builds for himself, and how he works."
/>

<article class="container about">
	<header>
		<h1 class="display">A little about the person.</h1>
		<p class="lede">
			I’m Kunal Bansal. A systems engineer, and someone who likes to find out what an idea could
			become.
		</p>
	</header>

	<figure>
		<picture>
			<source
				type="image/webp"
				srcset="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w"
				sizes="(max-width: 820px) 60vw, 360px"
			/>
			<img
				src="/images/portrait-800.jpg"
				alt="Kunal Bansal, smiling, in a navy suit"
				width="800"
				height="1000"
			/>
		</picture>
	</figure>

	<div class="story">
		<section aria-labelledby="start-title">
			<h2 id="start-title">Where it started</h2>
			<p>
				I joined Immertec in 2019 to look after networks and security. The company streams live
				surgery to physicians in other places, and the work kept pulling me closer to the room where
				it happens.
			</p>
			<p>
				I managed the Medoptic cart as a product, taking feedback from physicians in operating
				rooms. From there I moved into the software, then the cloud platform under it, then the
				research program. Seven roles later, I still think the most useful thing I learned was the
				first one: stand where the technology is used before deciding what it needs.
			</p>
		</section>

		<section aria-labelledby="now-title">
			<h2 id="now-title">What I do now</h2>
			<p>
				Today I am a systems engineer at Immertec. I work where the software, the hardware and the
				cloud platform meet. I still manage research projects part-time, and I coordinate security
				and compliance.
			</p>
		</section>

		<section aria-labelledby="own-title">
			<h2 id="own-title">What I build for myself</h2>
			<p>
				Most of it starts with a problem that belongs to me or to someone close to me. Alice exists
				because I wanted a room assistant for my house. Enkra exists because I wanted a budget that
				kept itself. LGTM Studio exists because I run several coding agents at once and wanted a
				better way to lead them. LGTM Kitchen exists because I love cooking for guests.
			</p>
		</section>

		<section aria-labelledby="how-title">
			<h2 id="how-title">How I work</h2>
			<ul class="habits">
				<li>
					<h3>Write down what would prove the idea wrong.</h3>
					<p>Before the research, not after it. Then go and look.</p>
				</li>
				<li>
					<h3>Let agents do the typing, and check their work like a stranger’s.</h3>
					<p>A passing test suite is a claim. The first real use is the evidence.</p>
				</li>
				<li>
					<h3>Write it down so someone else can do it.</h3>
					<p>
						The guides on the blog come from things I did myself. The numbers are the real ones.
					</p>
				</li>
			</ul>
		</section>

		<section class="connect" aria-labelledby="connect-title">
			<h2 id="connect-title">Let’s compare notes.</h2>
			<p>If something here connects with what you are building, write to me.</p>
			<div class="actions">
				<a class="button" href="/contact">Get in touch <Icon name="arrow-right" /></a>
				<a class="link-arrow" href="/projects">The projects <Icon name="arrow-right" /></a>
				<a class="link-arrow" href="/blog">The blog <Icon name="arrow-right" /></a>
			</div>
			<p class="elsewhere">
				<a href={site.github} rel="me noopener">GitHub</a>
				<a href={site.linkedin} rel="me noopener">LinkedIn</a>
				<a href="/experience">Résumé</a>
			</p>
		</section>
	</div>
</article>

<style>
	.about {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 360px);
		gap: var(--space-7) var(--space-8);
		align-items: start;
		padding-top: var(--space-7);
	}
	header {
		align-self: end;
	}
	header .lede {
		margin-top: var(--space-5);
	}
	figure {
		grid-row: span 2;
		margin: 0;
		aspect-ratio: 4 / 5;
		overflow: hidden;
		border-radius: var(--radius-lg);
		background: var(--color-wash);
		position: sticky;
		top: var(--space-6);
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.story {
		display: grid;
		gap: var(--space-7);
		max-width: 64ch;
	}
	.story section {
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-border);
	}
	.story h2 {
		margin-bottom: var(--space-4);
		font-size: var(--text-xl);
	}
	.story section > p {
		font-size: var(--text-lg);
		line-height: 1.6;
	}
	.story section > p + p {
		margin-top: var(--space-4);
	}
	.habits {
		display: grid;
		gap: var(--space-5);
		list-style: none;
	}
	.habits h3 {
		font-size: var(--text-md);
		font-weight: var(--weight-medium);
	}
	.habits p {
		margin-top: var(--space-2);
		color: var(--color-muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3) var(--space-5);
		margin-top: var(--space-5);
	}
	.elsewhere {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-5);
		margin-top: var(--space-4);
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
	@media (max-width: 820px) {
		.about {
			grid-template-columns: 1fr;
		}
		figure {
			grid-row: auto;
			position: static;
			aspect-ratio: 5 / 4;
		}
		img {
			object-position: 50% 12%;
		}
	}
</style>

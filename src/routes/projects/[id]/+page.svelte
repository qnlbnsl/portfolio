<script>
	import Experiment from '$lib/components/Experiment.svelte';
	import FrameClock from '$lib/components/home/FrameClock.svelte';
	import FrameBudget from '$lib/components/FrameBudget.svelte';
	import VideoPath from '$lib/components/home/VideoPath.svelte';
	import MicrophoneTest from '$lib/components/home/MicrophoneTest.svelte';
	import DelegationExample from '$lib/components/home/DelegationExample.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Picture from '$lib/components/Picture.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import Seo from '$lib/components/Seo.svelte';

	/** @type {{data: import('./$types').PageData}} */
	let { data } = $props();
	let project = $derived(data.project);
	let lead = $derived(project.media?.[0]);
	let more = $derived(project.media?.slice(1) ?? []);
</script>

<Seo title={project.name + ' — ' + project.title} description={project.tagline} />

<article class="container">
	<header class="project-head">
		<a class="link-arrow back" href="/projects"><Icon name="arrow-left" /> All projects</a>
		<p class="meta project-name">{project.name}</p>
		<h1 class="display">{project.title}</h1>
		<p class="lede">{project.tagline}</p>
	</header>

	<dl class="facts">
		<div class="facts-main">
			<div>
				<dt class="meta">Status</dt>
				<dd><span class="chip" data-status={project.status}>{project.statusLabel}</span></dd>
			</div>
			<div>
				<dt class="meta">When</dt>
				<dd>{project.period}</dd>
			</div>
			<div>
				<dt class="meta">My part</dt>
				<dd>{project.role}</dd>
			</div>
		</div>
		<div>
			<dt class="meta">Built with</dt>
			<dd>{project.stack.join(', ')}</dd>
		</div>
	</dl>

	{#if project.figures?.length}
		<ul class="figures" aria-label="In numbers">
			{#each project.figures as item (item.figure)}
				<li>
					<span class="figure">{item.figure}</span>
					<span class="figure-label">{item.label}</span>
				</li>
			{/each}
		</ul>
	{/if}

	{#if lead}
		<figure class="lead">
			<Picture
				id={lead.id}
				alt={lead.alt}
				sizes="(min-width: 1280px) 1200px, calc(100vw - 2.5rem)"
				eager
				link
			/>
			<figcaption class="muted">{lead.caption}</figcaption>
		</figure>
	{/if}

	<div class="body" class:stream={project.id === 'immertec'}>
		<section aria-labelledby="about-title">
			<h2 id="about-title">What it is</h2>
			<div class="summary">
				{#each project.summary as paragraph (paragraph)}<p>{paragraph}</p>{/each}
			</div>
			{#if project.links?.length}
				<ul class="links">
					{#each project.links as link (link.href)}
						<li>
							{#if link.href.startsWith('/')}
								<a class="link-arrow" href={link.href}>{link.label} <Icon name="arrow-right" /></a>
							{:else}
								<a class="link-arrow" href={link.href} rel="noopener"
									>{link.label} <Icon name="arrow-up-right" /></a
								>
							{/if}
						</li>
					{/each}
				</ul>
			{/if}
		</section>

		{#if project.id === 'immertec'}
			<Experiment label="Explore the live video stream"><VideoPath /></Experiment>
		{:else if project.learned.length}
			<section aria-labelledby="learned-title">
				<h2 id="learned-title">What it taught me</h2>
				<ol class="learned">
					{#each project.learned as lesson (lesson)}<li>{lesson}</li>{/each}
				</ol>
			</section>
		{/if}
	</div>

	{#if project.id === 'immertec'}
		<section class="body feature" id="recorder" aria-labelledby="recorder-title">
			<div>
				<h2 id="recorder-title">
					I have a whole new respect for the people who build video compositors.
				</h2>
				<div class="summary">
					<p>Encoding one 8K video turned out to be the easy part.</p>
					<p>
						I started with OBS. That didn’t work. So I tried FFmpeg on its own. Better. Then I had
						FFmpeg put the pictures together on the graphics card using CUDA. Better... still pretty
						shitty.
					</p>
					<p>Anyway, I’m writing a video recorder in C++ now.</p>
					<p>
						Every 33 milliseconds or so, I owe the encoder a picture. In that time, one camera’s
						sent me two. Another hasn’t sent me a thing. And I need to fit all of them on the same
						8K-wide canvas.
					</p>
					<p>
						I gave each camera its own circular buffer. It can keep filling it up and writing over
						the oldest frames while I’m busy with the others.
					</p>
					<p>
						So I’ll just grab the latest frame from each camera, right? Well, if I picked up frame 5
						and by the time I came back it was on 7, I’d skipped 6. You could see the stutter. Now I
						ask for 6. If the camera’s already written over it, I jump ahead.
					</p>
				</div>
			</div>
			<Experiment label="How a buffer keeps stereoscopic video and eight overlays in one recording"
				><FrameClock /></Experiment
			>
			<div class="summary">
				<h3>It’s one more copy. How long could it take?</h3>
				<p>
					I’d like to see what I’m recording. Seems reasonable. Do I really want to bring an entire
					8K canvas back into system memory so I can look at a much smaller picture?
				</p>
				<p>
					Half the battle was getting all that video onto the graphics card in the first place. I
					use several threads to copy frames in parallel into a second set of buffers. I pin that
					memory in RAM so the graphics card can use direct memory access (DMA) to pull the frames
					over.
				</p>
				<p>
					Each feed gets its own CUDA stream. I can start converting one camera’s video while the
					next camera’s frame is still on its way.
				</p>
				<p>
					Once the compositor puts the pictures together, the full-size canvas stays on the graphics
					card. For the preview, I make a copy on the card, then shrink it. A separate copy goes to
					NVIDIA’s hardware encoder, NVENC. That sends compressed video back to the CPU.
				</p>
			</div>
			<aside class="bandwidth" aria-label="Raw video in the example">
				<p>Say I have a 4K camera for each eye and eight 1080p overlays, like in the drawing.</p>
				<dl>
					<div>
						<dt>Two 4K views</dt>
						<dd>2 × 3840 × 2160</dd>
					</div>
					<div>
						<dt>Eight overlays</dt>
						<dd>8 × 1920 × 1080</dd>
					</div>
					<div>
						<dt>Pixels per frame</dt>
						<dd>33,177,600</dd>
					</div>
				</dl>
				<p>At two bytes per pixel and 30 frames a second, that’s almost</p>
				<strong>2 GB/s</strong>
				<p>just coming in. I haven’t even made a copy yet.</p>
			</aside>
			<div class="summary">
				<h3>Where’d my 33 milliseconds go?</h3>
				<p>
					I’ve got a hundred things I’d like to do in that time. Say I spend all afternoon getting a
					copy down from 5 milliseconds to 2. How much time did I save?
				</p>
				<p>Possibly none....</p>
				<p>
					If that copy was the last thing the compositor needed, I got 3 milliseconds back. If
					another camera’s frame takes 6 milliseconds to convert and I started both at the same
					time, I’m still waiting 6 milliseconds.
				</p>
				<p>I’d like my afternoon back.</p>
				<p>
					And if I’m 5 milliseconds late starting the next frame, I’ve got about 28 left. Give
					myself a fresh 33 every time I’m late and I’ll slowly fall behind the surgery.
				</p>
				<p>
					So the encoder keeps time. I calculate each deadline from the start of the recording. If
					the next canvas isn’t ready, the encoder can use the previous one again.
				</p>
			</div>
			<Experiment label="Time left until the next frame is due"><FrameBudget /></Experiment>
			<div class="summary">
				<h3>And now I’ve made it too fast....</h3>
				<p>I started getting black flashes in the recording.</p>
				<p>
					I had three canvases to work with. The compositor could get through all three, come back
					around and start drawing on the first one while the encoder was still copying it.
				</p>
				<p>
					So after all that work to make the compositor faster, I had to make it wait for the
					encoder to tell me it was done with the picture.
				</p>
			</div>
			<div class="summary">
				<h3>Anyway... we still have to record the audio.</h3>
				<p>
					One of my tests covers what happens if you pause the recording, unplug the microphone and
					plug it back in.
				</p>
			</div>
		</section>
	{:else if project.id === 'alice'}
		<section class="body feature" id="microphones" aria-labelledby="mic-title">
			<div>
				<h2 id="mic-title">Can I get a word in?</h2>
				<div class="summary">
					<p>
						Before I built the turn test, I read the same 79 words 18 times. In silence, with the TV
						on and with the speaker talking over me.
					</p>
					<p>
						When I interrupted the speaker, aiming the microphones at my voice brought the error
						rate down from 40.5 to 24.7 words per hundred compared with the chip’s own audio.
					</p>
					<p>
						I’d decided up front that two extra mistakes on any one recording would fail the test.
						In a quiet room, one take went from one mistake to three.
					</p>
					<p>So... it failed.</p>
				</div>
				<a class="link-arrow" href="/blog/four-microphones-one-voice"
					>Read the experiment <Icon name="arrow-right" /></a
				>
			</div>
			<Experiment label="Compare measured microphone results"><MicrophoneTest /></Experiment>
		</section>
	{:else if project.id === 'hermes'}
		<section class="body feature" id="delegation" aria-labelledby="delegation-title">
			<div>
				<h2 id="delegation-title">Who said you could buy that?</h2>
				<div class="summary">
					<p>
						Marketing, finance and customer support each have an agent in charge. Each one has its
						own memory, its own budget and only the permissions I’ve given it.
					</p>
					<p>
						Say marketing wants to run an ad. It’ll have to ask. If the price is over my limit, the
						answer’s no and nobody bothers me. If it fits, I see the ad and the price, and nothing
						launches until I approve it.
					</p>
					<p>
						I handled the engineering side of our SOC 2 audits at work. Somebody always wants to
						know who approved this and where it’s written down. So I wanted the same safeguards
						here. Everything an agent does through Hermes goes on the record.
					</p>
					<p>
						I’m still building the part that buys the ads. When it’s done, pausing marketing takes
						its ads down too.
					</p>
				</div>
			</div>
			<Experiment label="Simulate an agent asking to buy an ad"><DelegationExample /></Experiment>
		</section>
	{/if}

	{#if project.built?.length}
		<section class="built" aria-labelledby="built-title">
			<h2 id="built-title">{project.group === 'work' ? 'What we built' : 'What I built'}</h2>
			<ul>
				{#each project.built as line (line)}<li>{line}</li>{/each}
			</ul>
		</section>
	{/if}

	{#if more.length}
		<ul class="pictures" aria-label="More pictures of {project.name}">
			{#each more as picture (picture.id)}
				<li>
					<figure>
						<Picture
							id={picture.id}
							alt={picture.alt}
							sizes="(min-width: 1280px) 584px, (min-width: 821px) 50vw, calc(100vw - 2.5rem)"
							link
						/>
						<figcaption class="muted">{picture.caption}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	{/if}

	{#if data.posts.length}
		<section class="writing" aria-labelledby="writing-title">
			<h2 id="writing-title">Writing about {project.name}</h2>
			<PostList posts={data.posts} />
		</section>
	{/if}

	<a class="next" href="/projects/{data.next.id}">
		<span class="meta">Next project</span>
		<span class="next-name">{data.next.name} <Icon name="arrow-right" size={28} /></span>
		<span class="muted">{data.next.tagline}</span>
	</a>
</article>

<style>
	.project-head {
		padding-block: var(--space-5) var(--space-7);
	}
	.back {
		margin-bottom: var(--space-5);
		color: var(--color-muted);
	}
	.project-name {
		color: var(--color-accent);
		margin-bottom: var(--space-3);
	}
	h1 {
		max-width: 28ch;
		text-wrap: balance;
	}
	.project-head .lede {
		max-width: 52ch;
		margin-top: var(--space-5);
	}

	/* The facts of the project, in one ruled band on the same columns as the body. */
	.facts {
		display: grid;
		grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
		gap: var(--space-5) var(--space-8);
		margin: 0;
		padding-block: var(--space-5);
		border-block: 1px solid var(--color-border-strong);
	}
	.facts-main {
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr);
		gap: var(--space-5) var(--space-7);
	}
	.facts dt {
		margin-bottom: var(--space-2);
	}
	.facts dd {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.5;
	}

	/* Pictures sit on the page with a hairline, not inside a box of their own. */
	figure {
		display: grid;
		gap: var(--space-3);
		margin: 0;
	}
	figcaption {
		max-width: 62ch;
		font-size: var(--text-sm);
		line-height: 1.5;
	}
	.lead {
		padding-top: var(--space-7);
	}
	.pictures {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-6);
		padding-bottom: var(--space-8);
		list-style: none;
	}
	/* One picture alone keeps the width of the text column beside it. */
	.pictures > li:only-child {
		grid-column: 1 / -1;
		max-width: 44rem;
	}

	.body {
		display: grid;
		grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
		gap: var(--space-7) var(--space-8);
		padding-block: var(--space-8);
	}
	.stream {
		align-items: center;
	}
	.feature {
		border-top: 1px solid var(--color-border);
		align-items: center;
	}
	.feature h2 {
		font-size: var(--text-2xl);
	}
	.feature .summary {
		font-size: var(--text-read);
	}
	.feature h3 {
		font-size: var(--text-xl);
	}
	#recorder > .summary:last-child {
		align-self: start;
	}
	.bandwidth {
		line-height: 1.6;
		font-size: var(--text-read);
	}
	.bandwidth dl {
		margin-block: var(--space-5);
		border-top: 1px solid var(--color-border);
	}
	.bandwidth dl div {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: var(--space-1) var(--space-3);
		padding-block: var(--space-2);
		border-bottom: 1px solid var(--color-border);
	}
	.bandwidth dd {
		margin: 0;
		font: var(--text-sm) var(--font-mono);
	}
	.bandwidth strong {
		display: block;
		font-size: var(--text-3xl);
		color: var(--color-accent);
	}
	.feature .link-arrow {
		margin-top: var(--space-3);
	}
	h2 {
		margin-bottom: var(--space-5);
		font-size: var(--text-xl);
	}
	.summary {
		display: grid;
		gap: var(--space-4);
		max-width: 62ch;
		font-size: var(--text-lg);
		line-height: 1.6;
	}
	.links {
		display: grid;
		margin-top: var(--space-5);
		list-style: none;
	}
	.learned {
		list-style: none;
		counter-reset: lesson;
		border-top: 1px solid var(--color-border);
	}
	.learned li {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 1fr);
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--color-border);
		counter-increment: lesson;
		line-height: 1.55;
	}
	.learned li::before {
		content: counter(lesson, decimal-leading-zero);
		padding-top: 0.2em;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-accent);
	}
	.writing {
		padding-bottom: var(--space-8);
	}

	/* The numbers, in one band under the facts. */
	.figures {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: var(--space-5) var(--space-6);
		padding-block: var(--space-6);
		list-style: none;
		border-bottom: 1px solid var(--color-border);
	}
	.figures li {
		display: grid;
		align-content: start;
		gap: var(--space-2);
	}
	.figure {
		font-family: var(--font-mono);
		font-size: var(--text-3xl);
		font-weight: var(--weight-medium);
		line-height: 1.1;
		color: var(--color-accent);
		font-variant-numeric: tabular-nums;
	}
	.figure-label {
		max-width: 30ch;
		font-size: var(--text-sm);
		line-height: 1.45;
		color: var(--color-muted);
	}

	/* What I built: résumé lines, under the two columns. */
	.built {
		padding-bottom: var(--space-8);
	}
	.built ul {
		display: grid;
		gap: var(--space-4);
		max-width: 76ch;
		padding-left: 1.1em;
		line-height: 1.6;
	}
	.built li::marker {
		color: var(--color-accent);
	}

	.next {
		display: grid;
		gap: var(--space-2);
		padding-block: var(--space-6);
		border-top: 1px solid var(--color-border-strong);
		text-decoration: none;
	}
	.next-name {
		display: inline-flex;
		align-items: center;
		gap: var(--space-4);
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--weight-display);
		line-height: 1.1;
		letter-spacing: var(--tracking-display);
	}
	.next:hover .next-name {
		color: var(--color-accent);
	}
	.next :global(svg) {
		transition: transform var(--motion-fast) var(--ease);
	}
	.next:hover :global(svg) {
		transform: translateX(6px);
	}

	@media (max-width: 820px) {
		.facts,
		.body,
		.pictures {
			grid-template-columns: minmax(0, 1fr);
		}
		.figures {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.figure {
			font-size: var(--text-2xl);
		}
		/* Status and dates share a row; the role gets the full width under them. */
		.facts-main {
			grid-template-columns: auto minmax(0, 1fr);
		}
		.facts-main > div:last-child {
			grid-column: 1 / -1;
		}
	}
</style>

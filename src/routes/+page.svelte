<script>
	import { onMount, tick } from 'svelte';
	import { prefersReducedMotion, Spring } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import FrameClock from '$lib/components/home/FrameClock.svelte';
	import Experiment from '$lib/components/Experiment.svelte';
	import AgentReplay from '$lib/components/home/AgentReplay.svelte';
	import VoiceFocus from '$lib/components/home/VoiceFocus.svelte';
	import { publication } from '$lib/data/experience.js';
	import PlayDoor from '$lib/components/home/PlayDoor.svelte';
	import SplitFlap from '$lib/components/home/SplitFlap.svelte';
	import YearByYear from '$lib/components/home/YearByYear.svelte';
	import Handwriting from '$lib/components/home/Handwriting.svelte';
	import InkSample from '$lib/components/home/InkSample.svelte';
	import PenCorrection from '$lib/components/home/PenCorrection.svelte';
	import PaperNote, { placeNotes } from '$lib/components/home/PaperNote.svelte';
	import NoteSketch from '$lib/components/home/NoteSketch.svelte';
	import { inview } from '$lib/utils/inview.js';
	import {
		titles,
		intro,
		opening,
		jobs,
		principles,
		closing,
		started,
		duties,
		yearBeats
	} from '$lib/data/home.js';

	let { data } = $props();

	// The title board shows today's title on the server, then runs through them all.
	const last = titles.length - 1;
	let index = $state(last);
	let signatureOpen = $state(false);
	async function toggleSignature() {
		signatureOpen = !signatureOpen;
		await tick();
		if (signatureOpen) {
			const note = document.getElementById('signature');
			const hidden = note?.closest('.waiting');
			note?.scrollIntoView({ block: hidden ? 'center' : 'nearest', behavior: 'instant' });
		}
	}
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let advance;
	function next() {
		if (index < last) advance = setTimeout(() => (index += 1), 1500);
	}

	// How long I've been at Immertec, ticking.
	let clock = $state('');
	function tickClock() {
		const s = Math.floor((Date.now() - started.getTime()) / 1000);
		const y = Math.floor(s / (365.25 * 86400));
		const d = Math.floor((s - y * 365.25 * 86400) / 86400);
		const rest = s % 86400;
		const two = (/** @type {number} */ n) => String(n).padStart(2, '0');
		clock = `${y}Y ${String(d).padStart(3, '0')}D ${two(Math.floor(rest / 3600))}:${two(Math.floor((rest % 3600) / 60))}:${two(rest % 60)}`;
	}

	onMount(() => {
		tickClock();
		const timer = setInterval(tickClock, 1000);
		return () => clearInterval(timer);
	});

	$effect(() => {
		index = prefersReducedMotion.current ? last : 0;
		return () => clearTimeout(advance);
	});

	// Retarget a single, fully damped motion instead of restarting a CSS transition per move.
	const level = { x: 0, y: 0 };
	const lean = new Spring(level, { stiffness: 0.3, damping: 1 });
	const compact = new MediaQuery('(max-width: 820px)');
	const canTilt = $derived(!compact.current && !prefersReducedMotion.current);
	$effect(() => {
		if (!canTilt) lean.set(level, { instant: true });
	});
	function resetTilt() {
		lean.target = level;
	}
	/** @param {PointerEvent} event */
	function tilt(event) {
		if (!canTilt || event.pointerType !== 'mouse') return;
		const box = /** @type {HTMLElement} */ (event.currentTarget).getBoundingClientRect();
		lean.target = {
			x: (0.5 - (event.clientY - box.top) / box.height) * 16,
			y: ((event.clientX - box.left) / box.width - 0.5) * 16
		};
	}
</script>

<Seo
	description="I’m Kunal Bansal. I work on live surgical video at Immertec, build tools to coordinate teams of AI agents, and run experiments with a four-microphone voice assistant."
/>

<div class="status">
	<div class="container status-inner meta">
		<span>KB-01 · Kunal Bansal</span>
		<span class="live"><span class="led" aria-hidden="true"></span>At Immertec since Dec 2018</span>
		<span class="clock" aria-label="Time at Immertec">{clock || '—'}</span>
	</div>
</div>

<section class="hero container" aria-labelledby="hero-title" use:placeNotes>
	<div class="first">
		<div class="copy">
			<h1 id="hero-title">
				Hi. I’m <span class="nowrap"
					><span class="name"
						>Kunal<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"
							><path d="M3 13 C 30 3, 50 19, 80 10 S 130 3, 160 11 S 190 14, 197 7" /></svg
						></span
					>.</span
				> Welcome.
			</h1>
			<div class="title-board">
				<p>{intro.board}</p>
				<SplitFlap text={titles[index]} cells={25} now tick={16} onsettle={next} />
			</div>
			<div class="annotated hook">
				<p>{opening.hook}</p>
				<PaperNote kind="aside"><Handwriting text="Yeah they really arent..." /></PaperNote>
			</div>
			<p>{opening.examples}</p>
			<p>{opening.agents}</p>
			<div class="annotated inbox">
				<p>{opening.inbox}</p>
				<PaperNote kind="aside"><Handwriting text="Found the bottleneck..." /></PaperNote>
			</div>
			<div class="links">
				<a class="link-arrow" href="#work">See what I’m building <Icon name="arrow-right" /></a>
				<a class="link-arrow" href="/resume.pdf" download>Résumé <Icon name="download" /></a>
			</div>
		</div>
		<div
			class="photo-area"
			onpointermove={tilt}
			onpointerleave={resetTilt}
			onpointercancel={resetTilt}
		>
			<figure class="photo" style="--rx: {lean.current.x}deg; --ry: {lean.current.y}deg">
				<span class="tape" aria-hidden="true"></span>
				<picture>
					<source
						type="image/webp"
						srcset="/images/portrait-480.webp 480w, /images/portrait-800.webp 800w, /images/portrait-1122.webp 1122w"
						sizes="(max-width: 820px) 45vw, 360px"
					/>
					<img
						src="/images/portrait-800.jpg"
						alt="Kunal Bansal, smiling, in a navy suit"
						width="800"
						height="1000"
						fetchpriority="high"
					/>
				</picture>
				<figcaption>
					<span class="photo-label"><Handwriting text="That’s me!!" /></span>
					<PaperNote kind="portrait"><Handwriting text="Allegedly." /></PaperNote>
				</figcaption>
			</figure>
		</div>
	</div>
</section>

<section class="container chapter rule-top" id="work" aria-labelledby="work-title" use:placeNotes>
	<p class="meta index">01 / 04</p>
	<h2 class="heading" id="work-title">How hard could it be?</h2>
	<div class="annotated estimate">
		<p>{opening.estimate}</p>
		<PaperNote kind="estimate">
			<Handwriting text="Yeah, right...." /><br /><Handwriting text="keep reading..." />
		</PaperNote>
	</div>

	<article id="immertec">
		<div class="copy">
			<p class="meta">Immertec</p>
			<h3>Can we record the surgery, too?</h3>
			<p>{opening.degree}</p>
			<p>
				<button
					class="dots"
					aria-expanded={signatureOpen}
					aria-controls="signature"
					onclick={toggleSignature}
					>No<span>...</span><span class="sr-only"> Toggle my note about ellipses</span></button
				>
				{opening.link}
			</p>
			<p>{opening.surgery}</p>
			<div class="annotated hospital">
				<p class="emphasis">{opening.punchline}</p>
				<PaperNote kind="degree" bind:expanded={signatureOpen}>
					<button
						id="signature"
						class="signature"
						aria-live="polite"
						aria-pressed={signatureOpen}
						onclick={toggleSignature}
					>
						{#if signatureOpen}
							<strong><Handwriting text="That’s my signature..." /></strong><br />
							<Handwriting
								text="Irony? Confusion? Annoyance? Depends on the context... More dots, more emphasis......"
							/>
						{:else}
							<InkSample phrase="Neither of my degrees covered it" />
							<span class="stamp"><InkSample phrase="fuck..." /></span>
						{/if}
					</button>
				</PaperNote>
			</div>

			<p>
				We built a way for doctors to watch a surgery from a thousand miles away and talk to the
				surgeon. Recording it should be easy enough...
			</p>
			<p>
				I built a C++ recorder that combines multiple video feeds into one 8K-wide canvas and
				encodes it in real time. And I needed to support hot-plugging cameras mid-recording...
			</p>
			<div class="annotated">
				<p>
					People trip over cables. The last thing I want is one of our cameras falling on somebody’s
					head....
				</p>
				<PaperNote kind="aside"><InkSample phrase="The surgeon’s or the patient’s?" /></PaperNote>
			</div>
			<p>
				Each camera has its own timing, frame rate, resolution, color space, and bit depth. So which
				picture from each camera belongs in the next frame?
			</p>
			<div class="links">
				<a href="/projects/immertec#recorder" class="link-arrow"
					>Inside the recorder <Icon name="arrow-right" /></a
				>
				<a href={publication.href} class="link-arrow"
					>Our latency study <Icon name="arrow-up-right" /></a
				>
			</div>
		</div>
		<Experiment label="How a buffer keeps stereoscopic video and eight overlays in one recording"
			><FrameClock /></Experiment
		>
	</article>
	<article id="lgtm-studio">
		<div class="copy">
			<p class="meta">LGTM Studio</p>
			<h3>What happens if we all edit the same thing?</h3>
			<p>
				I asked LGTM Studio to turn an existing app into a set of designs I could edit. I picked an
				app I knew reasonably well... LGTM Studio.
			</p>
			<p>
				I had one team of AI agents work on the parts the screens share, three more work on the
				screens in parallel, and separate agents check the results in a browser. Now I want to get
				in there and change things while they’re still working.
			</p>
			<p>
				Say one agent’s designing the shopping cart and another’s working on checkout. They both
				need the same button. And I’ve just decided I don’t like what it says.
			</p>
			<div class="annotated">
				<p class="emphasis">If I hit Undo, whose work disappears?</p>
				<PaperNote kind="aside"><Handwriting text="Hopefully just mine..." /></PaperNote>
			</div>
			<div class="annotated cat">
				<p>
					I tried it with three editors sharing one drawing on my machine. Then the cat jumped on my
					laptop and hit Delete.
				</p>
				<PaperNote kind="aside"><Handwriting text="Who gave it write access?" /></PaperNote>
			</div>
			<p>Which is when I asked... what if somebody’s still editing that button?</p>
			<div class="links">
				<a class="link-arrow" href="/blog/whose-undo"
					>What Undo brought back <Icon name="arrow-right" /></a
				>
				<a class="link-arrow" href="/projects/lgtm-studio"
					>Inside LGTM Studio <Icon name="arrow-right" /></a
				>
			</div>
		</div>
		<Experiment label="Undo one edit in a shared drawing"><AgentReplay /></Experiment>
	</article>
	<article id="alice">
		<div class="copy">
			<p class="meta">Alice · Hermes Satellite</p>
			<h3>I’d like to interrupt Alice.</h3>
			<div class="annotated">
				<p class="emphasis">I’d rather the TV couldn’t.</p>
				<PaperNote kind="aside"
					><Handwriting
						text="It’s only a problem because you’re addicted to podcasts...."
					/></PaperNote
				>
			</div>
			<p>
				Alice started as a way to teach myself Python. Somehow I’m now writing firmware for the
				audio chip in a speaker in my living room.
			</p>
			<p>
				When I say “Alice”, I want the speaker to remember where I was sitting. Halfway through my
				question, somebody on TV is going to be louder than me. That doesn’t make it their turn.
			</p>
			<p>
				I put one team of AI agents on the XMOS chip and the software that tells it where to listen.
				In parallel, another built a stand-in for the server so we could test a whole conversation
				without waiting on it.
			</p>
			<p>
				On the actual speaker, I could see the chip hold a direction and let go again. Whether I can
				get a word in during a movie is a separate test.
			</p>
			<div class="links">
				<a class="link-arrow" href="/projects/alice"
					>From Alice to Satellite <Icon name="arrow-right" /></a
				>
				<a class="link-arrow" href="/blog/making-room-on-the-voice-chip"
					>Inside the chip <Icon name="arrow-right" /></a
				>
			</div>
		</div>
		<Experiment label="Illustration of how Satellite picks a direction to listen"
			><VoiceFocus /></Experiment
		>
	</article>
	<a class="link-arrow" href="/projects">All projects <Icon name="arrow-right" /></a>
</section>

<section
	class="container chapter rule-top"
	aria-labelledby="jobs-title"
	id="timeline"
	use:placeNotes
>
	<div class="jobs-head">
		<div>
			<p class="meta index">02 / 04</p>
			<h2 class="heading" id="jobs-title">{jobs.title}</h2>
		</div>
		<div class="body annotated">
			{#each jobs.story as paragraph, i (i)}
				<p>{paragraph}</p>
			{/each}
			<PaperNote kind="aside"><Handwriting text="Still in the suit?" /></PaperNote>
		</div>
	</div>

	<YearByYear steps={data.years} {duties} beats={yearBeats} href={(id) => `/experience#${id}`} />
	<a class="link-arrow" href="/experience">My work at Immertec <Icon name="arrow-right" /></a>
</section>

<section class="container chapter rule-top" aria-labelledby="principles-title" use:placeNotes>
	<p class="meta index">03 / 04</p>
	<h2 class="heading" id="principles-title">How I operate.</h2>
	<div class="principles">
		{#each principles as { title, text, note } (title)}
			<div class="principle">
				<h3>{title}</h3>
				<div class="annotated">
					<p>{text}</p>
					{#if note}
						<PaperNote kind="aside"><Handwriting text={note} /></PaperNote>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</section>

<section class="container chapter rule-top" aria-labelledby="now-title" use:placeNotes>
	<p class="meta index">04 / 04</p>
	<h2 class="heading" id="now-title">What I’m working on now.</h2>
	<div class="story copy">
		<p>
			At <a href="/projects/immertec">Immertec</a>, I’m building the media engine for on-site
			recording and a browser editor so staff can sync the feeds and redact sensitive details before
			rendering the full-resolution video.
		</p>
		<div class="hermes annotated">
			<p>
				I’m building <a href="/projects/hermes">Hermes OS</a> so I can hand parts of a business to AI
				agents. One runs marketing, one runs finance and one looks after customer support. Each of them
				can give the smaller jobs to workers.
			</p>
			<PaperNote kind="aside">
				<Handwriting text="There he goes again... yet another automation project..." />
				<span class="stamp verdict">Get a life</span>
			</PaperNote>
		</div>
		<p class="hermes">
			It has enterprise-grade safeguards. The enterprise is currently me. I’m still building the
			part that buys ads. Marketing will have to ask me first, and if I pause marketing, its ads
			come down too.
		</p>
		<p class="curiosity" id="curiosity">
			Speaking of money, I have a rather <PenCorrection /> relationship with curiosity.
		</p>
		<div class="laundry annotated">
			<p>{opening.rack}</p>
			<p>{opening.dryer}</p>
			<!-- When Kunal supplies the rack photo, give the photo its own Post-it: “But is it enough to run Crysis?” -->
			<PaperNote kind="rack">
				<NoteSketch kind="rack" />
				<span><Handwriting text="I did ask for liquid cooling..." /></span>
			</PaperNote>
		</div>

		<p>{opening.products}</p>
		<div class="annotated last">
			<p class="thesis" use:inview><mark>{opening.closing}</mark></p>
			<PaperNote kind="luck"><NoteSketch kind="luck" /></PaperNote>
		</div>
	</div>
</section>

<section class="container section game" aria-labelledby="game-title">
	<h2 class="meta" id="game-title">Psst. Need a break? Play Kunal’s life simulator.</h2>
	<PlayDoor />
</section>

<section class="container closing" aria-labelledby="talk-title">
	<h2 class="heading" id="talk-title">
		<span class="prompt meta" aria-hidden="true">&gt;</span>
		{closing}<span class="cursor" aria-hidden="true"></span>
	</h2>
	<a class="button" href="/contact">Let’s talk <Icon name="arrow-right" /></a>
</section>

<style>
	/* ---- Instrument: the status line ---- */
	.status {
		border-bottom: 1px solid var(--color-border);
	}
	.status-inner {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-6);
		justify-content: space-between;
		padding-block: var(--space-3);
		color: var(--color-muted);
	}
	.live {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}
	.clock {
		color: var(--color-text);
		font-variant-numeric: tabular-nums;
	}
	.led {
		display: inline-block;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--color-accent);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 25%, transparent);
		animation: blink 1.6s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0.25;
		}
	}

	/* ---- The opening ---- */
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		overflow-wrap: anywhere;
		gap: var(--space-4);
		padding-block: var(--space-7);
		font-size: var(--text-lg);
		line-height: 1.55;
	}
	.first {
		display: grid;
		grid-template-columns: minmax(0, 1fr) min(32%, 380px);
		column-gap: clamp(var(--space-6), 5vw, var(--space-8));
		align-items: start;
	}
	.first .copy {
		container-type: inline-size;
	}
	.copy {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-4);
	}
	.first .copy p,
	.title-board {
		max-width: 46rem;
	}
	.emphasis {
		font-weight: 700;
	}
	.story {
		margin-top: var(--space-5);
		font-size: var(--text-lg);
	}
	.curiosity {
		/* Leave room for the handwriting when the corrected word ends a line. */
		padding-inline-end: 0.6em;
	}
	.annotated {
		position: relative;
	}
	.laundry :global(.post-it) {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		max-width: min(100%, 14em);
		text-wrap: balance;
	}
	.laundry p + p {
		margin-top: var(--space-4);
	}
	.hospital p {
		text-wrap: balance;
	}
	.hook,
	.cat {
		--slant: 2deg;
	}
	.cat :global(.post-it) {
		font-size: var(--text-read);
		padding-inline: var(--space-2);
	}
	.estimate {
		padding-block: var(--space-1);
	}
	.dots,
	.signature {
		border: none;
		background: transparent;
		padding: 0;
	}
	.dots span:first-child {
		color: var(--color-accent);
		letter-spacing: 0.08em;
		font-weight: var(--weight-display);
	}
	.dots {
		position: relative;
	}
	.dots::after {
		content: '';
		position: absolute;
		inset: -0.25em;
	}
	.dots:is(:hover, :focus-visible, [aria-expanded='true']) {
		text-decoration: underline wavy var(--color-accent) 1px;
		text-underline-offset: 0.15em;
	}
	.signature {
		position: relative;
		width: 100%;
		display: block;
		padding: var(--space-3) var(--space-2);
		text-wrap: balance;
	}
	.signature[aria-pressed='false'] {
		padding: var(--space-1) 3.45em var(--space-1) var(--space-1);
	}
	.signature[aria-pressed='true'] {
		font-size: max(0.9em, var(--text-xs));
	}
	.stamp {
		position: absolute;
		bottom: var(--space-1);
		right: calc(-1 * var(--space-1));
		width: 36%;
		padding: var(--space-1) var(--space-2);
		rotate: -11deg;
		color: var(--pen-red);
		border: 2px solid;
		border-radius: var(--space-1);
		outline: 1px solid;
		outline-offset: -5px;
		mask-image: url('/images/stamp-ink.svg');
	}
	@media screen and (prefers-reduced-motion: no-preference) {
		:global(.landing) .stamp {
			animation: imprint var(--motion-slow) var(--ease)
				calc(var(--place-delay) + var(--motion-note)) backwards;
		}
	}
	@keyframes imprint {
		from {
			opacity: 0;
			transform: scale(1.6) rotate(7deg);
		}
		35% {
			opacity: 1;
			transform: scale(0.95);
		}
		60% {
			transform: scale(1.03);
		}
	}
	/* A rubber stamp across the writing. Its ink multiplies, so both stay readable. */
	.verdict {
		inset: auto 7% var(--space-2) auto;
		width: max-content;
		padding: var(--space-1) var(--space-3);
		rotate: -7deg;
		font: var(--weight-display) 1.25em / 1.2 var(--font-display);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		mix-blend-mode: multiply;
	}
	.hermes :global(.post-it) {
		max-width: min(100%, 15em);
		padding-block: var(--space-3) var(--space-6);
		text-wrap: balance;
	}
	/* A narrower passage leaves the note room beside it. */
	@media (min-width: 821px) {
		.hermes p,
		p.hermes {
			max-width: min(46rem, 100% - 21rem);
		}
	}
	.signature:focus-visible {
		outline-color: var(--pen-ink);
	}
	@media (hover: hover) {
		.signature:hover {
			background: rgb(255 255 255 / 0.16);
		}
	}
	h1 {
		font-size: var(--text-hero);
		line-height: 1.05;
		letter-spacing: var(--tracking-display);
	}
	/* Playful: the full stop stays with the name, and a squiggle draws under it. */
	.nowrap {
		white-space: nowrap;
	}
	.name {
		position: relative;
		display: inline-block;
		color: var(--color-accent);
	}
	.name svg {
		position: absolute;
		left: -2%;
		bottom: -0.16em;
		width: 104%;
		height: 0.28em;
		overflow: visible;
	}
	.name path {
		fill: none;
		stroke: var(--color-accent);
		stroke-width: 5;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
		stroke-dasharray: 260;
		animation: squiggle 900ms var(--ease) 400ms both;
	}
	@keyframes squiggle {
		from {
			stroke-dashoffset: 260;
		}
	}
	/* Instrument: the job title on a departures board. */
	.title-board {
		display: grid;
		gap: var(--space-3);
		margin-block: var(--space-3);
		/* The 25 flaps and their gaps need just under 22em of the text column. */
		font-size: min(clamp(0.875rem, 0.6rem + 1.1vw, 1.375rem), 4.54cqi);
	}
	.title-board p {
		font-size: var(--text-lg);
	}
	.curiosity {
		font-size: var(--text-xl);
		font-weight: var(--weight-display);
		line-height: 1.35;
		letter-spacing: var(--tracking-heading);
	}
	/* Playful: a highlighter pass over the thesis. */
	.thesis {
		font-size: var(--text-2xl);
		font-weight: var(--weight-display);
		line-height: 1.35;
		letter-spacing: var(--tracking-heading);
	}
	mark {
		padding-inline: 0.1em;
		color: inherit;
		background: linear-gradient(
				transparent 55%,
				color-mix(in srgb, var(--color-accent) 30%, transparent) 55%
			)
			0 0 / 100% 100% no-repeat;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
	}
	.thesis:global(.armed.in) mark {
		animation: highlight 900ms var(--ease) both;
	}
	@keyframes highlight {
		from {
			background-size: 0% 100%;
		}
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0 var(--space-5);
	}
	.links .link-arrow,
	.chapter > .link-arrow {
		font-size: var(--text-md);
		text-decoration-color: var(--color-accent);
	}

	/* Keep the pointer target still so tilting a corner can't trigger pointerleave. */
	.photo-area {
		width: min(100%, 338px);
		justify-self: center;
		margin: var(--space-4) 0 var(--space-6);
		transform: rotate(-3deg);
	}
	.photo {
		position: relative;
		pointer-events: none;
		margin: 0;
		padding: var(--space-3) var(--space-3) 0;
		border-radius: 6px;
		background: var(--paper-white);
		box-shadow:
			0 1px 2px rgb(0 0 0 / 0.12),
			0 18px 40px -12px rgb(0 0 0 / 0.3);
		transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
	}
	.photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		border-radius: 3px;
	}
	.photo figcaption {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		min-height: 2.2em;
		padding-inline-start: var(--space-3);
		color: var(--pen-ink);
		font: 550 clamp(1.25rem, 2.1vw, 1.75rem) / 1 var(--font-note);
	}
	.photo-label {
		flex: none;
		font-size: 0.83em;
		white-space: nowrap;
		rotate: 1deg;
	}
	.photo figcaption :global(.portrait) {
		font-size: 0.84em;
		padding-inline: 0.7em;
		margin-inline-end: -8%;
		top: var(--space-2);
	}
	:is(.hero, .chapter) :global(.tape) {
		background:
			var(--paper-grain),
			linear-gradient(
				90deg,
				transparent 9%,
				rgb(255 255 255 / 0.28) 12%,
				transparent 14% 80%,
				rgb(255 255 255 / 0.25) 86%,
				transparent 92%
			),
			linear-gradient(
				179deg,
				transparent 38%,
				rgb(134 115 73 / 0.095) 44%,
				rgb(255 255 255 / 0.24) 46%,
				transparent 50%
			),
			rgb(235 220 178 / 0.68);
		border-block: 1px solid rgb(255 255 255 / 0.38);
		backdrop-filter: blur(1px);
		clip-path: polygon(
			0 0,
			100% 0,
			99% 16%,
			100% 24%,
			98.7% 40%,
			100% 48%,
			99% 67%,
			100% 78%,
			99% 90%,
			100% 100%,
			0 100%,
			1% 84%,
			0 67%,
			1.4% 54%,
			0 43%,
			1% 27%,
			0 18%,
			1% 9%
		);
		pointer-events: none;
	}
	.photo .tape {
		position: absolute;
		top: -14px;
		left: 50%;
		z-index: 1;
		width: 120px;
		height: 30px;
		margin-left: -60px;
		transform: rotate(4deg);
	}

	/* Instrument: numbered sections. */
	.index {
		margin-bottom: var(--space-3);
		color: var(--color-accent);
	}
	.jobs-head {
		display: grid;
		gap: var(--space-4);
	}
	.body {
		display: grid;
		gap: var(--space-1);
		font-size: var(--text-read);
		line-height: var(--leading-body);
	}

	.chapter {
		padding-block: var(--space-7);
	}
	/* The estimate leads into the first story, so no rule comes between them. */
	#work .estimate {
		margin-top: var(--space-3);
		font-size: var(--text-2xl);
		line-height: 1.35;
	}
	article {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 0.92fr);
		align-items: center;
		gap: var(--space-7);
		border-top: 1px solid var(--color-border);
		padding-block: var(--space-7);
	}
	#immertec {
		border-top: none;
		padding-top: var(--space-6);
	}
	article .copy {
		font-size: var(--text-read);
		line-height: 1.5;
	}
	article .copy > .meta {
		color: var(--color-accent);
	}
	h3 {
		font-size: var(--text-2xl);
	}
	#immertec .annotated :global(.aside) {
		width: min(14.5em, 100%);
		padding-block: 2px;
		--slant: -1deg;
	}
	#lgtm-studio .annotated:not(.cat) {
		--slant: 3deg;
		--side: -1;
	}
	#alice .annotated :global(.aside) {
		max-width: min(100%, 14em);
		text-wrap: balance;
	}
	.principles {
		margin-top: var(--space-5);
	}
	.principle {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: var(--space-3) var(--space-6);
		border-top: 1px solid var(--color-border);
		padding-block: var(--space-6);
	}
	.principle h3 {
		font-size: var(--text-xl);
		line-height: 1.3;
		text-wrap: balance;
	}
	/* With no room beside the text, a note goes under it and hangs over the divider. */
	.principle {
		--slant: -4deg;
		--hang: calc(-1 * (var(--space-6) + var(--space-4)));
	}
	.principle:nth-child(even) {
		--slant: 2deg;
	}
	.principle :global(.post-it) {
		max-width: min(100%, 22em);
		text-wrap: balance;
	}
	/* Narrower than its column, so the note has room after the last line. */
	.principle p {
		max-width: 30rem;
		font-size: var(--text-read);
		line-height: 1.6;
	}

	.game {
		padding-top: 0;
	}
	.game h2 {
		margin-bottom: var(--space-3);
		color: var(--color-muted);
	}

	/* ---- Instrument: the close, with a prompt and a blinking cursor ---- */
	.closing {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-6) var(--space-8);
		align-items: end;
		padding-block: var(--space-7) var(--section-y);
		border-top: 1px solid var(--color-border);
	}
	.prompt {
		margin-right: var(--space-2);
		font-size: 0.8em;
		color: var(--color-accent);
	}
	.cursor {
		display: inline-block;
		width: 0.5em;
		height: 1em;
		margin-left: 0.15em;
		vertical-align: -0.12em;
		background: var(--color-accent);
		animation: blink 1.1s steps(1) infinite;
	}

	@media (prefers-reduced-motion: reduce) {
		.led,
		.cursor,
		.name path,
		mark {
			animation: none;
		}
	}

	@media (max-width: 25rem) {
		.hero h1 {
			font-size: min(var(--text-hero), 12vw);
		}
	}
	@media (max-width: 820px) {
		.hero {
			padding-top: var(--space-6);
			max-width: 40rem;
			font-size: var(--text-read);
		}
		.first {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-4);
		}
		.story {
			font-size: var(--text-read);
		}
		.curiosity {
			font-size: var(--text-lg);
		}
		.jobs-head {
			max-width: 40rem;
			margin-inline: auto;
		}
		.photo-area {
			grid-row: 1;
			width: min(45vw, 220px);
			transform: translateX(-10%) rotate(-3deg);
		}
		.photo {
			transform: none;
			padding: var(--space-2) var(--space-2) 0;
		}
		.photo figcaption {
			padding-inline-start: var(--space-1);
			font-size: var(--text-lg);
		}
		.title-board p {
			font-size: var(--text-read);
		}
		.thesis {
			font-size: clamp(1.2rem, 5.6vw, 1.5rem);
		}
		article {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-4);
			padding-block: var(--space-6);
		}
		.principle {
			grid-template-columns: minmax(0, 1fr);
		}
		.closing {
			grid-template-columns: 1fr;
			justify-items: start;
		}
	}
</style>

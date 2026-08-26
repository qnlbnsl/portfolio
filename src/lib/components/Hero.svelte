<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { onMount, onDestroy } from 'svelte';
	import { useMotionValue } from 'svelte-motion';

	import EvervaultCard from './EvervaultCard.svelte';

	let heroMouseX = useMotionValue(0);
	let heroMouseY = useMotionValue(0);

	let visible = false;
	let isDesktop = false; // Default to mobile

	onMount(() => {
		visible = true;

		const mediaQuery = window.matchMedia('(min-width: 768px)');
		const updateDesktopStatus = () => {
			isDesktop = mediaQuery.matches;
		};

		updateDesktopStatus(); // Check initial status
		mediaQuery.addEventListener('change', updateDesktopStatus);

		// Cleanup listener on component destroy
		return () => {
			mediaQuery.removeEventListener('change', updateDesktopStatus);
		};
	});

	function handleHeroMouseMove(event: MouseEvent) {
		const target = event.currentTarget as HTMLElement;
		if (!target) return;
		const rect = target.getBoundingClientRect();
		heroMouseX.set(event.clientX - rect.left);
		heroMouseY.set(event.clientY - rect.top);
	}
</script>

<section
	class="relative flex min-h-[90vh] items-center justify-center overflow-hidden"
	onmousemove={handleHeroMouseMove}
	role="group"
>
	{#if visible}
		<div class="from-secondary to-base-100 absolute inset-0 z-[-2] bg-gradient-to-br"></div>
		{#if isDesktop}
			<div
				class="gradient-overlay absolute inset-0 z-[-1] bg-[radial-gradient(circle_at_70%_50%,rgba(var(--accent-rgb),0.08)_0%,transparent_70%)]"
			></div>
		{/if}
		<div
			class="z-10 mx-auto grid w-full max-w-screen-xl grid-cols-1 gap-8 p-4 md:grid-cols-2 md:p-8"
		>
			{#if isDesktop}
				<div class="absolute inset-0 z-[-1]">
					<EvervaultCard parentMouseX={heroMouseX} parentMouseY={heroMouseY} />
				</div>
			{/if}
			<div
				class="pointer-events-none relative order-1 flex items-center justify-center md:order-2"
				in:fade={{ duration: 1200, delay: 500 }}
			>
				<div class="relative mx-auto mb-2.5 w-full max-w-[240px] md:max-w-[340px]">
					<div
						aria-hidden="true"
						class="bg-accent absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl"
					></div>
					<div
						class="image-frame ring-accent/50 relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl ring-1 will-change-transform backface-hidden"
					>
						<img
							src="/images/profile.png"
							alt="Kunal Bansal"
							class="pointer-events-auto h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-105"
						/>
					</div>
				</div>
			</div>
			<div
				class="bg-base-100/50 pointer-events-none order-2 flex flex-col justify-center rounded-xl p-4 text-center md:order-1 md:p-5 md:text-left"
				in:fade={{ duration: 1000, delay: 300 }}
			>
				<h1
					class="font-secondary mb-6 flex flex-col items-center text-4xl leading-tight font-bold md:items-start md:text-5xl"
				>
					<span in:fly={{ y: 30, duration: 800, delay: 500 }}>Welcome to</span>
					<span class="highlight text-accent" in:fly={{ y: 30, duration: 800, delay: 700 }}
						>the journey</span
					>
					<span in:fly={{ y: 30, duration: 800, delay: 900 }}>of a tech innovator</span>
				</h1>
				<p
					class="mx-auto mb-8 max-w-lg text-base leading-relaxed md:mx-0 md:text-lg"
					in:fly={{ y: 20, duration: 800, delay: 1100 }}
				>
					Bridging cutting-edge research with real-world solutions in AR/VR, healthcare technology,
					and AI.
				</p>
				<div
					class="cta-container flex flex-wrap justify-center gap-4 md:justify-start"
					in:fly={{ y: 20, duration: 800, delay: 1300 }}
				>
					<button
						onclick={() => (window.location.href = '/contact')}
						class="cta-button btn btn-primary no-animation md:btn-wide pointer-events-auto flex-1 md:flex-none"
					>
						Let's Collaborate
					</button>
					<button
						onclick={() => (window.location.href = '/projects')}
						class="cta-button btn btn-primary no-animation md:btn-wide pointer-events-auto flex-1 md:flex-none"
					>
						View Projects
					</button>
				</div>
			</div>
		</div>
	{/if}
</section>

<script>
	import { onMount } from 'svelte';

	let showBackToTop = $state(false);

	function handleScroll() {
		showBackToTop = window.scrollY > 500;
	}

	onMount(() => {
		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}
</script>

{#if showBackToTop}
	<button class="back-to-top" onclick={scrollToTop} aria-label="Back to top">
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
		>
			<path d="M12 19V5" />
			<path d="m5 12 7-7 7 7" />
		</svg>
	</button>
{/if}

<style>
	:global(.dark) .back-to-top {
		background: #374151;
	}

	.back-to-top {
		position: fixed;
		right: 24px;
		bottom: 24px;

		width: 48px;
		height: 48px;

		border: none;
		border-radius: 50%;

		background: #374151;
		color: white;

		cursor: pointer;

		display: flex;
		align-items: center;
		justify-content: center;

		box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
	}

	.back-to-top:hover {
		transform: translateY(-2px);
	}
</style>

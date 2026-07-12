<script>
	import { onMount } from 'svelte';
	import ArrowUp from '$lib/icons/ArrowUp.svelte';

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
		<ArrowUp />
	</button>
{/if}

<style>
	:global(.dark) .back-to-top {
		background: white;
		color: #374151;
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

		transition: .2s;

		box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
	}

	.back-to-top:hover {
		transform: translateY(-2px);
	}
</style>

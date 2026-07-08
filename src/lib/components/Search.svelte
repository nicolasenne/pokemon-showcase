<script>
	import Search from '$lib/icons/Search.svelte';

	let { value = $bindable() } = $props();
</script>

<div class="search">
	<span class="search-icon">
		<Search />
	</span>

	<input type="text" placeholder="Search Pokémon..." class="searchbar" bind:value />
</div>

<style>
	:global(.dark) .searchbar {
		background: #1f2937;
		border-color: #374151;
		color: #f9fafb;
	}
	:global(.dark) .searchbar::placeholder {
		color: #9ca3af;
	}
	:global(.dark) .search-icon {
		color: #9ca3af;
	}
	.search {
		display: flex;
		align-items: center;
		gap: 20px;
		position: relative;
		flex-grow: 1;
	}
	.searchbar {
		width: 100%;
		padding: 1rem 1rem 1rem 3rem;
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		background: white;
		font-size: 1rem;
	}
	.search-icon {
		position: absolute;
		left: 16px;
		top: 50%;
		transform: translateY(-50%);
		width: 20px;
		height: 20px;
		color: #828892;
	}
</style>

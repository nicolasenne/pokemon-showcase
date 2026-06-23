<script>
	let { value = $bindable() } = $props();
</script>

<div class="search">
	<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
		<circle cx="11" cy="11" r="8"></circle>
		<path d="m21 21-4.3-4.3"></path>
	</svg>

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

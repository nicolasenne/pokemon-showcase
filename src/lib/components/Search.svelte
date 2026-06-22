<script>
	let { value = $bindable() } = $props();
</script>

<div class="search">
	<svg
		class="search-icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
	>
		<circle cx="11" cy="11" r="8"></circle>
		<path d="m21 21-4.3-4.3"></path>
	</svg>

	<input
		type="text"
		placeholder="Search Pokémon..."
		class="searchbar"
		bind:value
	/>
</div>

<style>
	.search {
		display: flex;
		align-items: center;
		gap: 20px;
		margin-bottom: 2rem;
		position: relative;
	}

	.searchbar {
		width: 100%;
		padding: 1rem 1rem 1rem 3rem;
		border: 1px solid #e5e7eb;
		border-radius: 16px;
		background: white;
		font-size: 1rem;
	}

	.search-icon {
		position: absolute;
		left: 16px;
		top: 50%;
		transform: translateY(-50%);
		width: 18px;
		height: 18px;
		color: #9ca3af;
	}
</style>
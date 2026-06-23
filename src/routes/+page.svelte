<script>
	import { onMount } from 'svelte';

	import { getPokemon, getAllPokemon, getPokemonByType } from '$lib/api/pokemon';

	import PokemonCard from '$lib/components/PokemonCard.svelte';
	import EmptySlot from '$lib/components/EmptySlot.svelte';
	import DexCard from '$lib/components/DexCard.svelte';
	import Search from '$lib/components/Search.svelte';

	import { MAX_TEAM_SIZE, POKEMON_TYPES, REGIONS } from '$lib/constants/pokemon';

	import { matchesRegion } from '$lib/utils/pokemonFilters';

	let team = $state([]);
	let search = $state('');
	let allPokemon = $state([]);
	let selectedType = $state('all');
	let selectedRegion = $state('all');
	let hasActiveFilters = $derived(selectedType !== 'all' || selectedRegion !== 'all');
	let isDarkMode = $state(false);

	onMount(async () => {
		allPokemon = await getAllPokemon();
	});

	let emptySlots = $derived(Math.max(0, MAX_TEAM_SIZE - team.length));

	let normalizedSearch = $derived(search.trim().toLowerCase());

	let filteredPokemon = $derived(
		allPokemon.filter((pokemon) => {
			const matchesSearch = !normalizedSearch || pokemon.name.includes(normalizedSearch);

			return matchesSearch && matchesRegion(pokemon, selectedRegion);
		})
	);

	let showBackToTop = $state(false);

	function handleScroll() {
		showBackToTop = window.scrollY > 500;
	}

	onMount(() => {
		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener(
				'scroll',
				handleScroll
			);
		};
	});

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}

	async function filterByType(type) {
		selectedType = type;
		if (type === 'all') {
			allPokemon = await getAllPokemon();
			return;
		}
		allPokemon = await getPokemonByType(type);
	}

	async function clearFilters() {
		selectedType = 'all';
		selectedRegion = 'all';

		allPokemon = await getAllPokemon();
	}

	async function addPokemonByName(name) {
		const pokemon = await getPokemon(name);

		if (team.some((p) => p.id === pokemon.id)) {
			return;
		}

		if (team.length >= MAX_TEAM_SIZE) {
			return;
		}

		team = [...team, pokemon];
		search = '';
	}

	function removePokemon(id) {
		team = team.filter((pokemon) => pokemon.id !== id);
	}

	async function togglePokemon(name) {
		const existingPokemon = team.find(
			(pokemon) =>
				pokemon.name.toLowerCase() ===
				name.toLowerCase()
		);

		if (existingPokemon) {
			removePokemon(existingPokemon.id);
			return;
		}

		await addPokemonByName(name);
	}

	function toggleDarkMode() {
		isDarkMode = !isDarkMode;
	}
</script>

<svelte:head>
	<title>Pokémon Team Showcase | Your Personal Pokémon Team Builder</title>
</svelte:head>

<div
	class="container"
	class:dark={isDarkMode}
>
	<!-- Hero -->
	<header class="hero">
		<div class="hero-top">
			<div>
				<h1>Pokémon Team Showcase</h1>
				<p>Build and customize your Pokémon team with type and region filters.</p>
			</div>
			<div class="hero-links">
				<a
					href="https://github.com/nicolasenne"
					target="_blank"
					rel="noopener noreferrer"
					class="github-link"
					aria-label="View source code"
				>
					<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" >
						<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.18 1.17a11.1 11.1 0 0 1 5.78 0c2.21-1.48 3.18-1.17 3.18-1.17.62 1.58.23 2.74.11 3.03.73.8 1.18 1.82 1.18 3.07 0 4.41-2.7 5.38-5.27 5.67.41.35.78 1.04.78 2.09 0 1.51-.01 2.72-.01 3.09 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
					</svg>
				</a>
				<button
					class="icon-button"
					onclick={toggleDarkMode}
				>
					{#if isDarkMode}
						<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#5f6da0" stroke-width="2">
							<circle cx="12" cy="12" r="5"/>
							<line x1="12" y1="1" x2="12" y2="3"/>
							<line x1="12" y1="21" x2="12" y2="23"/>
							<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
							<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
							<line x1="1" y1="12" x2="3" y2="12"/>
							<line x1="21" y1="12" x2="23" y2="12"/>
							<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
							<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
						</svg>
					{:else}
						<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
							<path d="M21 12.79A9 9 0 1 1 11.21 3c0 .34.02.67.05 1A7 7 0 0 0 20 12.74c.34.03.67.05 1 .05z"/>
						</svg>
					{/if}
				</button>
			</div>
		</div>
	</header>
	<hr />

	<!-- Pokémon Team -->
	<div class="team-section">
		<h2>My Team</h2>
		<div class="team-grid">
			{#each team as pokemon (pokemon.id)}
				<PokemonCard
					id={pokemon.id}
					name={pokemon.name}
					image={pokemon.image}
					types={pokemon.types}
					onRemove={removePokemon}
				/>
			{/each}

			{#each Array(emptySlots) as _, i (i)}
				<EmptySlot />
			{/each}
		</div>
	</div>
	<hr />

	<!-- Pokédex -->
	<div class="pokedex-section">
		<h2>POKÉDEX</h2>
		<div class="pokedex-filters">
			<Search bind:value={search} />

			<div class="type-filter">
				<label for="type-select"> Filter by </label>

				<!-- Types -->
				<div class="select-wrapper">
					<select
						id="type-select"
						bind:value={selectedType}
						onchange={(e) => filterByType(e.target.value)}
					>
						{#each POKEMON_TYPES as type, t (t)}
							<option value={type.value}>
								{type.label}
							</option>
						{/each}
					</select>
					<span class="arrow"
						><svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
							><path
								d="M4.293 8.293a1 1 0 0 1 1.414 0L12 14.586l6.293-6.293a1 1 0 1 1 1.414 1.414l-7 7a1 1 0 0 1-1.414 0l-7-7a1 1 0 0 1 0-1.414Z"
								fill="#6b7280"
							/></svg
						></span
					>
				</div>

				<!-- Regions -->
				<div class="select-wrapper">
					<div class="region-filter">
						<select id="region-select" bind:value={selectedRegion}>
							{#each REGIONS as region}
								<option value={region.value}>
									{region.label}
								</option>
							{/each}
						</select>
						<span class="arrow"
							><svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
								><path
									d="M4.293 8.293a1 1 0 0 1 1.414 0L12 14.586l6.293-6.293a1 1 0 1 1 1.414 1.414l-7 7a1 1 0 0 1-1.414 0l-7-7a1 1 0 0 1 0-1.414Z"
									fill="#6b7280"
								/></svg
							></span
						>
					</div>
				</div>

				<!-- Clear Filters -->
				{#if hasActiveFilters}
					<button class="clear-filters" onclick={clearFilters}> Clear Filters </button>
				{/if}
			</div>
		</div>

		<div class="pokedex-grid">
			{#each filteredPokemon as pokemon (pokemon.name)}
				{@const inTeam = team.some((p) => p.name.toLowerCase() === pokemon.name.toLowerCase())}
				<DexCard
					{pokemon}
					selected={inTeam}
					onSelect={togglePokemon}
				/>
			{/each}
		</div>
	</div>
	<hr />

	<!-- Footer -->
	 <footer class="footer">
		<p>
			Made with ❤️ by
			<a
				href="https://github.com/nicolasenne"
				target="_blank"
				rel="noopener noreferrer"
			>
				Nicolas Enne
			</a>
		</p>

		<p class="copyright">
			Pokémon and Pokémon character names are trademarks of Nintendo,
			Game Freak and The Pokémon Company. This project is unofficial and
			created for educational purposes.
		</p>
	</footer>

	{#if showBackToTop}
		<button
			class="back-to-top"
			onclick={scrollToTop}
			aria-label="Back to top"
		>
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
</div>

<style>
	/* Layout */
	.container {
		max-width: 1600px;
		margin: 0 auto;
		padding: 2rem 3rem;
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}
	.container.dark {
		background: #111827;
		color: #f9fafb;
	}
	.container.dark select {
		background: #1f2937;
		border-color: #374151;
		color: #f9fafb;
	}

	/* Hero */
	.container.dark .hero p {
		color: #9ca3af;
	}
	.hero-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.hero-links {
		display: flex;
		gap: 16px;
	}
	.hero-top h1 {
		font-size: 1.5rem;
		text-transform: uppercase;
	}
	.hero p {
		color: #6b7280;
		font-size: 0.9rem;
		margin: 0;
	}
	.hero svg {
		fill: #5f6da0;
		cursor: pointer;
	}

	/* Team */
	.team-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1rem;
	}

	/* Pokédex */
	.pokedex-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
		gap: 1rem;
	}

	.pokedex-filters {
		display: flex;
		gap: 12px;
		width: 100%;
		align-items: center;
		margin-bottom: 2rem;
	}

	.type-filter {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		white-space: nowrap;
	}

	.type-filter label {
		font-size: 0.9rem;
		color: #6b7280;
		font-weight: 500;
	}

	.type-filter select {
		padding: 1rem;
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		background: white;
		text-transform: capitalize;
		cursor: pointer;
		appearance: none;
		min-width: 140px;
		-webkit-appearance: none;
		-moz-appearance: none;
	}

	.select-wrapper {
		position: relative;
	}

	.arrow {
		position: absolute;
		right: 12px;
		top: 50%;
		transform: translateY(-50%);
		pointer-events: none;
		color: #6b7280;
	}

	.clear-filters {
		border: none;
		background: none;
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;
		text-decoration: underline;
		transition: 0.2s;
	}

	.clear-filters:hover {
		opacity: 0.5;
	}

	/* Footer */
	:global(.dark) .footer {
  	border-color: #374151;
	}
	:global(.dark) .footer p {
		color: #9ca3af;
	}
	.footer {
		padding: 1rem 0 2rem;
		text-align: center;
	}
	.footer p {
		margin: 0;
		color: #6b7280;
		font-size: .9rem;
	}
	.footer a {
		color: inherit;
		font-weight: 600;
		text-decoration: none;
	}
	.footer a:hover {
		text-decoration: underline;
	}
	.copyright {
		margin-top: .5rem;
		font-size: .8rem;
		text-wrap: balance;
	}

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

	/* Responsive */
	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (max-width: 600px) {
		.hero-top {
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
		}
		.team-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		.pokedex-filters {
			flex-direction: column;
			align-items: stretch;
		}
		.type-filter {
			width: 100%;
			flex-wrap: wrap;
		}
	}
</style>

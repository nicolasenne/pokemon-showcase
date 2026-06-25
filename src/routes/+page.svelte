<script>
	const REGION_TO_GENERATION = {
		kanto: 'generation-i',
		johto: 'generation-ii',
		hoenn: 'generation-iii',
		sinnoh: 'generation-iv',
		unova: 'generation-v',
		kalos: 'generation-vi',
		alola: 'generation-vii',
		galar: 'generation-viii',
		paldea: 'generation-ix'
	};

	import { onMount } from 'svelte';

	// API
	import {
		getPokemonByUrl,
		getPokemonId,
		getAllPokemon,
		getPokemonByType,
		getGenerationSpecies
	} from '$lib/api/pokemon';

	// Constants
	import {
		MAX_TEAM_SIZE,
		POKEMON_TYPES,
		REGIONS
	} from '$lib/constants/pokemon';
	import { FORM_OPTIONS, matchesForm } from '$lib/constants/forms';

	// Utils
	import { matchesRegion } from '$lib/utils/pokemonFilters.js';
	import {
		saveTeam,
		loadTeam,
		saveTheme,
		loadTheme
	} from '$lib/utils/storage';

	// Components
	import PokemonCard from '$lib/components/PokemonCard.svelte';
	import EmptySlot from '$lib/components/EmptySlot.svelte';
	import DexCard from '$lib/components/DexCard.svelte';
	import Search from '$lib/components/Search.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import BackToTop from '$lib/components/BackToTop.svelte';
	import Hero from '$lib/components/Hero.svelte';

	let team = $state([]);
	let search = $state('');
	let allPokemon = $state([]);
	let selectedType = $state('all');
	let selectedRegion = $state('all');
	let hasActiveFilters = $derived(
		selectedType !== 'all' ||
		selectedRegion !== 'all' ||
		selectedForm !== 'all'
	);
	let generationSpecies = $state({});
	let isDarkMode = $state(false);
	let loaded = $state(false);
	let selectedForm = $state('all');

	onMount(async () => {
		allPokemon = await getAllPokemon();

		const entries = await Promise.all(
			Object.entries(REGION_TO_GENERATION).map(
				async ([region, generation]) => [
					region,
					await getGenerationSpecies(generation)
				]
			)
		);

		generationSpecies = Object.fromEntries(entries);

		team = loadTeam();
		isDarkMode = loadTheme();

		loaded = true;
	});

	let emptySlots = $derived(Math.max(0, MAX_TEAM_SIZE - team.length));

	let normalizedSearch = $derived(search.trim().toLowerCase());

	let filteredPokemon = $derived(
		allPokemon.filter((pokemon) => {
			const matchesSearch =
				!normalizedSearch ||
				pokemon.name.includes(normalizedSearch);

			return (
				matchesSearch &&
				matchesRegion(
					pokemon,
					selectedRegion,
					generationSpecies
				) &&
				matchesForm(pokemon, selectedForm)
			);
		})
	);

	$effect(() => {
		if (!loaded) return;
		saveTeam(team);
		saveTheme(isDarkMode);
	});

	async function filterByType(type) {
		selectedType = type;
		if (type === 'all') {
			allPokemon = await getAllPokemon();
			return;
		}
		allPokemon = await getPokemonByType(type);
	}

	async function clearFilters() {
		selectedRegion = 'all';
		selectedForm = 'all';

		if (selectedType === 'all') {
			return;
		}

		selectedType = 'all';
		allPokemon = await getAllPokemon();
	}
	
	async function addPokemon(pokemonEntry) {
		const pokemon = await getPokemonByUrl(
			pokemonEntry.url
		);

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
	
	async function togglePokemon(pokemon) {
		const existingPokemon = team.find(
			(p) =>
				p.name.toLowerCase() ===
				pokemon.name.toLowerCase()
		);

		if (existingPokemon) {
			removePokemon(existingPokemon.id);
			return;
		}

		await addPokemon(pokemon);
	}

	function toggleDarkMode() {
		isDarkMode = !isDarkMode;
	}
</script>

<!-- Head -->
<svelte:head>
	<title>Pokémon Team Showcase | Your Personal Pokémon Team Builder</title>
</svelte:head>

<div class="container" class:dark={isDarkMode}>
	<!-- Hero -->
	<Hero {isDarkMode} {toggleDarkMode} />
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

				<!-- Forms -->
				<div class="select-wrapper">
					<select bind:value={selectedForm}>
						{#each FORM_OPTIONS as form}
							<option value={form.value}>
								{form.label}
							</option>
						{/each}
					</select>

					<span class="arrow">
						<svg width="24" height="24" viewBox="0 0 24 24">
							<path
								d="M4.293 8.293a1 1 0 0 1 1.414 0L12 14.586l6.293-6.293a1 1 0 1 1 1.414 1.414l-7 7a1 1 0 0 1-1.414 0l-7-7a1 1 0 0 1 0-1.414Z"
								fill="#6b7280"
							/>
						</svg>
					</span>
				</div>
				
				<!-- Clear Filters -->
				{#if hasActiveFilters}
					<button class="clear-filters" onclick={clearFilters}> Clear Filters </button>
				{/if}
			</div>
		</div>

		<div class="pokedex-grid">
			{#each filteredPokemon as pokemon (pokemon.name)}
				{@const inTeam = team.some((p) => p.id === getPokemonId(pokemon.url))}
				<DexCard {pokemon} selected={inTeam} onSelect={togglePokemon} />
			{/each}
		</div>
	</div>
	<hr />

	<!-- Footer -->
	<Footer />
	<BackToTop />
</div>

<style>
	/* Layout */
	.container {
		max-width: 1600px;
		margin: 0 auto;
		padding: 2rem;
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

	/* Responsive */
	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (max-width: 600px) {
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

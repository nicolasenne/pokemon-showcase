<script>
	import { onMount } from 'svelte';
	import pokemonData from '$lib/data/pokemon.json';

	// Constants
	import { MAX_TEAM_SIZE } from '$lib/constants/team';
	import { REGIONS } from '$lib/constants/regions';
	import { POKEMON_TYPES } from '$lib/constants/types';
	import { FORM_OPTIONS, matchesForm } from '$lib/filters/forms';
	import {
	GROUP_OPTIONS,
	matchesGroup
} from '$lib/filters/groups';

	// Utils
	import { matchesRegion } from '$lib/filters/regions.js';
	import {
		saveTeam,
		loadTeam,
		saveTheme,
		loadTheme
	} from '$lib/utils/storage';
	import {
		getTeamFromUrl,
		updateTeamUrl
	} from '$lib/utils/share';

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
	let selectedForm = $state('all');
	let selectedGroup = $state('all');
	let hasActiveFilters = $derived(
		selectedType !== 'all' ||
		selectedRegion !== 'all' ||
		selectedForm !== 'all' ||
		selectedGroup !== 'all'
	);
	let isDarkMode = $state(false);
	let loaded = $state(false);

	onMount(() => {
		allPokemon = pokemonData;

		const savedTeam = loadTeam();
		const sharedTeam = getTeamFromUrl(allPokemon);

		if (sharedTeam) {
			team = sharedTeam.map((pokemon) => {
				const savedPokemon = savedTeam.find(
					(saved) => saved.id === pokemon.id
				);

				return savedPokemon ?? pokemon;
			});
		} else {
			team = savedTeam;
		}

		isDarkMode = loadTheme();

		loaded = true;
	});

	let emptySlots = $derived(Math.max(0, MAX_TEAM_SIZE - team.length));
	let normalizedSearch = $derived(search.trim().toLowerCase());
	let filteredPokemon = $derived(
		allPokemon.filter((pokemon) => {
			const matchesSearch =
				!normalizedSearch ||
				pokemon.displayName.toLowerCase().includes(normalizedSearch) ||
				pokemon.slug.includes(normalizedSearch);

			const matchesType =
				selectedType === 'all' ||
				pokemon.types.includes(selectedType);

			return (
				matchesSearch &&
				matchesType &&
				matchesRegion(pokemon, selectedRegion) &&
				matchesForm(pokemon, selectedForm) &&
				matchesGroup(pokemon, selectedGroup)
			);
		})
	);

	$effect(() => {
		if (!loaded) return;

		saveTeam(team);
		saveTheme(isDarkMode);
		
		updateTeamUrl(team);
	});

	// Filter by Type
	function filterByType(type) {
		selectedType = type;
	}

	// Clear Filters
	function clearFilters() {
		selectedType = 'all';
		selectedRegion = 'all';
		selectedForm = 'all';
		selectedGroup = 'all';
	}
	
	// Add Pokémon
	function addPokemon(pokemon) {
		if (team.some((p) => p.id === pokemon.id)) {
			return;
		}

		if (team.length >= MAX_TEAM_SIZE) {
			return;
		}

		team = [
			...team,
			{
				...pokemon,
				isShiny: false
			}
		];

		search = '';
		console.log(team);
	}

	// Remove Pokémon
	function removePokemon(id) {
		team = team.filter((pokemon) => pokemon.id !== id);
	}
	
	// Toggle Pokémon
	function togglePokemon(pokemon) {
		const existingPokemon = team.find(
			(p) => p.id === pokemon.id
		);

		if (existingPokemon) {
			removePokemon(existingPokemon.id);
			return;
		}

		addPokemon(pokemon);
	}

	// Toggle Shiny
	function toggleShiny(id) {
		team = team.map((pokemon) =>
			pokemon.id === id
				? {
						...pokemon,
						isShiny: !pokemon.isShiny
					}
				: pokemon
		);
	}

	// Toggle Dark Mode
	function toggleDarkMode() {
		isDarkMode = !isDarkMode;
	}
</script>

<!-- Head -->
<svelte:head>
	<title>Pokémon Team Showcase | Your Personal Pokémon Team Builder</title>
</svelte:head>

<div class="app-container" class:dark={isDarkMode}>
	<!-- Hero -->
	<Hero {isDarkMode} {toggleDarkMode} />
	<hr />

	<!-- Pokémon Team -->
	<div class="team-section">
		<h2>My Team</h2>
		<div class="team-grid">
			{#each team as pokemon (pokemon.id)}
				<PokemonCard
					{...pokemon}
					onRemove={removePokemon}
					onToggleShiny={toggleShiny}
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
				<!-- <label for="type-select"> Filter by </label> -->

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

				<!-- Groups -->
				<div class="select-wrapper">
				<select bind:value={selectedGroup}>
					{#each GROUP_OPTIONS as option}
						<option value={option.value}>
							{option.label}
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
					<button
						class="clear-filters"
						class:active={hasActiveFilters}
						onclick={clearFilters}
						disabled={!hasActiveFilters}
					>
						Clear Filters
					</button>
			</div>
		</div>

		<div class="pokedex-grid">
			{#each filteredPokemon as pokemon (pokemon.id)}
				{@const inTeam = team.some((p) => p.id === pokemon.id)}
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
	.app-container {
		max-width: 100%;
		margin: 0 auto;
		padding: 2rem;
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}
	.app-container.dark {
		background: #111827;
		color: #f9fafb;
	}
	.app-container.dark select {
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

	.type-filter select {
		padding: 1rem;
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		background: white;
		text-transform: capitalize;
		cursor: pointer;
		appearance: none;
		min-width: 160px;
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
		opacity: 0.1;
		pointer-events: none;
	}

	.clear-filters.active {
		opacity: 1;
		pointer-events: auto;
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
		.app-container {
			padding: 1rem;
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
			display: grid;
			grid-template-columns: repeat(2, 1fr);
		}
		.type-filter select {
			min-width: 100%;
		}
		.clear-filters {
			width: 100%;
		}
	}
</style>

<script>
	// ─────────────────────────────────────
	// Import
	// ─────────────────────────────────────
	import { onMount } from 'svelte';
	import pokemonData from '$lib/data/pokemon.json';

	// Constants & Filters
	import { MAX_TEAM_SIZE } from '$lib/constants/team';
	import { matchesForm } from '$lib/filters/forms';
	import { matchesGame } from '$lib/filters/games';
	import { matchesGroup } from '$lib/filters/groups';
	import { matchesRegion } from '$lib/filters/regions';

	// Utils
	import { saveTeam, loadTeam, saveTheme, loadTheme } from '$lib/utils/storage';
	import { getTeamFromUrl, updateTeamUrl } from '$lib/utils/share';

	// Components
	import BackToTop from '$lib/components/BackToTop.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import PokedexGrid from '$lib/components/PokedexGrid.svelte';
	import Team from '$lib/components/Team.svelte';

	// ─────────────────────────────────────
	// State
	// ─────────────────────────────────────
	let team = $state([]);
	let search = $state('');
	let allPokemon = $state([]);
	let draggingPokemonId = $state(null);
	let selectedType = $state('all');
	let selectedRegion = $state('all');
	let selectedForm = $state('all');
	let selectedGroup = $state('all');
	let selectedGame = $state('all');
	let isDarkMode = $state(false);
	let loaded = $state(false);

	// ─────────────────────────────────────
	// Lifecycle
	// ─────────────────────────────────────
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

	// ─────────────────────────────────────
	// Derived
	// ─────────────────────────────────────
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
				matchesGroup(pokemon, selectedGroup) &&
				matchesGame(pokemon, selectedGame)
			);
		})
	);
	let hasActiveFilters = $derived(
		selectedType !== 'all' ||
		selectedRegion !== 'all' ||
		selectedForm !== 'all' ||
		selectedGroup !== 'all' ||
		selectedGame !== 'all'
	);

	// ─────────────────────────────────────
	// Effects
	// ─────────────────────────────────────
	$effect(() => {
		if (!loaded) return;

		saveTeam(team);
		saveTheme(isDarkMode);
		
		updateTeamUrl(team);
	});

	// ─────────────────────────────────────
	// Team
	// ─────────────────────────────────────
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
	}

	function removePokemon(id) {
		team = team.filter((pokemon) => pokemon.id !== id);
	}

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

	// ─────────────────────────────────────
	// Drag and Drop
	// ─────────────────────────────────────
	function swapPokemon(fromId, toId) {

		if (fromId === toId) return;
		const from = team.findIndex((p) => p.id === fromId);
		const to = team.findIndex((p) => p.id === toId);
		const newTeam = [...team];
		[newTeam[from], newTeam[to]] = [newTeam[to], newTeam[from]];
		team = newTeam;
	}

	function startDrag(event, id) {
		draggingPokemonId = id;

		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setDragImage(event.currentTarget, 100, 100);
	}

	function endDrag(id) {
		if (draggingPokemonId === null) {
			return;
		}

		swapPokemon(draggingPokemonId, id);
		cancelDrag();
	}

	function cancelDrag() {
		draggingPokemonId = null;
	}

	// ─────────────────────────────────────
	// Filters
	// ─────────────────────────────────────
	function clearFilters() {
		selectedType = 'all';
		selectedRegion = 'all';
		selectedForm = 'all';
		selectedGroup = 'all';
		selectedGame = 'all';
	}

	// ─────────────────────────────────────
	// Theme
	// ─────────────────────────────────────
	function toggleDarkMode() {
		isDarkMode = !isDarkMode;
	}
</script>

<!-- Head -->
<svelte:head>
	<title>Pokémon Showcase | Build and Share Your Dream Pokémon Team</title>
	<meta name="description" content="Build, customize and share your ideal Pokémon team. Browse every Pokémon, regional forms, Mega Evolutions, Gigantamax, Paradox Pokémon and more.">
</svelte:head>

<div class="app-container" class:dark={isDarkMode}>
	<!-- Hero -->
	<Hero {isDarkMode} {toggleDarkMode} />
	<hr />

	<!-- Pokémon Team -->
	<Team
		{team}
		{emptySlots}
		{draggingPokemonId}
		onRemove={removePokemon}
		onToggleShiny={toggleShiny}
		onDragStart={startDrag}
		onDragEnd={endDrag}
		onCancelDrag={cancelDrag}
	/>
	<hr />

	<!-- Pokédex -->
	<div class="pokedex-section">
		<h2>POKÉDEX</h2>
		<FilterBar
			bind:search
			bind:selectedType
			bind:selectedRegion
			bind:selectedGroup
			bind:selectedForm
			bind:selectedGame
			{hasActiveFilters}
			onClear={clearFilters}
		/>

		<PokedexGrid
			pokemon={filteredPokemon}
			{team}
			onSelect={togglePokemon}
		/>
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

	/* Responsive */
	@media (max-width: 900px) {
	}

	@media (max-width: 600px) {
		.app-container {
			padding: 1rem;
		}
	}
</style>

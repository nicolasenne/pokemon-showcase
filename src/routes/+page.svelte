<script>
	import { getPokemon } from '$lib/api/pokemon';
	import PokemonCard from '$lib/components/PokemonCard.svelte';

  let team = $state([]);
  let search = $state('');
  let loading = $state(false);
  let error = $state(null);

  async function addPokemon() {
    const pokemon = await getPokemon(search);
    if (team.some((p) => p.id === pokemon.id)) {
      return;
    }
    if (team.length >= 6) return;
    team = [...team, pokemon];
  }
</script>

<svelte:head>
	<title>Pokémon Team Showcase</title>
</svelte:head>

<div class="container">
	<h1>Pokémon Team Showcase</h1>

	<h2>My Team</h2>

	<div class="team-grid">
		{#each team as pokemon}
			<PokemonCard
				name={pokemon.name}
				image={pokemon.image}
				types={pokemon.types}
			/>
		{/each}
	</div>

	<input
		type="text"
		placeholder="Search Pokémon"
		class="search"
    bind:value={search}
	/>

	<button onclick={addPokemon}>
		Search Pokémon
	</button>
</div>

<style>
	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 2rem;
	}

	h1 {
		text-align: center;
		margin-bottom: 2rem;
	}

	h2 {
		margin-bottom: 1rem;
	}

	.team-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.search {
		width: 100%;
		padding: 1rem;
		border: 1px solid #d1d5db;
		border-radius: 12px;
		margin-bottom: 1rem;
	}

	button {
		padding: 0.75rem 1rem;
		cursor: pointer;
	}

	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
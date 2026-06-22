<script>
	import { getPokemon, getAllPokemon } from '$lib/api/pokemon';
	import PokemonCard from '$lib/components/PokemonCard.svelte';
  import EmptySlot from '$lib/components/EmptySlot.svelte';
  import DexCard from '$lib/components/DexCard.svelte';
  import Search from '$lib/components/Search.svelte';
  import { onMount } from 'svelte';

  let team = $state([]);
  let search = $state('');
  let allPokemon = $state([]);
  const MAX_TEAM_SIZE = 6;

  onMount(async () => {
      allPokemon = await getAllPokemon();
    });

  let emptySlots = $derived(
    Math.max(0, MAX_TEAM_SIZE - team.length)
  );

  let normalizedSearch = $derived(
    search.trim().toLowerCase()
  );

  let filteredPokemon = $derived(
    !normalizedSearch
      ? allPokemon
      : allPokemon.filter((pokemon) =>
          pokemon.name.includes(
            normalizedSearch
          )
        )
  );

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
    team = team.filter(
      (pokemon) => pokemon.id !== id
    );
  }
</script>

<svelte:head>
	<title>Pokémon Team Showcase</title>
</svelte:head>

<div class="container">
  <!-- Hero -->
  <header class="hero">
    <h1>POKÉMON TEAM SHOWCASE</h1>
    <p>Create your dream Pokémon team!</p>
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
    <Search bind:value={search} />
  
    <div class="pokedex-grid">
      {#each filteredPokemon as pokemon (pokemon.name)}
        {@const inTeam = team.some(
          (p) =>
            p.name.toLowerCase() ===
            pokemon.name.toLowerCase()
        )}
        <DexCard
          pokemon={pokemon}
          selected={inTeam}
          onSelect={addPokemonByName}
        />
      {/each}
    </div>
   </div>
   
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

  /* Hero */
  .hero h1 {
    font-size: 1.5rem;
    letter-spacing: 2px;
  }
  .hero p {
    color: #6b7280;
    font-size: .9rem;
    margin: 0;
  }

  /* Team */
	.team-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1rem;
		margin-bottom: 2rem;
	}

  /* Pokédex */
  .pokedex-grid {
    display: grid;
    grid-template-columns:
      repeat(auto-fill, minmax(100px, 1fr));
    gap: 1rem;
  }

	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>

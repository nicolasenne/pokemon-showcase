<script>
	import { getPokemon, getAllPokemon } from '$lib/api/pokemon';
	import PokemonCard from '$lib/components/PokemonCard.svelte';

  let team = $state([]);
  let search = $state('');
  let allPokemon = $state([]);
  let loading = $state(false);
  let error = $state(null);
  let emptySlots = $derived(
	  Math.max(0, 6 - team.length)
  );
  let filteredPokemon = $derived(
    search.length === 0
      ? allPokemon
      : allPokemon
          .filter((pokemon) =>
            pokemon.name.includes(
              search.toLowerCase()
            )
          )
  );

  async function addPokemonByName(name) {
    const pokemon = await getPokemon(name);

    if (team.some((p) => p.id === pokemon.id)) {
      return;
    }

    if (team.length >= 6) {
      return;
    }
    team = [...team, pokemon];
    search = '';
  }

  async function loadPokemonList() {
    allPokemon = await getAllPokemon();
  }

  function getSpriteUrl(url) {
    const id = url.split('/').filter(Boolean).pop();
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }

  // function getArtworkUrl(url) {
  //   const id = url.split('/').filter(Boolean).pop();

  //   return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  // }

  function removePokemon(id) {
    team = team.filter(
      (pokemon) => pokemon.id !== id
    );
  }

  loadPokemonList();
</script>

<svelte:head>
	<title>Pokémon Team Showcase</title>
</svelte:head>

<div class="container">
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
        <div class="placeholder-card">
          <div class="placeholder-ball">
            <svg viewBox="0 0 100 100">
              <!-- corpo -->
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="currentColor"
              />
              <!-- faixa -->
              <rect
                x="10"
                y="46"
                width="80"
                height="4"
                fill="white"
              />
              <!-- anel -->
              <circle
                cx="50"
                cy="50"
                r="14"
                fill="white"
              />
              <!-- botão -->
              <circle
                cx="50"
                cy="50"
                r="12"
                fill="currentColor"
              />
            </svg>
          </div>

          <h3>Empty</h3>

          <p>Select a Pokémon</p>
        </div>
      {/each}
    </div>
  </div>
  <hr />

  <!-- Pokédex -->
   <div class="pokedex-section">
    <h2>POKÉDEX</h2>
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
        bind:value={search}
      />
    </div>
  
    <!-- Pokémon List -->
    <div class="section-header">
    </div>
  
    <div class="pokedex-grid">
      {#each filteredPokemon as pokemon (pokemon.name)}
  
        {@const inTeam = team.some(
          (p) => p.name.toLowerCase() === pokemon.name.toLowerCase()
        )}
  
        <button
          type="button"
          aria-label="{pokemon.name}"
          class="dex-card"
          class:selected={inTeam}
          onclick={() => addPokemonByName(pokemon.name)}
        >
          <img
            src={getSpriteUrl(pokemon.url)}
            alt="{pokemon.name}"
          />
          <!-- <img
            src={getArtworkUrl(pokemon.url)}
            alt={pokemon.name}
          /> -->
  
        </button>
      {/each}
    </div>
   </div>

</div>

<style>
  .container {
    max-width: 1600px;
    margin: 0 auto;
    padding: 2rem 3rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .hero h1 {
    font-size: 1.5rem;
    letter-spacing: 2px;
  }

  .hero p {
    color: #6b7280;
    font-size: .9rem;
    margin: 0;
  }

	.team-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1rem;
		margin-bottom: 2rem;
	}

  .placeholder-card {
    border: 2px dashed #e5e7eb;
    border-radius: 20px;
    min-height: 250px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: white;
  }

  .placeholder-ball {
    width: 50px;
    height: 50px;
    opacity: 0.2;
  }

  .placeholder-ball svg {
    stroke: #fff;
    stroke-width: 5;
    fill: none;
  }

  .placeholder-card h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 700;
    color: #6b7280;
  }

  .placeholder-card p {
    font-size: 0.8rem;
    color: #9ca3af;
  }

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

  .section-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .pokedex-grid {
    display: grid;
    grid-template-columns:
      repeat(auto-fill, minmax(100px, 1fr));
    gap: 1rem;
  }

  .dex-card {
    position: relative;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    padding: .8rem;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: all 0.15s ease;
  }

  .dex-card:hover {
    transform: translateY(-3px);
    border-color: #cbd5e1;
  }

  .dex-card.selected {
    opacity: 0.4;
  }

	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
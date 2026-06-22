<script>
	const team = Array(6).fill(null);
</script>

<svelte:head>
	<title>Pokémon Team Showcase</title>
</svelte:head>

<div class="container">
	<h1>Pokémon Team Showcase</h1>

	<h2>My Team</h2>

  <div class="team-grid">
    <div class="pokemon-card">
      <img
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/678.png"
        alt="Meowstic"
      />
      <h3>Meowstic</h3>
    </div>

    {#each Array(5) as _}
      <button class="team-slot">+</button>
    {/each}
  </div>

	<button class="share-button">
		Share Team
	</button>

	<input
		type="text"
		placeholder="Search Pokémon"
		class="search"
	/>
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
		margin-bottom: 1.5rem;
	}

	.team-slot {
		height: 140px;
		border-radius: 16px;
		border: 2px solid #d1d5db;
		background: white;
		font-size: 2rem;
		cursor: pointer;
	}

  .pokemon-card {
    background: white;
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 1rem;
    place-items: center;
  }

  .pokemon-card img {
    width: 200px;
    height: auto;
  }

	.share-button {
		margin-bottom: 2rem;
	}

	.search {
		width: 100%;
		padding: 1rem;
		border-radius: 12px;
		border: 1px solid #d1d5db;
	}

	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
<script>
	import { flip } from 'svelte/animate';

	import PokemonCard from './PokemonCard.svelte';
	import EmptySlot from './EmptySlot.svelte';

	let {
		team,
		emptySlots,
		draggingPokemonId,
		onRemove,
		onToggleShiny,
		onDragStart,
		onDragEnd,
		onCancelDrag
	} = $props();
</script>

<div class="team-section">
	<h2>My Team</h2>

	<div class="team-grid">
		{#each team as pokemon (pokemon.id)}
			<button
				animate:flip={{ duration: 300 }}
				type="button"
				class="team-card-button"
				class:dragging={draggingPokemonId === pokemon.id}
				draggable="true"
				ondragstart={(event) => onDragStart(event, pokemon.id)}
				ondragend={onCancelDrag}
				ondragover={(event) => event.preventDefault()}
				ondrop={() => onDragEnd(pokemon.id)}
			>
				<PokemonCard
					{...pokemon}
					{onRemove}
					{onToggleShiny}
				/>
			</button>
		{/each}

		{#each Array(emptySlots)}
			<EmptySlot />
		{/each}
	</div>
</div>

<style>
	.team-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 1rem;
	}

	.team-card-button {
		all: unset;
		display: block;
		cursor: grab;
	}

	.team-card-button:active {
		cursor: grabbing;
	}

	.dragging {
		opacity: 0.45;
	}

	@media (max-width: 900px) {
		.team-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (max-width: 600px) {
		.team-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
<script>
	import { TYPE_COLORS } from '$lib/constants/types';

let {
	id,
	displayName,
	imageUrl,
	isShiny = false,
	types = ['normal'],
	onRemove,
	onToggleShiny
} = $props();

	let primaryType = $derived(types[0]);
	let secondaryType = $derived(types[1] ?? primaryType);
	let shinyImageUrl = $derived(
		`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`
	);
	let currentImage = $derived(
		isShiny ? shinyImageUrl : imageUrl
	);
</script>

<div
	class="pokemon-card"
	style={`
    border: 2px solid ${TYPE_COLORS[secondaryType]}75;
    background-color: ${TYPE_COLORS[primaryType]}25;
  `}
>
	<button class="shiny-button" onclick={() => onToggleShiny(id)} > ✧ </button>
	<button class="remove-button" onclick={() => onRemove(id)}> ✕ </button>

	<img
		src={currentImage}
		alt={displayName}
		onerror={(event) => {
			event.currentTarget.src = imageUrl;
		}}
	/>
	<h3>{displayName}</h3>
	<div class="types">
		{#each types as type, i (i)}
			<span class="type" style={`background-color: ${TYPE_COLORS[type]}`}>
				{type}
			</span>
		{/each}
	</div>
</div>

<style>
	:global(.dark) .pokemon-card {
		background: #1f2937;
		border-color: #374151;
	}
	.pokemon-card {
		background: #fff;
		border-radius: 16px;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		transition: all 0.2s ease;
		border: 1px solid #ddd;
		position: relative;
		box-shadow: 0px 9px 10px -3px rgba(0, 0, 0, 0.1);
	}
	.pokemon-card:hover {
		transform: translateY(-2px);
	}
	.remove-button {
		position: absolute;
		top: 10px;
		right: 10px;
		width: 28px;
		height: 28px;
		border: none;
		border-radius: 999px;
		cursor: pointer;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.15s ease;
	}
	.pokemon-card:hover .remove-button {
		opacity: 1;
		pointer-events: auto;
	}
	.shiny-button {
		position: absolute;
		top: 10px;
		left: 10px;
		width: 28px;
		height: 28px;
		border: none;
		border-radius: 999px;
		cursor: pointer;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.15s ease;
		font-size: 1.3rem;
	}
	.pokemon-card:hover .shiny-button {
		opacity: 1;
		pointer-events: auto;
	}
	img {
		width: 150px;
		height: 150px;
		object-fit: contain;
	}
	h3 {
		margin: 0.5rem 0;
		font-size: 1rem;
		font-weight: bold;
		text-align: center;
	}
	.types {
		display: flex;
		gap: 0.2rem;
	}
	.type {
		padding: 0.25rem 0.75rem;
		border-radius: 8px;
		background: #f95587;
		color: white;
		font-size: 0.75rem;
		text-transform: capitalize;
		font-weight: 600;
	}
</style>

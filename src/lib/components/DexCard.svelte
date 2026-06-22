<script>
	import { getSpriteUrl } from '$lib/api/pokemon';

	let {
		pokemon,
		selected = false,
		onSelect
	} = $props();
</script>

<button
	type="button"
	aria-label={pokemon.name}
	class="dex-card"
	class:selected={selected}
	onclick={() => onSelect(pokemon.name)}
>
	<img
		src={getSpriteUrl(pokemon.url)}
		alt={pokemon.name}
	/>
</button>

<style>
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
</style>
<script>
	import { getSpriteUrl } from '$lib/api/pokemon';

	let { pokemon, selected, onSelect } = $props();
</script>

<button
	type="button"
	aria-label={pokemon.name}
	class="dex-card"
	class:selected
	onclick={() => onSelect(pokemon)}
>
	<img src={getSpriteUrl(pokemon.url)} alt={pokemon.name} />
	<p>{pokemon.displayName ?? pokemon.name}</p>

	{#if selected}
		<div class="selected-badge">✓</div>
	{/if}
</button>

<style>
	:global(.dark) .dex-card {
		background: #1f2937;
		border-color: #374151;
	}
	.dex-card {
		position: relative;
		background: white;
		border: 1px solid #e5e7eb;
		border-radius: 16px;
		padding: 0.8rem;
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
		border: 2px solid #22c5a2;
	}
	.dex-card p {
		font-size: 0.75rem;
		text-align: center;
		color: #6c7280;
		text-transform: capitalize;
		font-weight: 600;
	}
	.selected-badge {
		position: absolute;
		top: 8px;
		right: 8px;
		width: 22px;
		height: 22px;
		border-radius: 999px;
		background: #22c5a2;
		color: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		font-weight: bold;
	}
</style>

<script>
	import { TYPE_COLORS } from '$lib/constants/types';

	let {
		name = 'Meowstic',
		image,
		types = ['psychic']
	} = $props();

	const primaryType = types[0];
</script>

<div
	class="pokemon-card"
  style={`
    border: 1px solid ${TYPE_COLORS[primaryType]};
    background-color: ${TYPE_COLORS[primaryType]}25;
  `}
>
	<img src={image} alt={name} />

	<h3>{name}</h3>

	<div class="types">
		{#each types as type}
			<span
				class="type"
				style={`background-color: ${TYPE_COLORS[type]}`}
			>
				{type}
			</span>
		{/each}
	</div>
</div>

<style>
	.pokemon-card {
		background: white;
		border-radius: 16px;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		transition: all 0.2s ease;
    border: 1px solid #ddd;
	}

	.pokemon-card:hover {
		transform: translateY(-2px);
	}

	img {
		width: 150px;
		height: 150px;
		object-fit: contain;
	}

	h3 {
		margin: 0.5rem 0;
		font-size: 1rem;
	}

	.types {
		display: flex;
		gap: 0.5rem;
	}

	.type {
		padding: 0.25rem 0.75rem;
		border-radius: 999px;
		background: #f95587;
		color: white;
		font-size: 0.75rem;
	}
</style>
<script>
	import DexCard from './DexCard.svelte';

	let {
		pokemon,
		team,
		onSelect
	} = $props();
</script>

<div class="pokedex-grid">
	{#each pokemon as entry (entry.id)}
		{@const selected = team.some((p) => p.id === entry.id)}

		<DexCard
			pokemon={entry}
			{selected}
			{onSelect}
		/>
	{/each}
</div>

<style>
	.pokedex-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
		gap: 1rem;
	}
</style>
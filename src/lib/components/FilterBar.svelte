<script>
	import Search from './Search.svelte';
	import ChevronDown from '$lib/icons/ChevronDown.svelte';

	import { FORM_OPTIONS } from '$lib/filters/forms';
	import { GAMES } from '$lib/constants/games';
	import { GROUP_OPTIONS } from '$lib/filters/groups';
	import { REGIONS } from '$lib/constants/regions';
	import { POKEMON_TYPES } from '$lib/constants/types';

	let {
		search = $bindable(),

		selectedForm = $bindable(),
		selectedGame = $bindable(),
		selectedGroup = $bindable(),
		selectedRegion = $bindable(),
		selectedType = $bindable(),

		hasActiveFilters,
		onClear
	} = $props();
</script>

<div class="pokedex-filters">
	<Search bind:value={search} />

	<div class="type-filter">
		<!-- Types -->
		<div
			class:selected={selectedType !== 'all'}
			class="select-wrapper"
		>
			<select bind:value={selectedType}>
				{#each POKEMON_TYPES as type (type.value)}
					<option value={type.value}>
						{type.label}
					</option>
				{/each}
			</select>

			<span class="arrow">
				<ChevronDown />
			</span>
		</div>

		<!-- Regions -->
		<div
			class:selected={selectedRegion !== 'all'}
			class="select-wrapper"
		>
			<select bind:value={selectedRegion}>
				{#each REGIONS as region (region.value)}
					<option value={region.value}>
						{region.label}
					</option>
				{/each}
			</select>

			<span class="arrow">
				<ChevronDown />
			</span>
		</div>

		<!-- Groups -->
		<div
			class:selected={selectedGroup !== 'all'}
			class="select-wrapper"
		>
			<select bind:value={selectedGroup}>
				{#each GROUP_OPTIONS as option (option.value)}
					<option value={option.value}>
						{option.label}
					</option>
				{/each}
			</select>

			<span class="arrow">
				<ChevronDown />
			</span>
		</div>

		<!-- Forms -->
		<div
			class:selected={selectedForm !== 'all'}
			class="select-wrapper"
		>
			<select bind:value={selectedForm}>
				{#each FORM_OPTIONS as form (form.value)}
					<option value={form.value}>
						{form.label}
					</option>
				{/each}
			</select>

			<span class="arrow">
				<ChevronDown />
			</span>
		</div>

		<!-- Games -->
		<div
			class:selected={selectedGame !== 'all'}
			class="select-wrapper"
		>
			<select bind:value={selectedGame}>
				<option value="all">All Games</option>

				{#each GAMES as game (game.id)}
					<option value={game.id}>
						{game.label}
					</option>
				{/each}
			</select>

			<span class="arrow">
				<ChevronDown />
			</span>
		</div>

		<button
			class="clear-filters"
			class:active={hasActiveFilters}
			onclick={onClear}
			disabled={!hasActiveFilters}
		>
			Clear Filters
		</button>
	</div>
</div>

<style>
  :global(.dark) .type-filter select {
    background: #1f2937;
    border-color: #374151;
    color: #f9fafb;
  }

  :global(.dark) .arrow {
    color: #d1d5db;
  }

	.pokedex-filters {
		display: flex;
		gap: 12px;
		width: 100%;
		align-items: center;
		margin-bottom: 2rem;
	}

	.type-filter {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		white-space: nowrap;
	}

	.type-filter select {
		padding: 1rem;
		border: 1px solid #e5e7eb;
		border-radius: 8px;
		background: white;
		text-transform: capitalize;
		cursor: pointer;
		appearance: none;
		min-width: 160px;
		-webkit-appearance: none;
		-moz-appearance: none;
	}

	.select-wrapper {
		position: relative;
	}

	.select-wrapper.selected {
		border-radius: 8px;
		border: 1px solid var(--pokemon-blue);
	}

	.arrow {
		position: absolute;
		right: 12px;
		top: 50%;
		transform: translateY(-50%);
		pointer-events: none;
		color: #6b7280;
	}

	.clear-filters {
		border: none;
		background: none;
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;
		text-decoration: underline;
		transition: 0.2s;
		opacity: 0.1;
		pointer-events: none;
	}

	.clear-filters.active {
		opacity: 1;
		pointer-events: auto;
	}

	.clear-filters:hover {
		opacity: 0.5;
	}

	@media (max-width: 900px) {
		.pokedex-filters {
			flex-direction: column;
			align-items: stretch;
		}

		.type-filter {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
		}

		.type-filter select {
			min-width: 100%;
		}
	}

	@media (max-width: 600px) {
		.pokedex-filters {
			flex-direction: column;
			align-items: stretch;
		}

		.type-filter {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(2, 1fr);
		}

		.type-filter select {
			min-width: 100%;
		}

		.clear-filters {
			width: 100%;
		}
	}
</style>
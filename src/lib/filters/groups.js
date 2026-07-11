export const GROUP_OPTIONS = [
	{ value: 'all', label: 'All Pokémon' },
	{ value: 'starter', label: 'Starter' },
	{ value: 'baby', label: 'Baby' },
	{ value: 'fossil', label: 'Fossil' },
	{ value: 'legendary', label: 'Legendary' },
	{ value: 'mythical', label: 'Mythical' },
	{ value: 'paradox', label: 'Paradox' },
	{ value: 'ultra-beast', label: 'Ultra Beast' }
];

export function matchesGroup(pokemon, selectedGroup) {
	if (selectedGroup === 'all') {
		return true;
	}

	return pokemon.tags.includes(selectedGroup);
}

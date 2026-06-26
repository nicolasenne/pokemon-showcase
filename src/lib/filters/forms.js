export const FORM_OPTIONS = [
	{ value: 'all', label: 'All Forms' },
	{ value: 'mega', label: 'Mega' },
	{ value: 'regional', label: 'Regional' },
	{ value: 'gigantamax', label: 'G-max' },
	{ value: 'paradox', label: 'Paradox' },
	{ value: 'ultra-beast', label: 'Ultra Beast' }
];

export function matchesForm(pokemon, selectedForm) {
	if (selectedForm === 'all') {
		return true;
	}

	return pokemon.tags.includes(selectedForm);
}

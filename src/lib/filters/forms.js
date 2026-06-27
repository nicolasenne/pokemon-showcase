export const FORM_OPTIONS = [
	{ value: 'all', label: 'All Forms' },
	{ value: 'mega', label: 'Mega' },
	{ value: 'gigantamax', label: 'G-max' },
	{ value: 'regional', label: 'Regional' }
];

export function matchesForm(pokemon, selectedForm) {
	if (selectedForm === 'all') {
		return true;
	}

	return pokemon.tags.includes(selectedForm);
}

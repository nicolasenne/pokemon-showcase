export const FORM_OPTIONS = [
	{ value: 'all', label: 'All Forms' },
	{ value: 'standard', label: 'Standard' },
	{ value: 'mega', label: 'Mega' },
	{ value: 'gigantamax', label: 'G-max' },
	{ value: 'regional', label: 'Regional' }
];

export function matchesForm(pokemon, selectedForm) {
	if (selectedForm === 'all') {
		return true;
	}

	if (selectedForm === 'standard') {
		return pokemon.isDefault;
	}

	return pokemon.tags.includes(selectedForm);
}

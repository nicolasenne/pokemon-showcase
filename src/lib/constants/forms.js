export const FORM_FILTERS = {
	mega: ['-mega'],
	regional: ['-alola', '-galar', '-hisui', '-paldea'],
	paradox: ['great-tusk', 'iron-hands', 'flutter-mane'],
	ultra_beast: [
		'nihilego',
		'buzzwole',
		'pheromosa',
		'xurkitree',
		'celesteela',
		'kartana',
		'guzzlord',
		'poipole',
		'naganadel',
		'stakataka',
		'blacephalon'
	]
};

export function matchesForm(pokemon, selectedForm) {
	if (selectedForm === 'all') return true;

	if (selectedForm === 'mega') {
		return pokemon.name.includes('-mega');
	}

	if (selectedForm === 'regional') {
		return (
			pokemon.name.includes('-alola') ||
			pokemon.name.includes('-galar') ||
			pokemon.name.includes('-hisui') ||
			pokemon.name.includes('-paldea')
		);
	}

	return true;
}

export const FORM_OPTIONS = [
	{ value: 'all', label: 'All Forms' },
	{ value: 'mega', label: 'Mega' },
	{ value: 'regional', label: 'Regional' }
	// { value: 'paradox', label: 'Paradox' },
	// { value: 'ultra_beast', label: 'Ultra Beast' }
];

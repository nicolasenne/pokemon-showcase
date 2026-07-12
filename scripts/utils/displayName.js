function capitalize(word) {
	return word.charAt(0).toUpperCase() + word.slice(1);
}

export function formatPokemonName(name) {
	const EXPLICIT_NAMES = {
		'mr-mime': 'Mr. Mime',
		'mime-jr': 'Mime Jr.',
		farfetchd: "Farfetch'd",
		sirfetchd: "Sirfetch'd",
		'ho-oh': 'Ho-Oh',
		'porygon-z': 'Porygon-Z',
		'jangmo-o': 'Jangmo-o',
		'hakamo-o': 'Hakamo-o',
		'kommo-o': 'Kommo-o',
		'type-null': 'Type: Null',
		'wo-chien': 'Wo-Chien',
		'chien-pao': 'Chien-Pao',
		'ting-lu': 'Ting-Lu',
		'chi-yu': 'Chi-Yu'
	};

	if (name.startsWith('tauros-paldea')) {
		if (name.includes('blaze')) {
			return 'Tauros (Paldean Blaze)';
		}

		if (name.includes('aqua')) {
			return 'Tauros (Paldean Aqua)';
		}

		return 'Tauros (Paldean)';
	}

	if (name.startsWith('minior-') && name.endsWith('-meteor')) {
		return 'Minior Meteor';
	}

	if (name === 'mimikyu-disguised') {
		return 'Mimikyu';
	}

	if (name === 'tatsugiri-stretchy-mega') {
		return 'Mega Tatsugiri';
	}

	if (name === 'zygarde-50') {
		return 'Zygarde';
	}

	if (name === 'zygarde-10') {
		return 'Zygarde 10%';
	}

	if (name.endsWith('-standard')) {
		return formatPokemonName(name.replace('-standard', ''));
	}

	if (name.endsWith('-average')) {
		return formatPokemonName(name.replace('-average', ''));
	}

	if (name.endsWith('-male')) {
		return formatPokemonName(name.replace('-male', ''));
	}

	if (name.endsWith('-female')) {
		return formatPokemonName(name.replace('-female', ''));
	}

	if (EXPLICIT_NAMES[name]) {
		return EXPLICIT_NAMES[name];
	}

	if (name.includes('-mega')) {
		const [base, suffix] = name.split('-mega');

		const megaType = suffix.replace('-', '').toUpperCase();

		if (megaType) {
			return `Mega ${formatPokemonName(base)} ${megaType}`;
		}

		return `Mega ${formatPokemonName(base)}`;
	}

	if (name.endsWith('-gmax')) {
		const base = name.replace('-gmax', '');

		return `${formatPokemonName(base)} G-Max`;
	}

	const regionalForms = {
		'-alola': 'Alolan',
		'-galar': 'Galarian',
		'-hisui': 'Hisuian',
		'-paldea': 'Paldean'
	};

	for (const [suffix, label] of Object.entries(regionalForms)) {
		if (name.endsWith(suffix)) {
			const base = name.slice(0, -suffix.length);

			return `${formatPokemonName(base)} (${label})`;
		}
	}

	return name.split('-').map(capitalize).join(' ');
}

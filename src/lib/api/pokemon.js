const API_URL = 'https://pokeapi.co/api/v2';
const SPRITE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

const POKEMON_LIMIT = 2000;

function capitalize(word) {
	return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatPokemonName(name) {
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
		const base = name.split('-mega')[0];

		return `${formatPokemonName(base)} (Mega)`;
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

	if (name.startsWith('tauros-paldea')) {
		if (name.includes('blaze')) {
			return 'Tauros (Paldean Blaze Breed)';
		}

		if (name.includes('aqua')) {
			return 'Tauros (Paldean Aqua Breed)';
		}

		return 'Tauros (Paldean)';
	}

	return name.split('-').map(capitalize).join(' ');
}

export async function getPokemon(name) {
	const response = await fetch(`${API_URL}/pokemon/${name.toLowerCase()}`);

	if (!response.ok) {
		throw new Error(`Pokémon "${name}" not found`);
	}

	const data = await response.json();

	return {
		id: data.id,
		name: formatPokemonName(data.name),
		image: data.sprites.other['official-artwork'].front_default,
		types: data.types.map((type) => type.type.name)
	};
}

export async function getAllPokemon() {
	const response = await fetch(`${API_URL}/pokemon?limit=${POKEMON_LIMIT}`);

	const data = await response.json();

	return data.results.map((pokemon) => ({
		...pokemon,
		displayName: formatPokemonName(pokemon.name)
	}));
}

export function getPokemonId(url) {
	return Number(url.split('/').filter(Boolean).pop());
}

export function getSpriteUrl(url) {
	return `${SPRITE_URL}/${getPokemonId(url)}.png`;
}

export async function getPokemonByType(type) {
	const response = await fetch(`${API_URL}/type/${type}`);

	const data = await response.json();

	return data.pokemon.map((entry) => entry.pokemon);
}

export async function getPokemonByUrl(url) {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Pokémon not found`);
	}
	const data = await response.json();
	return {
		id: data.id,
		name: formatPokemonName(data.name),
		image: data.sprites.other['official-artwork'].front_default,
		types: data.types.map((type) => type.type.name)
	};
}

export async function getGenerationSpecies(generation) {
	const response = await fetch(`${API_URL}/generation/${generation}`);

	if (!response.ok) {
		throw new Error(`Generation "${generation}" not found`);
	}

	const data = await response.json();

	return new Set(data.pokemon_species.map((species) => species.name));
}

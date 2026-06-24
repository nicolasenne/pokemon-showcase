const API_URL = 'https://pokeapi.co/api/v2';
const SPRITE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

const POKEMON_LIMIT = 2000;

function formatPokemonName(name) {
	return name.charAt(0).toUpperCase() + name.slice(1);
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

import { writeFile } from 'node:fs/promises';
import { formatPokemonName } from './utils/displayName.js';
import { PARADOX_POKEMON, ULTRA_BEASTS, EXCLUDED_FORMS } from '../src/lib/constants/tags.js';

const POKEMON_LIMIT = 1025;
const API_URL = `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`;

const REGION_BY_GENERATION = {
	'generation-i': 'kanto',
	'generation-ii': 'johto',
	'generation-iii': 'hoenn',
	'generation-iv': 'sinnoh',
	'generation-v': 'unova',
	'generation-vi': 'kalos',
	'generation-vii': 'alola',
	'generation-viii': 'galar',
	'generation-ix': 'paldea'
};

const HISUI_POKEMON = new Set(['wyrdeer', 'ursaluna', 'kleavor', 'sneasler', 'overqwil']);

const GENERATION_NUMBER = {
	'generation-i': 1,
	'generation-ii': 2,
	'generation-iii': 3,
	'generation-iv': 4,
	'generation-v': 5,
	'generation-vi': 6,
	'generation-vii': 7,
	'generation-viii': 8,
	'generation-ix': 9
};

function getIdFromUrl(url) {
	return Number(url.split('/').filter(Boolean).pop());
}

function getFormTags(slug) {
	const tags = [];

	if (slug.includes('-mega')) {
		tags.push('mega', 'battle-only');
	}

	if (slug.includes('-gmax')) {
		tags.push('gigantamax', 'battle-only');
	}

	if (
		slug.endsWith('-alola') ||
		slug.endsWith('-galar') ||
		slug.endsWith('-hisui') ||
		slug.endsWith('-paldea') ||
		slug.includes('-paldea-')
	) {
		tags.push('regional');
	}

	if (PARADOX_POKEMON.has(slug)) {
		tags.push('paradox');
	}

	if (ULTRA_BEASTS.has(slug)) {
		tags.push('ultra-beast');
	}

	return tags;
}

async function getPokemonDetails(url, baseId, formId) {
	const response = await fetch(url);

	if (!response.ok) {
		throw new Error(`Failed to fetch ${url}`);
	}

	const data = await response.json();
	const species = await getSpeciesDetails(baseId);

	return {
		id: data.id,
		slug: data.name,

		baseId,
		formId,

		speciesName: formatPokemonName(data.name),
		displayName: formatPokemonName(data.name),

		types: data.types.map((type) => type.type.name),

		generation: species.generation,
		region: species.region,

		tags: [...species.tags, ...getFormTags(data.name)],

		hasGigantamax: data.name.includes('-gmax'),

		spriteUrl: data.sprites.front_default,
		imageUrl: data.sprites.other['official-artwork'].front_default
	};
}

async function getSpeciesDetails(id) {
	const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);

	if (!response.ok) {
		throw new Error(`Failed to fetch species ${id}`);
	}

	const data = await response.json();

	const tags = [];

	if (data.is_baby) {
		tags.push('baby');
	}

	if (data.is_legendary) {
		tags.push('legendary');
	}

	if (data.is_mythical) {
		tags.push('mythical');
	}

	const region = HISUI_POKEMON.has(data.name)
		? 'hisui'
		: REGION_BY_GENERATION[data.generation.name];

	return {
		generation: GENERATION_NUMBER[data.generation.name],
		region,
		tags
	};
}

async function getPokemonVarieties(id) {
	const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);

	if (!response.ok) {
		throw new Error(`Failed to fetch species ${id}`);
	}

	const data = await response.json();

	return data.varieties
		.filter((variety) => !EXCLUDED_FORMS.has(variety.pokemon.name))
		.map((variety) => variety.pokemon.url);
}

async function getPokemonVarietiesDetails(id) {
	const urls = await getPokemonVarieties(id);

	const pokemon = await Promise.all(urls.map((url, index) => getPokemonDetails(url, id, index)));

	const seen = new Set();

	return pokemon.filter((entry) => {
		// Só deduplicamos formas especiais
		if (!entry.tags.includes('battle-only')) {
			return true;
		}

		const key = `${entry.baseId}-${entry.displayName}`;

		if (seen.has(key)) {
			return false;
		}

		seen.add(key);

		return true;
	});
}

async function main() {
	console.log('Generating Pokémon data...');

	const response = await fetch(API_URL);

	if (!response.ok) {
		throw new Error('Failed to fetch Pokémon list');
	}

	const data = await response.json();

	const pokemon = (
		await Promise.all(
			data.results.map((entry) => getPokemonVarietiesDetails(getIdFromUrl(entry.url)))
		)
	).flat();

	await writeFile('./src/lib/data/pokemon.json', JSON.stringify(pokemon, null, 2));

	console.log(`Saved ${pokemon.length} Pokémon.`);
}

main().catch(console.error);

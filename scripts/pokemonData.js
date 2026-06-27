import { writeFile } from 'node:fs/promises';
import { formatPokemonName } from './utils/displayName.js';
import { PARADOX_POKEMON, ULTRA_BEASTS, EXCLUDED_FORMS } from '../src/lib/constants/tags.js';
import { STARTERS, FOSSIL } from '../src/lib/constants/groups.js';

const POKEMON_LIMIT = 1025;
const API_URL = `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`;

const speciesCache = new Map();
const skippedForms = [];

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

const HISUI_POKEMON = new Set(['wyrdeer', 'ursaluna', 'kleavor', 'sneasler', 'overqwil']);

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

async function fetchWithRetry(url, retries = 3) {
	for (let attempt = 1; attempt <= retries; attempt++) {
		try {
			const response = await fetch(url);

			if (response.status >= 500) {
				throw new Error(`HTTP ${response.status}`);
			}

			return response;
		} catch (error) {
			console.error({
				url,
				attempt,
				name: error.name,
				message: error.message,
				cause: error.cause
			});

			if (attempt === retries) {
				throw error;
			}

			await new Promise((resolve) =>
				setTimeout(resolve, 1000 * attempt)
			);
		}

			await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
		}
}


async function getSpecies(id) {
	if (speciesCache.has(id)) {
		return speciesCache.get(id);
	}

	const response = await fetchWithRetry(`https://pokeapi.co/api/v2/pokemon-species/${id}`);

	if (!response.ok) {
		throw new Error(`Failed to fetch species ${id}`);
	}

	const data = await response.json();

	speciesCache.set(id, data);

	return data;
}

async function getSpeciesDetails(id) {
	const data = await getSpecies(id);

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

	if (STARTERS.has(data.name)) {
		tags.push('starter');
	}

	if (FOSSIL.has(data.name)) {
		tags.push('fossil');
	}

	const region = HISUI_POKEMON.has(data.name)
		? 'hisui'
		: REGION_BY_GENERATION[data.generation.name];

	return {
		id,
		generation: GENERATION_NUMBER[data.generation.name],
		region,
		tags
	};
}

async function getPokemonVarieties(id) {
	const data = await getSpecies(id);

	return data.varieties
		.filter((variety) => !EXCLUDED_FORMS.has(variety.pokemon.name))
		.map((variety) => variety.pokemon.url);
}

async function getPokemonDetails(url, species, formId) {
	try {
		const response = await fetchWithRetry(url);

		if (!response.ok) {
			console.warn(`Skipping ${url} (${response.status})`);
			return null;
		}

		const data = await response.json();

		return {
			id: data.id,
			slug: data.name,

			baseId: species.id,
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
	} catch (error) {
		skippedForms.push(url);
		console.warn(`Skipping broken form: ${url}`);
		return null;
	}
}

async function getPokemonVarietiesDetails(id) {
	const species = await getSpeciesDetails(id);
	const urls = await getPokemonVarieties(id);

	const pokemon = (
		await Promise.all(urls.map((url, index) => getPokemonDetails(url, species, index)))
	).filter(Boolean);

	const seen = new Set();

	return pokemon.filter((entry) => {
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

async function processInBatches(items, batchSize, fn) {
	const results = [];

	for (let i = 0; i < items.length; i += batchSize) {
		const batch = items.slice(i, i + batchSize);

		const batchResults = await Promise.all(batch.map(fn));

		results.push(...batchResults);

		console.log(`Processed ${Math.min(i + batch.length, items.length)}/${items.length}`);
	}

	return results;
}

async function main() {
	console.log('Generating Pokémon data...');

	const response = await fetchWithRetry(API_URL);

	if (!response.ok) {
		throw new Error('Failed to fetch Pokémon list');
	}

	const data = await response.json();

	const pokemon = (
		await processInBatches(data.results, 10, (entry) =>
			getPokemonVarietiesDetails(getIdFromUrl(entry.url))
		)
	).flat();

	await writeFile('./src/lib/data/pokemon.json', JSON.stringify(pokemon, null, 2));

	console.log(`Saved ${pokemon.length} Pokémon.`);

	if (skippedForms.length > 0) {
		console.log('\nSkipped forms:');
		skippedForms.forEach((url) => console.log(`- ${url}`));
	}
}

main().catch(console.error);

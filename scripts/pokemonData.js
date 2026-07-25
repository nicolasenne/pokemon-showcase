import { writeFile } from 'node:fs/promises';
import { formatPokemonName } from './utils/displayName.js';

import {
	PARADOX_POKEMON,
	ULTRA_BEASTS,
	EXCLUDED_FORMS,
	STARTER_POKEMON,
	FOSSIL_POKEMON
} from '../src/lib/constants/tags.js';

const POKEMON_LIMIT = 1025;
const API_URL = `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`;

const API = {
	pokemon: (id) => `https://pokeapi.co/api/v2/pokemon/${id}`,
	species: (id) => `https://pokeapi.co/api/v2/pokemon-species/${id}`
};

const POKEDEX_CACHE = new Map();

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

async function fetchJson(url) {
	const response = await fetch(url);

	if (!response.ok) {
		const body = await response.text();

		console.error(`
Request failed:
URL: ${url}
Status: ${response.status} ${response.statusText}

${body}
`);

		throw new Error(`Failed to fetch ${url}`);
	}

	return response.json();
}

function getBaseSlug(slug) {
	return slug
		.replace(/-mega.*$/, '')
		.replace(/-gmax$/, '')
		.replace(/-alola$/, '')
		.replace(/-galar$/, '')
		.replace(/-hisui$/, '')
		.replace(/-paldea.*$/, '');
}

function shouldExcludeForm(slug) {
	return (
		EXCLUDED_FORMS.has(slug) ||
		slug.includes('-totem') ||
		slug.endsWith('-starter') ||
		slug.includes('-battle-bond') ||
		(slug.startsWith('minior-') && slug.includes('-meteor') && slug !== 'minior-red-meteor') ||
		(slug.startsWith('pumpkaboo-') && slug !== 'pumpkaboo-average') ||
		(slug.startsWith('gourgeist-') && slug !== 'gourgeist-average') ||
		slug.includes('-power-construct') ||
		slug.endsWith('-own-tempo')
	);
}

function getFormTags(pokemon) {
	const tags = [];
	const baseSlug = getBaseSlug(pokemon.slug);

	// Forms
	if (pokemon.isMega) {
		tags.push('mega');
	}

	if (pokemon.hasGigantamax) {
		tags.push('gigantamax');
	}

	if (pokemon.isBattleOnly) {
		tags.push('battle-only');
	}

	if (
		pokemon.slug.endsWith('-alola') ||
		pokemon.slug.endsWith('-galar') ||
		pokemon.slug.endsWith('-hisui') ||
		pokemon.slug.endsWith('-paldea') ||
		pokemon.slug.includes('-paldea-')
	) {
		tags.push('regional');
	}

	// Groups
	if (STARTER_POKEMON.has(baseSlug)) {
		tags.push('starter');
	}

	if (FOSSIL_POKEMON.has(baseSlug)) {
		tags.push('fossil');
	}

	if (PARADOX_POKEMON.has(baseSlug)) {
		tags.push('paradox');
	}

	if (ULTRA_BEASTS.has(baseSlug)) {
		tags.push('ultra-beast');
	}

	return tags;
}

function dedupeBattleOnlyForms(pokemon) {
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

async function getSpecies(id) {
	const data = await fetchJson(API.species(id));

	const versions = await getVersionsFromPokedexes(
		data.pokedex_numbers.map((entry) => entry.pokedex)
	);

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
		id,
		generation: GENERATION_NUMBER[data.generation.name],
		region,
		versions,
		tags,

		varieties: data.varieties
			.filter((variety) => !shouldExcludeForm(variety.pokemon.name))
			.map((variety) => ({
				url: variety.pokemon.url,
				isDefault: variety.is_default
			}))
	};
}

async function getPokemonForm(url) {
	const data = await fetchJson(url);

	return {
		isDefault: data.is_default,
		isBattleOnly: data.is_battle_only,
		isMega: data.is_mega,
		formName: data.form_name || null
	};
}

async function getPokemonDetails(url, species, formId, isDefault) {
	const data = await fetchJson(url);

	const form = data.forms?.[0]
		? await getPokemonForm(data.forms[0].url)
		: {
				isBattleOnly: false,
				isMega: false,
				formName: null
			};

	const formData = {
		slug: data.name,
		isMega: form.isMega,
		isBattleOnly: form.isBattleOnly,
		hasGigantamax: data.name.includes('-gmax')
	};

	const imageUrl = data.sprites.other['official-artwork'].front_default;
	const shinyImageUrl = data.sprites.other['official-artwork'].front_shiny;

	if (!imageUrl) {
		return null;
	}

	return {
		id: data.id,
		slug: data.name,

		baseId: species.id,
		formId,
		isDefault,

		speciesName: formatPokemonName(data.name),
		displayName: formatPokemonName(data.name),

		types: data.types.map((type) => type.type.name),

		versions: species.versions,

		generation: species.generation,
		region: species.region,

		tags: [...species.tags, ...getFormTags(formData)],

		isBattleOnly: form.isBattleOnly,
		isMega: form.isMega,
		formName: form.formName,

		hasGigantamax: formData.hasGigantamax,

		spriteUrl: data.sprites.front_default,
		imageUrl,
		shinyImageUrl
	};
}

function logFailedRequest(id, url, error) {
	// const code = error.cause?.code ?? error.message.match(/\d{3}/)?.[0] ?? 'UNKNOWN';

	console.log(`❌ ${error.message}`);
}

async function safeGetPokemonDetails(url, species, formId, isDefault) {
	const id = getIdFromUrl(url);

	try {
		return await getPokemonDetails(url, species, formId, isDefault);
	} catch (error) {
		logFailedRequest(id, url, error);

		return null;
	}
}

async function getPokemonVarietiesDetails(id) {
	const species = await getSpecies(id);

	const pokemon = (
		await Promise.all(
			species.varieties.map((variety, index) =>
				safeGetPokemonDetails(variety.url, species, index, variety.isDefault)
			)
		)
	).filter(Boolean);

	return dedupeBattleOnlyForms(pokemon);
}

async function getVersionsFromPokedexes(pokedexes) {
	const versions = new Set();

	for (const pokedex of pokedexes) {
		let data = POKEDEX_CACHE.get(pokedex.url);

		if (!data) {
			data = await fetchJson(pokedex.url);
			POKEDEX_CACHE.set(pokedex.url, data);
		}

		for (const versionGroup of data.version_groups) {
			const group = await fetchJson(versionGroup.url);

			group.versions.forEach((version) => versions.add(version.name));
		}
	}

	return [...versions];
}

async function main() {
	console.log('Generating Pokémon data...');

	const data = await fetchJson(API_URL);

	const pokemon = [];
	let processed = 0;

	for (let i = 0; i < data.results.length; i += 10) {
		const batch = data.results.slice(i, i + 10);

		const result = await Promise.all(
			batch.map((entry) => getPokemonVarietiesDetails(getIdFromUrl(entry.url)))
		);

		pokemon.push(...result.flat());

		processed += batch.length;

		console.log(`⏱️ Processed ${processed}/${data.results.length}`);
	}

	await writeFile('./src/lib/data/pokemon.json', JSON.stringify(pokemon, null, 2));

	console.log(`✅ Saved ${pokemon.length} Pokémon.`);
}

main().catch(console.error);

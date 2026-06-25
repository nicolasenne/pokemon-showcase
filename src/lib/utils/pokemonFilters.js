import { getSpeciesName } from './pokemonSpecies.js';

const HISUI_SPECIES = new Set(['ursaluna', 'wyrdeer', 'kleavor', 'overqwil', 'sneasler']);

export function matchesRegion(pokemon, selectedRegion, generationSpecies) {
	if (selectedRegion === 'all') {
		return true;
	}

	const speciesSet = generationSpecies[selectedRegion];

	if (!speciesSet) {
		return true;
	}

	const baseSpecies = getSpeciesName(pokemon.name);

	if (selectedRegion === 'sinnoh' && HISUI_SPECIES.has(baseSpecies)) {
		return true;
	}

	return speciesSet.has(baseSpecies);
}

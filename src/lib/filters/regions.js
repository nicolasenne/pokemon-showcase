export function matchesRegion(pokemon, selectedRegion) {
	if (selectedRegion === 'all') {
		return true;
	}

	return pokemon.region === selectedRegion;
}

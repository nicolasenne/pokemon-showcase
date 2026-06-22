export async function getPokemon(name) {
	const response = await fetch(
		`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
	);

	const data = await response.json();

	return {
		id: data.id,
		name:
			data.name.charAt(0).toUpperCase() +
			data.name.slice(1),

		image:
			data.sprites.other['official-artwork']
				.front_default,

		types: data.types.map(
			(type) => type.type.name
		)
	};
}

export async function getAllPokemon() {
	const response = await fetch(
		'https://pokeapi.co/api/v2/pokemon?limit=1302'
	);

	const data = await response.json();

	return data.results;
}
export function getTeamFromUrl(allPokemon) {
	const params = new URLSearchParams(window.location.search);
	const teamParam = params.get('team');

	if (!teamParam) {
		return null;
	}

	const ids = teamParam.split('-').map(Number).filter(Boolean);

	return ids
		.map((id) => allPokemon.find((pokemon) => pokemon.id === id))
		.filter(Boolean)
		.map((pokemon) => ({
			...pokemon,
			isShiny: false
		}));
}

export function updateTeamUrl(team) {
	const url = new URL(window.location);

	if (team.length === 0) {
		url.searchParams.delete('team');
	} else {
		url.searchParams.set('team', team.map((pokemon) => pokemon.id).join('-'));
	}

	window.history.replaceState({}, '', url);
}

export async function copyTeamLink() {
	await navigator.clipboard.writeText(window.location.href);
}

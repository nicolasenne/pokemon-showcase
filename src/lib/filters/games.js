import { GAMES } from '$lib/constants/games';

export function matchesGame(pokemon, selectedGame) {
	if (selectedGame === 'all') {
		return true;
	}

	const game = GAMES.find((game) => game.id === selectedGame);

	if (!game) {
		return true;
	}

	return game.versions.some((version) => pokemon.versions.includes(version));
}

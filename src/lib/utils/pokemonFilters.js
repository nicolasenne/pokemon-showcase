export function matchesRegion(
	pokemon,
	selectedRegion
) {
	if (selectedRegion === 'all') {
		return true;
	}
	const id = Number(
		pokemon.url.split('/').filter(Boolean).pop()
	);

  switch (selectedRegion) {
    case 'kanto':
      return id >= 1 && id <= 151;

    case 'johto':
      return id >= 152 && id <= 251;

    case 'hoenn':
      return id >= 252 && id <= 386;

    case 'sinnoh':
      return id >= 387 && id <= 493;

    case 'unova':
      return id >= 494 && id <= 649;

    case 'kalos':
      return id >= 650 && id <= 721;

    case 'alola':
      return id >= 722 && id <= 809;

    case 'galar':
      return id >= 810 && id <= 905;

    case 'paldea':
      return id >= 906;

    default:
      return true;
  }
}
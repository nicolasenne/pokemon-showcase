const SPECIAL_SUFFIXES = ['-alola', '-galar', '-hisui', '-paldea', '-gmax'];

export function getSpeciesName(name) {
	for (const suffix of SPECIAL_SUFFIXES) {
		if (name.endsWith(suffix)) {
			return name.slice(0, -suffix.length);
		}
	}

	if (name.includes('-mega')) {
		return name.split('-mega')[0];
	}

	if (name.startsWith('tauros-paldea')) {
		return 'tauros';
	}

	return name;
}

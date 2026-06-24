// Team Storage
export function saveTeam(team) {
	const data = JSON.stringify(team);
	console.log(data);
	localStorage.setItem('pokemon-team', data);
}

export function loadTeam() {
	const savedTeam = localStorage.getItem('pokemon-team');

	console.log('LOAD', savedTeam);

	return savedTeam ? JSON.parse(savedTeam) : [];
}

// Theme Storage
export function saveTheme(isDarkMode) {
	localStorage.setItem(
		'dark-mode',
		JSON.stringify(isDarkMode)
	);
}

export function loadTheme() {
	const savedTheme =
		localStorage.getItem('dark-mode');

	return savedTheme
		? JSON.parse(savedTheme)
		: false;
}
<script>
	let { isDarkMode, toggleDarkMode } = $props();
</script>

<header class="hero">
	<div class="hero-top">
		<div>
			<h1>Pokémon Team Showcase</h1>
			<p>Build and customize your Pokémon team with type and region filters.</p>
		</div>
		<div class="hero-links">
			<a
				href="https://github.com/nicolasenne"
				target="_blank"
				rel="noopener noreferrer"
				class="github-link"
				aria-label="View source code"
			>
				<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
					<path
						d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.18 1.17a11.1 11.1 0 0 1 5.78 0c2.21-1.48 3.18-1.17 3.18-1.17.62 1.58.23 2.74.11 3.03.73.8 1.18 1.82 1.18 3.07 0 4.41-2.7 5.38-5.27 5.67.41.35.78 1.04.78 2.09 0 1.51-.01 2.72-.01 3.09 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
					/>
				</svg>
			</a>
			<button class="icon-button" onclick={toggleDarkMode}>
				{#if isDarkMode}
					<svg
						viewBox="0 0 24 24"
						width="28"
						height="28"
						fill="none"
						stroke="#5f6da0"
						stroke-width="2"
					>
						<circle cx="12" cy="12" r="5" />
						<line x1="12" y1="1" x2="12" y2="3" />
						<line x1="12" y1="21" x2="12" y2="23" />
						<line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
						<line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
						<line x1="1" y1="12" x2="3" y2="12" />
						<line x1="21" y1="12" x2="23" y2="12" />
						<line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
						<line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
					</svg>
				{:else}
					<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
						<path
							d="M21 12.79A9 9 0 1 1 11.21 3c0 .34.02.67.05 1A7 7 0 0 0 20 12.74c.34.03.67.05 1 .05z"
						/>
					</svg>
				{/if}
			</button>
		</div>
	</div>
</header>

<style>
	/* Hero */
	:global(.dark) .hero p {
		color: #9ca3af;
	}
	.hero-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.hero-links {
		display: flex;
		gap: 16px;
	}
	.hero-top h1 {
		font-size: 1.5rem;
		text-transform: uppercase;
	}
	.hero p {
		color: #6b7280;
		font-size: 0.9rem;
		margin: 0;
	}
	.hero svg {
		fill: #5f6da0;
		cursor: pointer;
	}

	@media (max-width: 600px) {
		.hero-top {
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
		}
	}
</style>

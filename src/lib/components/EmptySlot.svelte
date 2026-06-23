<div class="placeholder-card">
	<div class="placeholder-ball">
		<svg viewBox="0 0 100 100">
			<circle cx="50" cy="50" r="40" fill="currentColor" />
			<rect x="10" y="46" width="80" height="4" fill="var(--ball-center)" />
			<circle cx="50" cy="50" r="14" fill="var(--ball-center)" />
			<circle cx="50" cy="50" r="12" fill="currentColor" />
		</svg>
	</div>

	<h3>Empty</h3>

	<p>Select a Pokémon</p>
</div>

<style>
	:global(.dark) .placeholder-card {
		background: #1f2937;
		border-color: #374151;
	}
	:global(.dark) .placeholder-card h3 {
		color: #f9fafb;
	}
	:global(.dark) .placeholder-card p {
		color: #9ca3af;
	}
	:global(.dark) .placeholder-ball {
		color: #4b5563;
		--ball-center: #4b5563;
	}
	:global(.dark) .placeholder-ball svg {
		stroke: #1f2937;
	}
	.placeholder-card {
		border: 2px dashed #e5e7eb;
		border-radius: 20px;
		min-height: 252px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background: white;
	}
	.placeholder-ball {
		width: 50px;
		height: 50px;
		color: #d4d4d4;
  	--ball-center: #fff;
  	opacity: .7;
	}
	.placeholder-ball svg {
		stroke: #fff;
		stroke-width: 5;
		fill: none;
	}
	.placeholder-card h3 {
		margin: 0;
		font-size: 1.1rem;
		font-weight: 700;
		color: #6b7280;
	}
	.placeholder-card p {
		font-size: 0.8rem;
		color: #9ca3af;
	}
</style>

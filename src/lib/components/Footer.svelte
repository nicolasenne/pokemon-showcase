<footer class="footer">
	<p>
		Made with ❤️ by
		<a href="https://github.com/nicolasenne" target="_blank" rel="noopener noreferrer">
			Nicolas Enne
		</a>
	</p>

	<p class="copyright">
		Pokémon and Pokémon character names are trademarks of Nintendo, Game Freak and The Pokémon
		Company. This project is unofficial and created for educational purposes.
	</p>
</footer>

<style>
	:global(.dark) .footer {
		border-color: #374151;
	}

	:global(.dark) .footer p {
		color: #9ca3af;
	}

	.footer {
		padding: 1rem 0 2rem;
		text-align: center;
	}

	.footer p {
		margin: 0;
		color: #6b7280;
		font-size: 0.9rem;
	}

	.footer a {
		color: inherit;
		font-weight: 600;
		text-decoration: none;
	}

	.footer a:hover {
		text-decoration: underline;
	}

	.copyright {
		margin-top: 0.5rem;
		font-size: 0.8rem;
		text-wrap: balance;
	}
</style>

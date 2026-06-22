<div class="placeholder-card">
  <div class="placeholder-ball">
    <svg viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="currentColor"
      />
      <rect
        x="10"
        y="46"
        width="80"
        height="4"
        fill="white"
      />
      <circle
        cx="50"
        cy="50"
        r="14"
        fill="white"
      />
      <circle
        cx="50"
        cy="50"
        r="12"
        fill="currentColor"
      />
    </svg>
  </div>

  <h3>Empty</h3>

  <p>Select a Pokémon</p>
</div>

<style>
  .placeholder-card {
    border: 2px dashed #e5e7eb;
    border-radius: 20px;
    min-height: 250px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: white;
  }

  .placeholder-ball {
    width: 50px;
    height: 50px;
    opacity: 0.2;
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